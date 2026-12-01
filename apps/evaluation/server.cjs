'use strict';
const http = require('node:http');
const { randomBytes, randomUUID, timingSafeEqual } = require('node:crypto');
const { serveStatic, secureHeaders } = require('../shared/static.cjs');
const { DEMO } = require('./database.cjs');
const { PostgresSignalRepository } = require('../../build/adapters/postgres-signal-repository.js');
const { SignalIngressService } = require('../../build/services/signal-ingress-service.js');
const { SyntheticWebIngressFactory } = require('../../build/services/synthetic-web-ingress-factory.js');
const { SignalIngressController } = require('../../build/http/signal-ingress-controller.js');
const { ReviewerQueueController, ReviewDecisionController } = require('../../build/http/reviewer-controllers.js');
const { ReviewerQueueService } = require('../../build/services/reviewer-queue-service.js');
const { ReviewDecisionService } = require('../../build/services/review-decision-service.js');
const { assertCanReviewSignal } = require('../../build/domain/access-control.js');
const UUID = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;

async function readBody(request) {
  const mediaType = request.headers['content-type']?.split(';', 1)[0].trim().toLowerCase();
  if (mediaType !== 'application/json') throw Object.assign(new Error(), { status: 415 });
  let length = 0; const chunks = [];
  for await (const chunk of request) {
    length += chunk.length;
    if (length > 8192) throw Object.assign(new Error(), { status: 413 });
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw Object.assign(new Error(), { status: 400 }); }
}
function equalSecret(value, expected) {
  return typeof value === 'string' && Buffer.byteLength(value) === Buffer.byteLength(expected) && timingSafeEqual(Buffer.from(value), Buffer.from(expected));
}

