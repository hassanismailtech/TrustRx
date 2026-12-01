import { createHmac, randomUUID } from 'node:crypto';
import type { ActorContext } from '../domain/access-control.js';
import type { HttpRequestContext } from '../ports/authentication.js';
import type { SignalIngressRequestFactory } from '../ports/signal-ingress-request-factory.js';
import type { SignalIngressRequest } from './signal-ingress-service.js';

/** Evaluation-only factory: fixed synthetic enrolment; never a production identity adapter. */
export class SyntheticWebIngressFactory implements SignalIngressRequestFactory {
  constructor(private readonly enrolment: { organisationId: string; facilityId: string; credentialId: string }, private readonly secret: string) {
    if (secret.length < 32) throw new Error('Synthetic commitment secret must be random and at least 32 characters');
  }
  async create(request: HttpRequestContext, actor: ActorContext): Promise<SignalIngressRequest> {
    const fail = (): never => { const error = new Error('Synthetic structured submission is invalid'); error.name = 'InvalidSyntheticSubmissionError'; throw error; };
    if (!request.body || typeof request.body !== 'object' || Array.isArray(request.body)) fail();
    const body = request.body as Record<string, unknown>;
    if (Object.keys(body).some((key) => !['syndromeCode', 'caseCount', 'severity'].includes(key))) fail();
    if (typeof body.syndromeCode !== 'string' || !['DEMO_FEVER', 'DEMO_GASTRO', 'DEMO_RESP'].includes(body.syndromeCode)) fail();
    if (typeof body.caseCount !== 'number' || !Number.isInteger(body.caseCount) || body.caseCount < 1 || body.caseCount > 9999) fail();
    if (typeof body.severity !== 'string' || !['low', 'moderate', 'high', 'critical'].includes(body.severity)) fail();
    if (actor.organisationId !== this.enrolment.organisationId) { const error = new Error('Synthetic enrolment mismatch'); error.name = 'AccessDeniedError'; throw error; }
    const now = new Date().toISOString();
    const id = randomUUID();
    const canonical = JSON.stringify({ syndromeCode: body.syndromeCode, caseCount: body.caseCount, severity: body.severity });
    return {
      actor, ...this.enrolment, reporterCredentialId: this.enrolment.credentialId,
      signal: { id, schemaVersion: 'synthetic-web.v1', state: 'received', receivedAt: now,
        facilityRef: 'DEMO_NORTH', syndromeCode: body.syndromeCode as string, caseCount: body.caseCount as number,
        severity: body.severity as 'low' | 'moderate' | 'high' | 'critical', reporterCredentialRef: 'DEMO_REPORTER', reportedAt: now, coarseLocation: null, notes: null },
      integrity: { id: randomUUID(), commitment: createHmac('sha256', this.secret).update(JSON.stringify({ id, canonical })).digest('hex'), status: 'pending', hcsReceipt: null },
      audit: { id: randomUUID(), signalId: id, actorRef: actor.subjectId, action: 'signal.received', fromState: null, toState: 'received', rationale: null, occurredAt: now },
      idempotency: { id: randomUUID(), organisationId: actor.organisationId, scope: 'signal_ingress',
        key: request.headers['idempotency-key'] || '', requestFingerprint: createHmac('sha256', this.secret).update(JSON.stringify({ actor: actor.subjectId, canonical })).digest('hex'), expiresAt: new Date(Date.now() + 86400000).toISOString() },
      integrityOutboxEventId: randomUUID(),
    };
  }
}
