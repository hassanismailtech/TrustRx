# TrustRx technical product requirements

Version 0.2 proposal, 1 December 2026. Owner: Hassan. Public-safe specification.
Parent: [platform blueprint](PLATFORM_BLUEPRINT.md). All capabilities below are
requirements, not claims of implementation. Existing operational approvals remain
required. This replaces neither a partner-specific workflow specification nor
a conformance test plan.

## Outcome, users and service boundaries

TrustRx connects structured frontline signals, accountable human review,
traceable handoffs and separately curated public intelligence. The product must
be understandable, installable and operable by another team. An adopter must
not need the founder's private context to reproduce the synthetic deployment.

| Role | Job | Success | Principal harm/failure |
|---|---|---|---|
| Public visitor | Evaluate credibility, read reports, find docs/downloads | Finds current evidence and correct participation route | Mistakes demo or unverified signal for official surveillance |
| Reporter | Submit and correct authorised observations | Knows what was accepted and how to follow up | Lost/duplicated signal, disclosure or misleading receipt |
| Reviewer | Triage and document follow-up | Can find, understand and act within entitlement | Missed work, unsupported priority, false escalation |
| Programme administrator | Manage participation and configuration | Controlled enrolment, versioned rules and access | Excess privilege or unreviewed operational change |
| Integration operator | Reconcile channel and external handoffs | Distinguishes attempted, accepted and acknowledged | Duplicate external action or concealed uncertainty |
| Intelligence editor | Turn permitted sources into traceable briefings | Reviewed claim/source relationship and correction record | Fabricated statistic, stale claim or unauthorised reuse |
| Implementer/contributor | Install, upgrade or extend safely | Reproducible documented boundary | Unmaintainable fork, unsafe defaults or broken upgrade |

Initial disease, facility network, language, operator hours and notification
targets must be selected with a workflow owner. Nigeria is the proposed initial
public editorial focus; African coverage expands only with source/review capacity.
No diagnosis, treatment, autonomous outbreak declaration or patient record system.

## Priority and traceability

E = evaluation-release requirement; P = partner-pilot requirement; L = later
conditional capability. Public website and reviewed public-source intelligence
can progress independently of P. Every requirement below needs an issue with
owner, evidence link, implementation path and verification status before closure.
None is marked done by this specification.

### Website, docs, distribution and community

| ID | Priority | Requirement | Acceptance evidence |
|---|---|---|---|
| WEB-01 | E | Explain reporting, review, trust and intelligence as connected product surfaces | Visitor can identify audience, current status and intended outcome without a pitch presentation |
| WEB-02 | E | Public demo uses isolated synthetic records | Persistent demo label; no route from demo credentials to restricted environment |
| WEB-03 | E | Publish actual downloads and versioned install instructions | Download checksum matches release; clean install completes synthetic walkthrough |
| WEB-04 | E | Link product, research, documentation, community and contact consistently | Navigation/link checker passes; canonical URLs documented |
| WEB-05 | E | Publish evidence/status labels and limitations | Integration and research statements link dated evidence or say proposed |
| WEB-06 | E | Accessible, responsive, restrained public design | Keyboard review, contrast checks and narrow-screen QA recorded |
| DOC-01 | E | Beginner and operator quickstarts are separate | New evaluator installs synthetic instance; operator finds backup/restore prerequisites |
| DOC-02 | E | Version API, config, adapter and migration docs with software | Supported-version matrix and compatibility checks accompany release |
| DOC-03 | E | Contribution, conduct, support and private security routes are explicit | Maintainer verifies routes; issue templates discourage restricted data |
| DOC-04 | E | Releases identify artefact, source revision, licence and known limits | Release manifest and checksums present; dependency notices reviewed |
| DOC-05 | P | Installation modes describe responsibility and isolation | Self-host/managed operator responsibilities accepted; no secure-production claim from quickstart alone |

### Identity, reporting and channel workflows

