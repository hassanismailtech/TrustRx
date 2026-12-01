# TrustRx engineering reset

Scope clarification, 1 December 2026: this is the backend workstream within the
[platform blueprint](PLATFORM_BLUEPRINT.md), not the complete product strategy.
The blueprint adds the installable distribution, Lovable-derived console,
website/docs/community and public intelligence. Its requirement-led alternatives
review determines what existing code is retained, refactored or replaced; reuse
recommendations below are provisional until that review.

Date: 2026-12-01. Status: reviewable engineering programme, synthetic development only.
Accountable product owner: Hassan. Engineering execution: repository contributors.
Surveillance, privacy, operations and institutional approval owners remain to be assigned.

## Mandate and current truth

Recover a coherent, testable reporting service from the existing foundations.
Preserve working domain code and migrate incrementally; do not begin another
unbounded rewrite. This programme prepares evidence for a pilot decision. It
does not authorise a release, clinical workflow, real-data collection or outreach.

The repository contains a typed domain/service core, PostgreSQL adapters and ten
migration files, synthetic tests, a public static site and an illustrative
reviewer console. These are implementation foundations. Database execution,
provider integration and an operated end-to-end service need separate evidence.
The existing Node entry point is a legacy runtime, not the typed core's deployment.

The founder confirmed on 2026-12-01 that institutional partner ownership and
workflow validation are open gates. Discovery/GTM preparation runs alongside
synthetic engineering. No partner, geography, disease, provider or launch date
is inferred from historical pitch material.

## One initial operational outcome

An authorised facility reporter can submit a minimum-necessary structured signal;
the service durably accepts it once, returns a safe receipt, makes it available
to the entitled reviewer, records the review decision and tracks the approved
handoff without confusing acceptance, delivery, verification or acknowledgement.

| Dimension | Contract |
|---|---|
| Reporter | Registered frontline reporter; identity and facility entitlement resolved server-side |
| Reviewer | Authorised surveillance reviewer; investigation and disposition remain human decisions |
| Buyer/owner | Candidate programme or implementing organisation; not yet validated |
| Data | Restricted operational signals, reporter/facility references and audit events; synthetic equivalents only during development |
| Primary failure | A signal is lost, duplicated, misrouted, disclosed, or falsely shown as acted upon |
| Outcome evidence | Reproducible integrated journey, durable records, denied unauthorised access and recoverable failures |

Keep the wider vision of trustworthy epidemic intelligence. Stage its delivery:
reporting reliability and review first; partner-governed prioritisation and
interoperability next; disclosure-controlled analytics after sufficient evidence;
models only after task-specific validation. AI, a public API and new channels
must each earn their place through a documented workflow need.

## Scope decisions

| Work | Disposition | Reason / revisit condition |
|---|---|---|
| Existing TypeScript core, contracts and ports | Preserve and integrate | Valuable foundations; verify behaviour at actual boundaries |
| PostgreSQL, tenant controls, audit and outbox | First engineering priority | Necessary to prove durability and recovery |
| Structured SMS | First candidate transport for a synthetic vertical slice | Provider-neutral contract exists; real channel selection remains conditional |
| USSD | Retain as a later candidate adapter | Requires provider/session/provisioning and usability evidence |
| Reviewer console | Workflow-driven application after core acceptance | Queue, decision, provenance and handoff before decorative analytics |
| Integrity commitments/HCS | Preserve boundary; fake adapter first | Separate ledger outage from signal acceptance; test approved envelope before any external anchoring |
| Rules/thresholds | Governed configuration after workflow discovery | No invented operational thresholds or autonomous escalation |
| Official systems/FHIR | Approved mapping and reconciliation only | A JSON export is not conformance or agency integration |
| Public site | Truthful institutional explanation | Must not become health-data intake |
| Tokens, DAO, consumer reporting, autonomous outbreak declaration | Excluded under product contract | No role in the bounded first workflow |
| LLM parsing, nowcasting, predictive maps | Park pending evidence | Structured input does not require an LLM; evaluate separate tasks later |