/** Explicitly isolated evaluation transport; not a production authentication service. */
function createEvaluationServer(pool, { bootstrapKey = randomBytes(32).toString('hex'), ingressSecret } = {}) {
  if (typeof ingressSecret !== 'string' || !/^[a-f0-9]{64}$/.test(ingressSecret)) throw new Error('A cluster-owned evaluation ingress secret is required');
  const sessions = new Map();
  const failures = new Map();
  const repository = new PostgresSignalRepository(pool);
  const auth = { resolve: async (request) => {
    const token = request.headers.authorization?.replace(/^Bearer /, '');
    const session = sessions.get(token);
    if (!session || session.expires < Date.now()) { sessions.delete(token); return null; }
    return session.actor;
  } };
  const factory = new SyntheticWebIngressFactory({ organisationId: DEMO.organisation, facilityId: DEMO.facility, credentialId: DEMO.credential }, ingressSecret);
  const ingress = new SignalIngressController(auth, factory, new SignalIngressService(repository), true);
  const queue = new ReviewerQueueController(auth, new ReviewerQueueService(repository));
  const decisions = new ReviewDecisionController(auth, new ReviewDecisionService(repository));
  let origin;
  function send(response, status, body) { secureHeaders(response, true); response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' }); response.end(JSON.stringify(body)); }
  const server = http.createServer(async (request, response) => {
    const requestId = randomUUID();
    try {
      if (request.headers.host !== new URL(origin).host) return send(response, 403, { error: 'HOST_NOT_ALLOWED', requestId });
      if (await serveStatic(request, response, { evaluation: true })) return;
      const url = new URL(request.url, origin);
      if (!url.pathname.startsWith('/api/')) return send(response, 404, { error: 'NOT_FOUND', requestId });
      if (!['GET', 'POST'].includes(request.method)) return send(response, 405, { error: 'METHOD_NOT_ALLOWED', requestId });
      if (request.method === 'POST' && request.headers.origin !== origin) return send(response, 403, { error: 'ORIGIN_NOT_ALLOWED', requestId });
      const token = /(?:^|;\s*)trustrx_eval=([a-f0-9]{64})(?:;|$)/.exec(request.headers.cookie || '')?.[1];
      const context = { method: request.method, path: url.pathname, headers: { authorization: token ? `Bearer ${token}` : undefined, 'idempotency-key': request.headers['idempotency-key'] }, query: Object.fromEntries(url.searchParams), body: null, requestId };
      if (request.method === 'POST') context.body = await readBody(request);
      if (url.pathname === '/api/evaluation/session' && request.method === 'POST') {
        const attempt = failures.get('session') || { count: 0, until: Date.now() + 60000 };
        if (attempt.until < Date.now()) { attempt.count = 0; attempt.until = Date.now() + 60000; }
        if (++attempt.count > 20) return send(response, 429, { error: 'TOO_MANY_ATTEMPTS', requestId });
        failures.set('session', attempt);
        if (!equalSecret(request.headers['x-evaluation-key'], bootstrapKey)) return send(response, 403, { error: 'EVALUATION_KEY_REQUIRED', requestId });
        const role = context.body?.role;
        if (!['reporter', 'reviewer', 'tenant_admin'].includes(role)) return send(response, 400, { error: 'INVALID_ROLE', requestId });
        if (token) sessions.delete(token);
        if (sessions.size >= 20) sessions.clear();
        const next = randomBytes(32).toString('hex');
        sessions.set(next, { actor: { subjectId: 'SYNTHETIC_' + role.toUpperCase(), organisationId: DEMO.organisation, roles: [role], permittedFacilityIds: [DEMO.facility], active: true }, expires: Date.now() + 3600000 });
        response.setHeader('Set-Cookie', `trustrx_eval=${next}; HttpOnly; SameSite=Strict; Path=/; Max-Age=3600`);
        return send(response, 200, { mode: 'synthetic_evaluation', role, requestId });
      }
      if (url.pathname === '/api/evaluation/logout' && request.method === 'POST') { sessions.delete(token); response.setHeader('Set-Cookie', 'trustrx_eval=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0'); return send(response, 200, { outcome: 'signed_out', requestId }); }
      const actor = await auth.resolve(context);
      if (!actor) return send(response, 401, { error: 'UNAUTHENTICATED', requestId });
      if (url.pathname === '/api/v1/session' && request.method === 'GET') return send(response, 200, { role: actor.roles[0], programme: 'Synthetic evaluation programme', canReport: actor.roles.some((r) => ['reporter', 'tenant_admin'].includes(r)), canReview: actor.roles.some((r) => ['reviewer', 'tenant_admin'].includes(r)), integrations: 'disabled', requestId });
      if (url.pathname === '/api/v1/signals' && request.method === 'POST') { const result = await ingress.post(context); return send(response, result.status, result.body); }
      if (url.pathname === '/api/v1/reviewer/queue' && request.method === 'GET') { const result = await queue.get(context); return send(response, result.status, result.body); }
      if (url.pathname === '/api/v1/reviewer/decisions' && request.method === 'POST') {
        if (!context.body || !UUID.test(context.body.signalId || '') || Object.keys(context.body).some((key) => !['signalId', 'expectedState', 'nextState', 'rationale'].includes(key))) return send(response, 400, { error: 'INVALID_REQUEST', requestId });
        const localTransitions = { received: ['under_review', 'rejected'], under_review: ['verified', 'rejected'] };
        if (!localTransitions[context.body.expectedState]?.includes(context.body.nextState)) return send(response, 400, { error: 'EXTERNAL_TRANSITION_DISABLED', requestId });
        context.body = { ...context.body, id: randomUUID(), decidedAt: new Date().toISOString() };
        const result = await decisions.post(context); return send(response, result.status, result.body);
      }
      if (url.pathname === '/api/v1/signal' && request.method === 'GET') {
        assertCanReviewSignal(actor, actor.organisationId);
        const id = url.searchParams.get('id');
        if (!UUID.test(id || '')) return send(response, 400, { error: 'INVALID_REFERENCE', requestId });
        const signal = await repository.findById(actor.organisationId, id);
        if (!signal) return send(response, 404, { error: 'NOT_FOUND', requestId });
        const audit = await repository.listAuditEvents(actor.organisationId, id);
        return send(response, 200, { signal, audit, integrity: 'pending_external_adapter_disabled', handoff: 'not_attempted', requestId });
      }
      return send(response, 404, { error: 'NOT_FOUND', requestId });
    } catch (error) {
      const status = error.name === 'AccessDeniedError' ? 403 : error.status || 500;
      send(response, status, { error: status === 500 ? 'WORKFLOW_UNAVAILABLE' : 'REQUEST_REJECTED', requestId });
    }
  });
  server.requestTimeout = 10000; server.headersTimeout = 10000;
  return { server, bootstrapKey, repository, listen: async () => {
    await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
    origin = `http://127.0.0.1:${server.address().port}`;
    return origin;
  }, close: async () => { if (server.listening) { server.closeAllConnections(); await new Promise((resolve) => server.close(resolve)); } sessions.clear(); } };
}
module.exports = { createEvaluationServer };
