const test = require('node:test');
const assert = require('node:assert/strict');
const { createEvaluationServer } = require('../apps/evaluation/server.cjs');

test('evaluation transport enforces session/origin boundaries without claiming database coverage', async (t) => {
  const application = createEvaluationServer(
    { connect: async () => { throw new Error('Database must not be touched in this transport test'); } },
    { ingressSecret: 'a'.repeat(64) }
  );
  const origin = await application.listen(); t.after(() => application.close());
  const post = (route, body, headers = {}) => fetch(origin + route, { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
  assert.equal((await fetch(origin + '/api/v1/session')).status, 401);
  assert.equal((await post('/api/evaluation/session', { role: 'reviewer' })).status, 403);
  assert.equal((await post('/api/evaluation/session', { role: 'reviewer' }, { 'X-Evaluation-Key': application.bootstrapKey, Origin: 'https://untrusted.example' })).status, 403);
  assert.equal((await post('/api/evaluation/session', { role: 'reviewer' }, { 'X-Evaluation-Key': application.bootstrapKey, 'Content-Type': 'text/plain' })).status, 415);
  const login = await post('/api/evaluation/session', { role: 'reviewer' }, { 'X-Evaluation-Key': application.bootstrapKey, 'Content-Type': 'Application/JSON; charset=utf-8' });
  assert.equal(login.status, 200);
  assert.match(login.headers.get('set-cookie'), /HttpOnly; SameSite=Strict/);
  const cookie = login.headers.get('set-cookie').split(';')[0];
  const session = await fetch(origin + '/api/v1/session', { headers: { Cookie: cookie } });
  const details = await session.json(); assert.equal(details.canReport, false); assert.equal(details.canReview, true);
  for (const [expectedState, nextState] of [['verified', 'submitted_to_official_channel'], ['submitted_to_official_channel', 'acknowledged']]) {
    const result = await post('/api/v1/reviewer/decisions', { signalId: '10000000-0000-4000-8000-000000000001', expectedState, nextState, rationale: 'Synthetic only.' }, { Cookie: cookie });
    assert.equal(result.status, 400); assert.equal((await result.json()).error, 'EXTERNAL_TRANSITION_DISABLED');
  }
  const logout = await post('/api/evaluation/logout', {}, { Cookie: 'trustrx_eval=' + '0'.repeat(64) });
  assert.equal(logout.status, 200); assert.match(logout.headers.get('set-cookie'), /Max-Age=0/);
});

test('website-to-console/docs routes resolve and private documents stay outside the allowlist', async (t) => {
  const application = createEvaluationServer(
    { connect: async () => { throw new Error('not used'); } },
    { ingressSecret: 'b'.repeat(64) }
  );
  const origin = await application.listen(); t.after(() => application.close());
  for (const route of ['/', '/platform', '/intelligence', '/developers', '/community', '/download', '/docs', '/about', '/contact', '/privacy', '/terms', '/console/']) {
    const response = await fetch(origin + route); assert.equal(response.status, 200, route);
    assert.match(response.headers.get('content-security-policy'), /frame-ancestors 'none'/);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
    assert.match(await response.text(), /TrustRx/);
  }
  assert.equal((await fetch(origin + '/docs/source?file=PRODUCT_PLAN.md')).status, 200);
  assert.equal((await fetch(origin + '/docs/source?file=GTM_AND_FUNDING.md')).status, 404);
  assert.equal((await fetch(origin + '/unknown')).status, 404);
});