"Offline-first" remains a vision term in historical documents. Operational copy
must name the actual channel and failure behaviour. USSD requires a connected
session; neither SMS submission nor delivery is guaranteed during a total
network outage. Handset queueing and later delivery require device/provider
evidence. Do not promise an implemented offline handset queue.

## Delivery gates

Gate status is evidence-based, not a percentage of files written. Durations below
are planning ranges in focused engineering days, not calendar commitments. They
assume a working local toolchain and dedicated time; re-estimate after G1.

| Gate | Outcome and acceptance | Dependencies | Accountable role | Planning range / present status |
|---|---|---|---|---|
| G0 | Baseline, source dispositions, architecture and ordered backlog are reviewable; unrelated work preserved | Repository and document access | Product + engineering | This planning batch; prepared, owner review pending |
| G1 | Reproducible toolchain; migrations run from empty on isolated PostgreSQL; separate runtime role; real RLS, rollback and concurrent-write tests | Local disposable DB option; dependency access | Engineering | 2–4 days; pending |
| G2 | Synthetic report → durable acceptance → receipt → restart → entitled reviewer decision works through HTTP and database | G1; test-only identity/provider adapters | Engineering | 3–6 days; pending |
| G3 | Persistent worker recovers crash/retry/ambiguous external success; receipts and handoff outcomes reconcile | G2; acceptance scenarios below | Engineering + operations review | 3–6 days; pending |
| G4 | Reviewer can complete the journey accessibly; empty/error/expired-session/conflict states tested; no fake live metrics | G2/G3; synthetic API contracts | Product + engineering | 3–5 days; pending |
| G5 | Named workflow, data set, recipient, buyer, governance path, fallback and success criteria accepted by partner | Parallel discovery track; human surveillance/privacy owners | Product + institutional owner | External dependency; no date |
| G6 | Chosen provider and handoff sandbox verified; privacy/security review; restore drill; support/training; signed release evidence | G3–G5; approved environment/provider access | Human accountable owners | External dependency; no date |
| G7 | Controlled pilot operated within agreed scope and stop conditions; evaluation and extend/stop decision recorded | G6; explicit release approval | Institutional + product owners | Pilot duration agreed with partner; no start date |

An initial local engineering envelope is 14–27 focused days for G1–G4, based on
the integration work listed here, with substantial uncertainty until G1. This
excludes provider procurement, governance review and real-world validation. Do
not translate it into a promised pilot date or assume the founder's availability.

G6 inherits every applicable prerequisite in [THREAT_MODEL.md](THREAT_MODEL.md)
and [PILOT_PROTOCOL.md](PILOT_PROTOCOL.md): DPIA, processing agreements, incident
response, access review, restore test, external security review, approved
surveillance SOP, training and support. Its abbreviated table entry does not
replace or relax those gates.

## First implementation issues, in dependency order

These are local issue specifications. Creating public tickets with controlled
findings requires a separately sanitised description.

| ID / priority | User and outcome | Acceptance / evidence | Dependency | Next action |
|---|---|---|---|---|
| ER-01 / P0 | Contributor can reproduce verification | Lockfile install; Node/tool versions recorded; test/typecheck/diff results; isolated DB command documented | G0 | Restore local toolchain and establish baseline |
| ER-02 / P0 | Operator can trust private persistence | All migrations execute; restricted runtime role; missing/wrong tenant denied; rollback and concurrent replay tested | ER-01 | Build disposable PostgreSQL harness with synthetic tenants |
| ER-03 / P0 | Reporter receives one durable acceptance | Typed HTTP composition; strict request normalisation; authenticated reporter factory; atomic signal/audit/idempotency/outbox; restart recovery | ER-02 | Trace one structured synthetic command end to end |
| ER-04 / P0 | Reviewer can begin and complete review | Supported transitions agree across domain/schema/API; atomic audit; conflicting decision fails; pagination has no omissions | ER-02/03 | Exercise lifecycle against real database |
| ER-05 / P0 | Operator can recover asynchronous work | Expired claims recover; stale workers cannot complete another lease; remote-success/local-failure reconciles; bounded retry/dead letter | ER-02/03 | Add crash/restart acceptance scenarios |
| ER-06 / P1 | Reporter/reviewer sees truthful external status | Durable receipts and commitment evidence; pending/failed/submitted/acknowledged remain separate; retries do not duplicate action | ER-05 | Specify result-persistence and reconciliation contract |
| ER-07 / P1 | Reviewer completes a usable protected journey | Real synthetic API; server-enforced scope; loading/empty/error/expiry/conflict; keyboard and accessibility checks | ER-03/04/06 | Replace illustrative console incrementally |
| ER-08 / P1 | Owner can review release evidence | Log redaction, rate limits, dependency/secret checks, recovery, representative load, runbooks and rollback tested | ER-03–07 | Turn each operational assumption into a test or drill |