| ID | Priority | Requirement | Acceptance evidence |
|---|---|---|---|
| IAM-01 | E | Sessions and capabilities derive from server-side membership | Modified client role cannot expand access |
| IAM-02 | E | Enforce organisation, programme and record entitlement at every endpoint | Cross-tenant reads/writes/exports denied; direct IDs and background jobs covered |
| IAM-03 | P | Revocation, lost-phone handling and access review | Revoked credentials fail on next policy check; event audit retained safely |
| IAM-04 | P | Privileged authentication and recovery resist takeover | Reviewer/admin authentication and recovery controls accepted by security owner |
| SIG-01 | E | Minimum structured submission with schema/ruleset version | Invalid, unknown and excessive fields rejected or quarantined according to contract |
| SIG-02 | E | Bind authenticated reporter to permitted facility/programme | Request-supplied identity cannot impersonate another reporter |
| SIG-03 | E | Atomic durable acceptance with audit/outbox | Crash before commit returns no false receipt; committed request survives restart |
| SIG-04 | E | Idempotent submission and transport replay defence | Same key/same payload returns same result; changed payload conflicts; dedup scope tested |
| SIG-05 | E | Receipt states acceptance only | UI/message does not imply clinical verification or delivery to authorities |
| SIG-06 | E | Append corrections with revision linkage | Original remains reconstructable; concurrency conflict reported; new review needed where policy says |
| SIG-07 | P | Reporter feedback and safe follow-up route | Minimal receipt/status messages; no sensitive disease/location details on shared-device notification |
| SMS-01 | E | Provider-neutral inbound adapter and synthetic simulator | Malformed, duplicated, reordered and unauthorised callbacks covered |
| SMS-02 | E | Track outbound receipt attempt and delivery separately | Provider acceptance, delivered, failed and unknown are distinct |
| SMS-03 | P | Validate actual provider security/provisioning contract | Dated provider-specific verification, sender/shortcode approval and end-to-end test |
| SMS-04 | P | Parse explicit versioned message grammar with bounded correction prompt | Valid/invalid/multipart/encoding/length tests; no LLM required for structured grammar |
| USD-01 | E | Model USSD sessions and menu state server-side | Duplicate callbacks, timeout, resume policy and confirmation tested without real subscriber data |
| USD-02 | P | Commit USSD report only on explicit valid confirmation | Abandoned session creates no accepted report; replayed confirmation does not duplicate |
| USD-03 | P | Localise/test menus within measured network constraints | Partner-language comprehension and actual session/provider limits measured |
| CHN-01 | P | Channel fallback reflects available infrastructure | Document manual fallback; total outage not described as successful SMS/USSD submission |

### Console, maps, review, integrity and export

| ID | Priority | Requirement | Acceptance evidence |
|---|---|---|---|
| UI-01 | E | Preserve Lovable's overview, submit, map and export journeys | Route-by-route acceptance against source inventory and user tasks |
| UI-02 | E | Replace mock contexts with typed query/mutation adapters | Production build cannot initialise synthetic records or select arbitrary role |
| UI-03 | E | Show loading, empty, denied, offline, stale, partial and failed states | Each state has a test/demo fixture and useful recovery action |
| UI-04 | E | Every card/chart states metric, time window and source | Metric reconciliation against API query, including zero vs missing distinction |
| REV-01 | E | Work queue supports stable pagination, filters and authorised assignment | Tied timestamps cause no skipped items; filters/bookmarks preserve scope |
| REV-02 | E | Detail screen shows revisions, review history, provenance and handoff | Timeline order, actor scope and revision version checked |
| REV-03 | E | Review uses allowed transitions, reason and optimistic concurrency | Invalid/stale decisions fail without partial mutation |
| REV-04 | P | Priority is explained using approved rules/version | Fixtures reproduce rule result; no invented operational threshold |
| REV-05 | P | Overdue work notification has owner and escalation policy | Retry/quiet-hours/rate limits and reviewer coverage accepted |
| MAP-01 | E | Use licensed geometry and geographic IDs with precision metadata | Boundary/version/attribution recorded; ambiguous place not silently geocoded |
| MAP-02 | E | Public-source and private programme layers remain distinct | No private event appears in public map/cache/export; API enforcement tested |
| MAP-03 | E | Provide accessible list/table and uncertainty/source legend | Keyboard path and non-colour interpretation verified |
| MAP-04 | P | Apply approved disclosure controls to aggregation | Small-cell and differencing scenarios reviewed; suppression not hard-coded from an invented universal threshold |
| INT-01 | E | Produce canonical private-event integrity commitments | Deterministic vectors; forbidden envelope fields rejected; secrets remain private |
| INT-02 | E | Ledger outage does not erase accepted reports | Pending/retry/failed states visible; verification never implies clinical truth |
| INT-03 | P | Reconcile approved anchoring receipts and verifier behaviour | External reference persisted; unknown outcome does not cause unsafe repeat |
| EXP-01 | E | Export scope/fields enforced server-side | Modified client filters cannot widen scope; exported columns match entitlement |
| EXP-02 | E | Preview and download correspond to one authorised snapshot | Snapshot ID, filter, revision and expiry recorded; expired link denied |
| EXP-03 | E | CSV and structured exports handle hostile content | Formula injection, escaping, encoding and size-limit tests |
| EXP-04 | P | FHIR/IDSR/SORMAS/DHIS2 labels require target-approved mapping | Profile/mapping validation and reconciliation evidence; no generic JSON compatibility claim |
| HND-01 | E | Separate dispatch, destination acceptance and acknowledgement | Timeout leaves unknown until reconciliation; manual resolution audited |
| HND-02 | P | External handoff has idempotency and responsible operator | Duplicate and ambiguous-outcome tests with partner sandbox/fake |

