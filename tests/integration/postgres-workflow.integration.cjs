'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const { createEvaluationDatabase, DEMO } = require('../../apps/evaluation/database.cjs');
const { createEvaluationServer } = require('../../apps/evaluation/server.cjs');
const { PostgresSignalRepository } = require('../../build/adapters/postgres-signal-repository.js');
const { SyntheticWebIngressFactory } = require('../../build/services/synthetic-web-ingress-factory.js');
const { SignalIngressService } = require('../../build/services/signal-ingress-service.js');

test('real PostgreSQL and HTTP synthetic reporting/review journey', { timeout: 120000 }, async (t) => {
  const database = await createEvaluationDatabase();
  t.after(() => database.close());
  let application = createEvaluationServer(database.pool, { ingressSecret: database.ingressSecret });
  let origin = await application.listen();
  t.after(() => application.close());
  let cookie = '';
  async function call(route, { body, headers = {}, method = body === undefined ? 'GET' : 'POST' } = {}) {
    const response = await fetch(origin + route, { method, headers: { ...(cookie ? { Cookie: cookie } : {}), ...(body === undefined ? {} : { Origin: origin, 'Content-Type': 'application/json' }), ...headers }, body: body === undefined ? undefined : JSON.stringify(body) });
    return { response, data: await response.json() };
  }
  async function login(role) {
    const result = await call('/api/evaluation/session', { body: { role }, headers: { 'X-Evaluation-Key': application.bootstrapKey } });
    assert.equal(result.response.status, 200);
    assert.match(result.response.headers.get('set-cookie'), /HttpOnly; SameSite=Strict/);
    cookie = result.response.headers.get('set-cookie').split(';')[0];
  }
  const payload = { syndromeCode: 'DEMO_FEVER', caseCount: 3, severity: 'moderate' };
  let signalId;
  await t.test('migrations apply under a separate owner and runtime has no RLS bypass', async () => {
    assert.equal(database.migrations.length, 11);
    const role = await database.pool.query('SELECT rolsuper,rolbypassrls FROM pg_roles WHERE rolname=current_user');
    assert.equal(role.rows[0].rolsuper, false); assert.equal(role.rows[0].rolbypassrls, false);
    const socketDirectories = await database.pool.query("SELECT setting FROM pg_settings WHERE name='unix_socket_directories'");
    assert.ok(!socketDirectories.rows[0] || socketDirectories.rows[0].setting === '');
    assert.equal((await database.pool.query('SELECT * FROM facilities')).rows.length, 0);
  });
  await t.test('website, docs and console share navigable routes and safe headers', async () => {
    for (const route of ['/', '/platform', '/docs', '/download', '/community', '/intelligence', '/console/']) {
      const response = await fetch(origin + route);
      assert.equal(response.status, 200, route);
      assert.match(response.headers.get('content-security-policy'), /frame-ancestors 'none'/);
      const html = await response.text(); assert.match(html, /TrustRx/);
    }
    assert.equal((await fetch(origin + '/docs/source?file=EVALUATION_QUICKSTART.md')).status, 200);
    assert.equal((await fetch(origin + '/docs/source?file=THREAT_MODEL.md')).status, 404);
  });
  await t.test('sessions require local capability, reject forged origin and enforce reporter permissions', async () => {
    assert.equal((await call('/api/v1/session')).response.status, 401);
    assert.equal((await call('/api/evaluation/session', { body: { role: 'tenant_admin' } })).response.status, 403);
    assert.equal((await call('/api/evaluation/session', { body: { role: 'reporter' }, headers: { Origin: 'https://untrusted.example', 'X-Evaluation-Key': application.bootstrapKey } })).response.status, 403);
    await login('reporter');
    assert.equal((await call('/api/v1/reviewer/queue')).response.status, 403);
    assert.equal((await call('/api/v1/signals', { body: { ...payload, facilityId: DEMO.otherFacility }, headers: { 'Idempotency-Key': randomUUID() } })).response.status, 400);
  });
  await t.test('submission is durable, replay-safe and conflicts on changed payload', async () => {
    const key = randomUUID();
    const accepted = await call('/api/v1/signals', { body: payload, headers: { 'Idempotency-Key': key } });
    assert.equal(accepted.response.status, 202); signalId = accepted.data.signalRef;
    const replay = await call('/api/v1/signals', { body: payload, headers: { 'Idempotency-Key': key } });
    assert.equal(replay.response.status, 200); assert.equal(replay.data.signalRef, signalId);
    assert.equal((await call('/api/v1/signals', { body: { ...payload, caseCount: 4 }, headers: { 'Idempotency-Key': key } })).response.status, 409);
    assert.equal((await database.admin.query('SELECT count(*)::int AS n FROM signal_reports')).rows[0].n, 1);
    assert.equal((await database.admin.query('SELECT count(*)::int AS n FROM outbox_events')).rows[0].n, 1);
    // Recreate the HTTP application, not just its pool. Sessions are deliberately
    // process-local, while the cluster-owned ingress secret preserves replay.
    await application.close();
    application = createEvaluationServer(database.pool, { ingressSecret: database.ingressSecret });
    origin = await application.listen();
    assert.equal((await call('/api/v1/session')).response.status, 401);
    cookie = '';
    await login('reporter');
    const recovered = await call('/api/v1/signals', { body: payload, headers: { 'Idempotency-Key': key } });
    assert.equal(recovered.response.status, 200);
    assert.equal(recovered.data.signalRef, signalId);
    assert.equal((await call('/api/v1/signals', { body: { ...payload, caseCount: 4 }, headers: { 'Idempotency-Key': key } })).response.status, 409);
    for (const table of ['signal_reports', 'integrity_commitments', 'audit_events', 'outbox_events', 'idempotency_keys']) {
      assert.equal((await database.admin.query(`SELECT count(*)::int AS n FROM ${table}`)).rows[0].n, 1, table);
    }
  });
  await t.test('concurrent first requests create one signal and one atomic outbox event', async () => {
    const key = randomUUID();
    const responses = await Promise.all(Array.from({ length: 8 }, () => call('/api/v1/signals', { body: payload, headers: { 'Idempotency-Key': key } })));
    assert.equal(responses.filter((r) => r.response.status === 202).length, 1);
    assert.equal(responses.filter((r) => r.response.status === 200).length, 7);
    assert.equal(new Set(responses.map((r) => r.data.signalRef)).size, 1);
    assert.equal((await database.admin.query('SELECT count(*)::int AS n FROM signal_reports')).rows[0].n, 2);
  });
  await t.test('cross-tenant lookups are denied and failed writes roll back every component', async () => {
    assert.equal(await application.repository.findById(DEMO.otherOrganisation, signalId), null);
    const actor = { subjectId: 'SYNTHETIC_REPORTER', organisationId: DEMO.organisation, roles: ['reporter'], permittedFacilityIds: [DEMO.facility], active: true };
    const factory = new SyntheticWebIngressFactory({ organisationId: DEMO.organisation, facilityId: DEMO.facility, credentialId: DEMO.credential }, 'x'.repeat(64));
    const input = await factory.create({ body: payload, headers: { 'idempotency-key': randomUUID() } }, actor);
    input.integrity.commitment = (await database.admin.query('SELECT commitment FROM integrity_commitments LIMIT 1')).rows[0].commitment;
    await assert.rejects(new SignalIngressService(application.repository).accept(input));
    for (const table of ['signal_reports', 'integrity_commitments', 'audit_events', 'outbox_events', 'idempotency_keys']) {
      assert.equal((await database.admin.query(`SELECT count(*)::int AS n FROM ${table}`)).rows[0].n, 2, table);
    }
  });
  await t.test('composite pagination preserves signals with identical receipt timestamps', async () => {
    await database.admin.query("UPDATE signal_reports SET received_at='2026-12-01T00:00:00.000Z'");
    await login('reviewer');
    const page1 = await call('/api/v1/reviewer/queue?limit=1');
    assert.equal(page1.response.status, 200); assert.ok(page1.data.nextCursor);
    const page2 = await call('/api/v1/reviewer/queue?limit=1&before=' + page1.data.nextCursor);
    assert.equal(page2.response.status, 200);
    assert.notEqual(page1.data.items[0].signalId, page2.data.items[0].signalId);
    assert.equal(page2.data.nextCursor, null);
    assert.equal((await call('/api/v1/reviewer/queue?before=invalid')).response.status, 400);
  });
  await t.test('composite pagination preserves distinct sub-millisecond receipt timestamps', async () => {
    await database.admin.query(
      `UPDATE signal_reports SET received_at = CASE WHEN id=$1
         THEN '2026-12-01T00:00:00.123900Z'::timestamptz
         ELSE '2026-12-01T00:00:00.123800Z'::timestamptz END`, [signalId]);
    const first = await call('/api/v1/reviewer/queue?limit=1');
    assert.equal(first.response.status, 200);
    assert.equal(first.data.items[0].signalId, signalId);
    assert.ok(first.data.nextCursor);
    const cursor = JSON.parse(Buffer.from(first.data.nextCursor, 'base64url').toString('utf8'));
    assert.equal(cursor.receivedAt, '2026-12-01T00:00:00.123900Z');
    const second = await call('/api/v1/reviewer/queue?limit=1&before=' + first.data.nextCursor);
    assert.equal(second.response.status, 200);
    assert.equal(second.data.items.length, 1);
    assert.notEqual(second.data.items[0].signalId, signalId);
    assert.equal(second.data.nextCursor, null);
    // Millisecond display values may match; ordering must still retain both rows.
    assert.equal(first.data.items[0].receivedAt, second.data.items[0].receivedAt);
  });
  await t.test('review persists entry state, rejects stale writes and preserves immutable audit', async () => {
    const start = { signalId, expectedState: 'received', nextState: 'under_review', rationale: 'Start the synthetic review.' };
    assert.equal((await call('/api/v1/reviewer/decisions', { body: start })).response.status, 202);
    assert.equal((await call('/api/v1/reviewer/decisions', { body: start })).response.status, 409);
    assert.equal((await call('/api/v1/reviewer/decisions', { body: { ...start, expectedState: 'under_review', nextState: 'verified', rationale: 'Synthetic assessment recorded; no clinical claim.' } })).response.status, 202);
    const detail = await call('/api/v1/signal?id=' + signalId);
    assert.equal(detail.data.signal.state, 'verified'); assert.equal(detail.data.audit.length, 3);
    assert.equal(detail.data.handoff, 'not_attempted');
    assert.equal((await call('/api/v1/reviewer/queue')).data.items.some((item) => item.signalId === signalId), false);
    assert.equal((await call('/api/v1/reviewer/decisions', { body: { ...start, expectedState: 'verified', nextState: 'submitted_to_official_channel' } })).response.status, 400);
    assert.equal((await call('/api/v1/reviewer/decisions', { body: { ...start, expectedState: 'submitted_to_official_channel', nextState: 'acknowledged' } })).response.status, 400);
    await assert.rejects(database.admin.query("UPDATE audit_events SET rationale='tamper'"), /immutable/);
  });
  await t.test('logout is idempotent even without a valid session', async () => {
    cookie = 'trustrx_eval=' + '0'.repeat(64);
    const result = await call('/api/evaluation/logout', { body: {} });
    assert.equal(result.response.status, 200);
    assert.match(result.response.headers.get('set-cookie'), /Max-Age=0/);
  });
  await t.test('records survive connection-pool recreation independently of browser state', async () => {
    await application.close();
    const pool = await database.reconnect();
    const repository = new PostgresSignalRepository(pool);
    assert.equal((await repository.findById(DEMO.organisation, signalId)).state, 'verified');
    assert.equal((await repository.listAuditEvents(DEMO.organisation, signalId)).length, 3);
    assert.equal(await repository.findById(DEMO.otherOrganisation, signalId), null);
  });
});
