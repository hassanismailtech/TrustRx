const test = require('node:test');
const assert = require('node:assert/strict');
const { SyntheticWebIngressFactory } = require('../build/services/synthetic-web-ingress-factory.js');
const actor = { subjectId: 'DEMO_REPORTER', organisationId: 'demo-org', roles: ['reporter'], permittedFacilityIds: ['demo-facility'], active: true };
const factory = new SyntheticWebIngressFactory({ organisationId: 'demo-org', facilityId: 'demo-facility', credentialId: 'demo-credential' }, 'x'.repeat(64));
const request = { method: 'POST', path: '/api/v1/signals', requestId: 'demo-request', headers: { 'idempotency-key': 'synthetic_request_key_001' }, body: { syndromeCode: 'DEMO_FEVER', caseCount: 3, severity: 'low' } };
test('synthetic web factory binds identity server-side and fingerprints retries consistently', async () => {
  const first = await factory.create(request, actor);
  const second = await factory.create(request, actor);
  assert.equal(first.facilityId, 'demo-facility');
  assert.equal(first.reporterCredentialId, 'demo-credential');
  assert.equal(first.signal.state, 'received');
  assert.notEqual(first.signal.id, second.signal.id);
  assert.equal(first.idempotency.requestFingerprint, second.idempotency.requestFingerprint);
  assert.match(first.integrity.commitment, /^[a-f0-9]{64}$/);
  assert.equal(first.signal.notes, null);
});
test('synthetic web factory rejects identity overrides, free text and malformed counts', async () => {
  for (const body of [{ ...request.body, organisationId: 'other' }, { ...request.body, notes: 'unexpected' }, { ...request.body, caseCount: 0 }, { ...request.body, caseCount: '3' }, { ...request.body, syndromeCode: 'REAL_DIAGNOSIS' }, [], null]) {
    await assert.rejects(factory.create({ ...request, body }, actor), { name: 'InvalidSyntheticSubmissionError' });
  }
  await assert.rejects(factory.create(request, { ...actor, organisationId: 'other' }), { name: 'AccessDeniedError' });
});
