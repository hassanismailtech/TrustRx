# TrustRx target system specification

Date: 2026-12-01. Status: proposed executable target, not current deployment.
Owner: engineering owner; operational requirements await institutional review.
Scope: one authorised reporting/review/handoff workflow, synthetic until approved.

## Context and containers

```mermaid
flowchart TD
  R["Authorised reporter"] --> T["SMS / later USSD adapter"]
  T --> A["Protected TypeScript application"]
  U["Entitled reviewer console"] --> A
  A --> D["Private PostgreSQL: signals, audit, outbox"]
  D --> W["Persistent worker and reconciliation"]
  W --> M["Messaging adapter"]
  W --> I["Approved integrity adapter"]
  W --> H["Approved official handoff"]
  P["Static public site"]
```

The public site has no health-data intake or protected credentials. Transport
webhooks are an untrusted boundary, even when delivered by a chosen provider.
Console clients never supply trusted tenant/role context. API and worker share
domain contracts but have independently scoped runtime permissions. Hosting
vendor/region selection requires the controlled environment/privacy decision.

## Module ownership and interfaces

| Module | Owns | Contract / current foundation | Required integrated evidence |
|---|---|---|---|
| Ingress | Signature/session validation, request limits, replay policy, reporter entitlement | `PROVIDER_INBOUND_PIPELINE.md`, `REPORTING_PROTOCOL.md` | Authentic input becomes an authorised command; retry after failure recovers |
| Signal service | Validation, identity binding, idempotent private acceptance | `API_CONTRACT.md`, `src-ts/services/signal-ingress-service.ts` | Atomic signal/audit/idempotency/outbox and safe replay |
| Review | Queue entitlement, lifecycle, decision rationale and concurrency | `REVIEWER_API.md`, domain review workflow | Schema/API/domain agree; stale decisions conflict; complete pagination |
| Persistence | Tenant transactions, constraints, private audit, recovery | `DATA_MODEL.md`, `db/migrations/` | Real restricted-role tests, rollback, migration and restore evidence |
| Worker | Due work, claim/lease, retry budget, outcome reconciliation | `OUTBOX_HANDLERS.md`, `RUNTIME_COMPOSITION.md` | Restart, expired claim, stale completion and ambiguous remote outcome |
| Integrity | Canonicalisation, approved commitment, receipt persistence, authorised verifier | `IntegrityAnchorGateway` port; existing integrity contracts | Altered record fails verification; egress minimised; failed anchor visible |
| Handoff | Approved mapping, human authority, external reference and reconciliation | `OFFICIAL_HANDOFF.md` | Prepared/submitted/acknowledged distinct; duplicate external action prevented |
| Operations | Redacted telemetry, configuration, migrations, recovery and incidents | `OBSERVABILITY.md`, `MIGRATION_OPERATIONS.md` | Actionable alerts/drills; references verified by owner |

## Data classification and lifecycle

| Data class | Examples | Permitted location | Control / lifecycle requirement |
|---|---|---|---|
| Public-safe | Approved copy, synthetic fixtures, protocol docs | Repository and public website | Claim review; never a source of patient/reporting data |
| Restricted operational | Signals, report times, facility/reporter references, review rationale | Approved private database and governed evidence store | Entitlement, minimisation, encryption, access audit, retention schedule |
| Restricted identity | Transport bindings and follow-up contact references | Segregated approved identity boundary | Minimal access, revocation, no appearance in receipts/analytics/ledger |
| Secrets/key material | Provider secrets, DB credentials, commitment keys | Approved secret/key service | Scoped identity, rotation and recovery plan; never browser/repository/logs |
| Public commitment | Approved keyed commitment and protocol metadata | HCS only after approval | Linkage/disclosure review; private lookup/key history stays off-chain |

Every data field needs a purpose, owner, provenance, allowed readers and retention
decision before real use. Do not treat facility-level or pseudonymised records
as automatically anonymous. Define how corrections retain provenance and how
retention/deletion and backups interact. Append-only audit must not become an
excuse to retain personal data indefinitely; resolve that policy with privacy
and institutional owners before production migration choices.

## Acceptance transaction and clocks

Authentication and facility entitlement precede durable acceptance. For a valid
command, one transaction records the signal, immutable acceptance audit,
completed idempotency record and pending outbox work. Return a safe acceptance
only after commit. Replay returns the original result; conflicting payloads fail.
Rollback must include every write. Concurrent initial deliveries need real
database tests, not only sequential replay tests.