### Public intelligence, editorial and research

| ID | Priority | Requirement | Acceptance evidence |
|---|---|---|---|
| SRC-01 | E | Maintain source/rights/access/freshness register | Each enabled source has owner, canonical URL, retrieval date and reuse decision |
| SRC-02 | E | Preserve publication, event/period, retrieval and revision dates separately | Time-zone and epidemiological-week fixtures; no publication-date substitution for event onset |
| SRC-03 | E | Detect revised and conflicting reports | Prior version retained where permitted; material difference flagged for review |
| SRC-04 | E | Treat HealthMap as conditional source/partnership integration | No active ingestion until current terms/API/access and permitted uses verified |
| EPI-01 | E | Briefings link claims to exact source passages/tables | Editor can reproduce every numeric claim and qualifier |
| EPI-02 | E | Distinguish suspected/confirmed/deaths/cumulative/weekly counts | Incompatible definitions never combined into one unqualified total |
| EPI-03 | E | Publish geography, period, uncertainty and coverage limits | No reports never implies no disease; source gap visible |
| EPI-04 | E | Version public corrections and retractions | Original/revised wording, reason and timestamp preserved as appropriate |
| EPI-05 | E | Separate external source observations from TrustRx interpretation | Labels and methodology reviewed; no official endorsement inferred |
| EPI-06 | L | Subscriptions and saved topics require consent and unsubscribe | Consent/withdrawal lifecycle and minimal subscriber data tested |
| RES-01 | E | Research page distinguishes proposal, simulation, implementation and field evaluation | Manuscript claims link method/data provenance; awards are not validation |
| RES-02 | L | Models have approved task, baseline, dataset rights and evaluation | Shadow evaluation and error review precede operational exposure |

### Installation, operations, privacy and reliability

| ID | Priority | Requirement | Acceptance evidence |
|---|---|---|---|
| OPS-01 | E | Install API, worker, database and synthetic seed reproducibly | Fresh environment checklist and teardown; generated secrets not committed |
| OPS-02 | E | Migration applies against real supported database | Constraints, transitions and tenant policy tested with non-owner application role |
| OPS-03 | E | Worker claims recover after crash without stale completion | Lease/fencing/concurrency and poison-job tests on real database |
| OPS-04 | E | Telemetry supports operator action without payload leakage | Redaction tests, safe correlation IDs, queue/lag/error dashboards |
| OPS-05 | E | Readiness checks dependencies truthfully | Failure injection makes readiness fail appropriately; no secret detail in public health endpoint |
| OPS-06 | P | Backup, restore, upgrade and rollback are rehearsed | Recovery evidence against agreed RPO/RTO and migration compatibility |
| OPS-07 | P | Retention/deletion covers replicas, exports and backups | Data inventory and contractual retention approved; audit retention separately justified |
| OPS-08 | P | Incident and suspension controls exist | Named operator, stop conditions, contact path and practice exercise |
| OPS-09 | E | Dependencies, licences and release artefacts are traceable | SBOM/notices candidate, dependency scan and checksum evidence |
| OPS-10 | E | Documentation and contracts ship with implementation | API/schema/docs compatibility gate and reviewed release notes |
| AI-01 | E | Agent tools and input classifications are allowlisted | Public-source agent cannot read private reports or publish externally |
| AI-02 | E | AI outputs carry provenance, evaluation and review status | Unsupported claim and prompt-injection fixtures block promotion |
| AI-03 | P | Any restricted-data AI requires explicit approved purpose | No restricted input reaches model/vendor before approval and tested control |