Every issue/PR records role, desired outcome, data class, failure mode,
acceptance evidence, dependencies and rollback. No issue is done on the strength
of a mock returning the expected SQL string.

## First integrated acceptance scenarios

Use exclusively synthetic organisations, reporters, facilities and signals.
Fake external systems must be explicitly labelled; do not connect telecom,
identity, cloud or ledger services through ambient credentials.

1. Apply all migrations to empty PostgreSQL; runtime role cannot migrate or
   bypass tenant controls. Missing/wrong tenant fails without disclosing existence.
2. Reject invalid signature, stale/replayed transport, revoked reporter, wrong
   facility, malformed/oversized input and conflicting idempotency payload.
3. Accept a valid report atomically with audit/idempotency/outbox; repeated and
   concurrent delivery returns one safe acceptance. DB failure cannot return success.
   Distinguish malicious transport-envelope replay from a legitimate provider
   retry after failed durable acceptance: the latter must recover without
   disabling replay protection, silently losing the signal or duplicating it.
4. Restart application and worker; accepted records and pending work survive.
5. List only the reviewer's entitled queue; tied timestamps paginate completely;
   record review transitions atomically and reject stale concurrent decisions.
6. Crash a worker after claim and after simulated remote success. Recover expired
   work, fence stale completion and reconcile outcome before another side effect.
7. Keep provider delivery separate from application acceptance; keep handoff
   preparation, submission and recipient acknowledgement separate.
8. Inspect logs, errors, receipts and adapter egress for prohibited content.
   Ledger adapter receives only the approved commitment envelope.

## Parallel discovery and commercial preparation

Product owner drafts the outreach plan, neutral interview guide, institutional
problem brief and pilot proposition while engineering runs G1–G4. Prioritise
workflow owners and implementing organisations over broad public promotion.
No messages are sent by this programme without explicit outreach authority.

Discovery must capture a recent report journey, bottleneck, existing workaround,
responsible reviewer, current system, connectivity failure path, minimum data,
governance/procurement owner, baseline quality and burden. Capture disconfirming
cases and assess whether an existing tool/configuration already solves the need.
Reported estimates and observed timestamps are different evidence types.

Proceed toward G5 when a named institution accepts the problem map and owns the
next step. Rework scope if the bottleneck is response staffing, investigation,
lab logistics or official-system access rather than report transport. Do not
infer demand from polite interest, a competition award or a synthetic demo.

## Research and claims

Keep conceptual design, executable simulation, implementation tests, provider
sandbox evidence and field outcomes in separate evidence classes. The earlier
simulation is not field-performance evidence. Protocol recovery/public-record
clarification stays a human-supervised research track and does not block safe
synthetic engineering. It does block reuse of unsupported numerical claims.

Every externally used claim needs source, date, environment, method, limitation,
approved wording and reviewer. Funding deadlines and old calendar milestones
are historical leads until checked against current organiser information.

## Completion and stop conditions

Each verified slice has tests, runbook/interface updates and a small reversible
commit. Never stage unrelated controlled plans. Human owners approve clinical
workflow changes and release; passing a readiness evaluator is only a prerequisite.
Pause external activation for missing authority, privacy/safety uncertainty,
unrecoverable data loss, misleading state, failed isolation or absent support.

Exact next engineering action: ER-01, then ER-02. Do not extend the legacy runtime
or add another isolated adapter before proving the integrated private workflow.