Record clock meanings explicitly: reporter-stated observation/recognition time,
provider event time if trustworthy, application received time, durable acceptance
time, reviewer notified time, first review time, handoff submission and recipient
acknowledgement time. Preserve origin/quality and timezone. Missing/estimated
times stay missing/estimated; a server timestamp is not case emergence.

```mermaid
stateDiagram-v2
  [*] --> received: durable acceptance
  received --> under_review: authorised review begins
  under_review --> verified: reviewer disposition
  under_review --> rejected: reviewer disposition
  verified --> referred: approved follow-up
  verified --> submitted_to_official_channel: evidenced submission
  referred --> closed: authorised closure
  submitted_to_official_channel --> acknowledged: recipient evidence
  acknowledged --> closed: authorised closure
```

This is the intended principal journey, not an exhaustive new transition table.
Existing domain transitions remain authoritative until compatibility review.
Integrity and message-delivery states are separate dimensions of the signal.
"Verified" is an authorised review disposition, not an assertion of laboratory
confirmation or outbreak declaration. The UI must explain that distinction.

## Failure and recovery contracts

| Failure | Required behaviour | Proof |
|---|---|---|
| Invalid/unauthorised input | Fail closed; no raw echo or existence disclosure | Negative HTTP and entitlement tests |
| DB unavailable/transaction fails | No acceptance success; bounded safe retry | Failure injection and write rollback |
| Concurrent duplicate | One durable signal and coherent safe receipt | Parallel real-DB requests |
| Worker crashes during claim | Work becomes recoverable; stale worker cannot overwrite newer result | Lease expiry and fencing tests |
| External success but local result lost | Reconcile remote reference/idempotency before retrying action | Ambiguous-outcome adapter scenario |
| Ledger unavailable | Private report remains accepted; anchor pending/failed visible | Outbox restart and no inline dependency |
| Message delivered but reviewer absent | No implied review/action; approved staffed fallback | Partner SOP + rehearsal |
| Handoff rejected or acknowledgement missing | Track failure/pending reconciliation; no fabricated official action | Adapter contract and operator journey |
| Restore/recovery | Resume accepted work without silent loss or duplicate action | Backup/restore + reconciliation drill |

Avoid blanket "exactly once" claims across networks. Use durable local
idempotency and evidenced at-least-once delivery/reconciliation semantics.
Specify timeout, maximum attempts, backoff, terminal failure and operator action
per adapter. Do not disable transport replay protection to accommodate retries;
design its reservation/acceptance lifecycle with durable replay evidence.

## Quality attributes and measurement

Before G6, owners must accept numerical targets with load/measurement basis:
ingress-to-durable-acceptance latency (p50/p95/p99), accepted throughput, queue
age, delivery delay, review coverage, recovery time and recovery-point objectives.
These values are currently unresolved; no existing target is a measured SLO.

Measure separately transport delay, application delay, reviewer delay and
handoff delay. Report numerator/denominator, missing observations and censored
pending reports. No mortality or detection-effectiveness inference follows from
an acceptance-latency benchmark. Record cost per accepted report including
delivery, hosting, support, training and governance before choosing packaging.

Require server-side authorisation, reviewer/admin authentication accepted by the
owner, rate limits, CSRF/session controls where applicable, safe CORS, security
headers, secret/log scanning and dependency review. Validate tenant isolation
using a role that cannot bypass RLS. Synthetic load must never hit real providers.
UI acceptance includes keyboard navigation, focus, status labels, error recovery
and no geography/small-cell disclosure beyond the approved role/purpose.

## Migration and environments

1. Preserve the current history; no broad file moves merely for aesthetics.
2. Establish local synthetic test composition with disposable PostgreSQL.
3. Add integrated HTTP/worker tests using explicit fake external adapters.
4. Replace the legacy executable only once the typed path passes its acceptance
   suite; remove public enablement paths rather than adding demo bypasses.
5. Select staging infrastructure and provider sandbox only after owner approval;
   keep identity, keys, data, logs and accounts separate from public web.
6. Rehearse migrations, rollback/forward-fix and restore before pilot promotion.
7. Release only a reviewed revision with environment/configuration evidence,
   named support and stop/rollback authority.

No database has been created, migrations applied or cloud settings changed by
this specification. Controlled provider/security/legal records remain outside
the public repository; public documents carry only approved summaries.