## Proposed domain and data contracts

| Entity | Required fields/relationships | Classification and constraint |
|---|---|---|
| ProgrammeMembership | tenant, actor, role/capability, scope, validity, revocation | Restricted; server-owned authority |
| Signal | internal ID, programme, reporter binding, schema version, observed time/precision, receipt time, structured syndrome/quantity, revision | Restricted; minimum approved dataset, no patient names by default |
| ReviewDecision | signal/revision, actor, expected version, transition, reason, decision time | Restricted operational evidence; append-only history |
| Handoff | signal revision, destination config reference, state, attempt, external receipt/reference | Restricted; separate lifecycle from signal disposition |
| ChannelReceipt | provider event ID/hash, attempt, delivery state, callback time, dedup scope | Restricted; raw body persistence requires separate necessity decision |
| IntegrityRecord | canonicalisation/key version, commitment state, safe ledger receipt | Private linkage; only approved envelope public |
| SourceDocument | canonical URL, publisher, rights status, dates, permitted checksum/version, period/geography | Public-source metadata; no automatic right to mirror document |
| IntelligenceObservation | source reference, extraction location, definition, value/unit, geography precision, confidence/review | Public candidate; publish after rights and editorial review |
| Briefing | slug, version, claims/source links, author/reviewer, publication/correction status | Public approved content; drafts separate |
| ExportJob | actor/scope, snapshot, schema, reason, lifecycle, expiry, download audit | Restricted until approved aggregate publication |

Store event timestamps as UTC with original precision/time-zone information when
relevant. Preserve local reporting periods and epidemiological-week definitions.
Never infer a precise timestamp from a week label. Store missing, zero and unknown
as distinct values. Do not flatten a media report, syndromic signal and confirmed
case into one `OutbreakReport` type.

## Proposed API surface

These paths are specification candidates, not current endpoints. Publish OpenAPI
and contract tests before binding them. All private routes use server-issued
identity/scope, bounds, redaction and safe error envelopes.

| Method/path | Input and result | Critical behaviour |
|---|---|---|
| `GET /api/v1/session` | Current actor, tenant context and capabilities | No arbitrary client elevation |
| `POST /api/v1/signals` | Versioned structured DTO + idempotency key -> durable receipt | Reject identity overrides; accept only after commit |
| `GET /api/v1/signals` | Bounded filters + opaque composite cursor -> scoped page | Stable `(received_at,id)` equivalent ordering |
| `GET /api/v1/signals/{id}` | Scoped detail with safe timeline | Denial consistent with disclosure policy |
| `POST /api/v1/signals/{id}/revisions` | Expected version + correction -> new revision | Conflict when stale; audit atomic |
| `POST /api/v1/signals/{id}/decisions` | Expected version, allowed decision/reason | Domain/DB state machines agree |
| `GET /api/v1/overview` | Programme/time window -> approved aggregates | No cross-tenant or suppressed count leakage |
| `GET /api/v1/map` | Viewport/layer/window -> permitted geometry summaries | Bounded geography, precision and disclosure |
| `POST /api/v1/exports` | Format, scope/filter, purpose -> authorised job | Re-authorise at creation and retrieval |
| `GET /api/v1/exports/{id}` | Job status and permitted expiring download | No raw unrestricted object-store URL |
| `GET /api/v1/handoffs` | Operator filters -> reconciliation queue | Unknown status visible, not silently retried |
| `POST /api/v1/channels/{provider}/inbound` | Provider-specific verified callback | Transport authentication before parsing/trust |
| `POST /api/v1/channels/{provider}/delivery` | Verified delivery event | Replay-safe and reorder-aware |
| `POST /api/v1/channels/{provider}/ussd` | Session callback -> bounded menu/confirmation | No health payload in URL/logs |
| `GET /public/v1/briefings` | Published metadata/approved content | Public store only; licence/attribution supplied |

