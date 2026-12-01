# ADR 0003: Integrate the private workflow before expanding components

Date: 2026-12-01. Status: proposed; synthetic engineering direction only.
Owner: product/engineering owner. Surveillance/privacy approval remains required
for operational workflow changes. See [engineering reset](../ENGINEERING_RESET.md).

## Context

The repository has typed domain logic, persistence adapters and synthetic tests,
but contracts and composition do not establish an operated reporting service.
Historical plans mix transport, integrity, analysis and integration ambitions.
The first need is reproducible evidence of a complete private reporting journey.

## Options

| Option | Benefit | Cost / limitation |
|---|---|---|
| Wholesale rewrite | Clean structure | Discards useful foundations and delays behavioural evidence |
| Continue isolated adapters | Small local changes | More component coverage without integrated workflow proof |
| Integrate modular core in vertical slices | Reuses foundations and tests actual boundaries | Requires database, runtime and recovery work early |

## Proposed decision

Use one modular TypeScript application with explicit domain/service/adapter
boundaries, a private PostgreSQL system of record and a persistent outbox worker.
API and worker may run as separate processes from the same reviewed codebase;
do not introduce microservices or a second queue until a measured need exists.
Keep static public web hosting separate from the protected service.

Prove the workflow through isolated local HTTP and a disposable real database,
using explicit synthetic identity, provider and external-action adapters. This
is a test composition, never an authentication fallback for staging/production.
Production identity, provider, region and secrets remain unselected/unauthorised.

Do not extend the CommonJS/in-memory entry point. Replace it only after the typed
path passes durable acceptance, review, tenant isolation and recovery tests.
Keep the existing API/state vocabulary unless an explicit compatibility decision
is required. Rejecting malformed input is not automatically a stored signal
state; reconcile the product contract's `validation_failed` wording before API
or state-machine revision.

Keep integrity anchoring asynchronous. Database acceptance must not wait on a
ledger response. Preserve the approved envelope and pending/anchored distinction.
Before external activation compare per-event keyed commitments, batched roots
and signed private audit alternatives against a defined threat, disclosure and
latency requirement. No choice of a new scheme is approved by this ADR.

## Consequences

Unit/contract tests remain useful but are supplemented by real migrations,
restricted-role RLS, concurrency, crash recovery and end-to-end tests. The first
milestone is one working journey rather than a larger feature inventory.
Provider outages leave visible recoverable work; they do not fabricate delivery,
verification, consensus timestamps or official acknowledgement.

## Acceptance and revisit

ER-01–ER-06 demonstrate the decision with synthetic data. Revisit deployment
topology only for an evidenced availability/scale/ownership constraint; revisit
transport and integrity design with partner/provider and privacy evidence.
Rollback is to the prior disabled deployment; no migration or production
activation occurs as part of accepting this planning document.