Conventions: validation errors are actionable without echoing restricted input;
conflicts return safe current-version guidance; retry advice distinguishes safe
replay from unknown external action. Define exact status codes and schemas per
route in OpenAPI, including rate-limit/error objects, before implementation.
Do not add cross-origin credential access or insecure cookies for demo convenience.

## Lifecycle design

Keep orthogonal state machines: signal disposition; transport delivery; integrity
anchoring; official handoff; editorial review; export job. A report may be
received while its receipt delivery is unknown and anchoring is pending. The UI
must show that combination. Use existing approved signal truth states until a
reviewed migration changes them. Never equate a `verified` signal with a lab
diagnosis or an automatically authorised public outbreak announcement.

## Nonfunctional acceptance and sizing

No workload, availability, latency, recovery or support promise is established
by this PRD. Before R2, write a synthetic benchmark profile with concurrent
reporters/reviewers, callback burst, record count, export size and retention.
Measure p50/p95 latency, failure/duplicate rate, queue age, resource/cost and
recovery. Proposed evaluation targets must be justified against observed workflow
and declared infrastructure; do not reuse hackathon/simulation figures as SLOs.

Accessibility target: assess applicable WCAG 2.2 AA criteria, not a blanket
certification. Low-bandwidth design: paginated data, bounded map payload,
lazy-loaded map/chart bundles, explicit retry and tested payload budgets.
Security: tenant isolation, least privilege, secret management, encryption,
redacted observability, dependency review and incident procedures remain mandatory.

## Release acceptance scenarios

1. Clean install -> synthetic enrolment -> web submission -> durable receipt ->
   reviewer queue/detail -> valid decision -> fake handoff -> reconciled state.
2. Same flow from SMS simulator and USSD session harness, including invalid sender,
   malformed text, duplicate callbacks, timeout, repeat confirmation and network loss.
3. Restart API/worker/database at documented boundaries; no lost accepted record,
   duplicate decision or stale worker overwrite; unknown external outcomes visible.
4. Tamper with role, tenant, IDs, filters, cursor, export and download link; private
   information remains denied and audit content remains safe.
5. Dashboard, map and exported snapshot reconcile with authorised durable data;
   empty/stale/suppressed/failed states are understandable without operator lore.
6. Ingest permitted public metadata -> extract draft -> reviewer checks claim ->
   publish -> detect revised source -> correct; private records never enter pipeline.
7. Download release -> verify checksum -> install -> backup -> upgrade -> restore,
   using versioned docs and no founder-held credentials.
8. User with keyboard/small screen/slow connection completes critical tasks;
   report comprehension, errors and burden, not merely screenshot fidelity.

## Unfinished specification work

This baseline deliberately records the missing work rather than claiming exhaustive
completion: route-level OpenAPI/JSON schemas, exact approved disease/field dictionary,
screen-level annotated wireframes, full interaction QA, provider contract matrix,
source-by-source rights decisions, installation manifests, real-database test suite,
threat/privacy review and measured SLOs. Assign each to requirement IDs. Expand the
100-capability comparative register into a coverage matrix of source evidence,
adopt/adapt/defer/reject decision and implementation/test links; do not count a
feature-name list as a complete technical specification.

## D010 clarification — 2 December 2026

Existing MAP/EPI/AI requirements include temporal aggregation, geographic clustering and evaluated predictive analytics, beyond LLM summarisation. Intended disease scenarios include cholera, Lassa fever, Ebola (including Bundibugyo context), diphtheria, yellow fever, mpox and other epidemic syndromes. Disease-specific definitions and operational rules require workflow validation. The browser-only public playground is a separate synthetic mode with in-memory submit/review, analytical filters and labelled JSON export; it has no durable receipt or authority. Public-source geographic maps and forecasts remain unimplemented. Newsletter initially opens a manual subscription-request email; no automatic subscription or message delivery. No acceptance closure/denominator change implied.
