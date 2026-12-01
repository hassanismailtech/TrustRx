# TrustRx implementation and coverage plan

Version 0.2 proposal, 1 December 2026. Public-safe. Read
[PLATFORM_BLUEPRINT.md](PLATFORM_BLUEPRINT.md) first. This is a coordinated
product programme, not permission to deploy or change clinical workflows.

## Component disposition must be earned

| Component | Existing starting point | Required comparison | Reuse acceptance |
|---|---|---|---|
| Console | Lovable React/Tailwind screens and mock contexts | Adapt existing app vs clean application shell with migrated screens | Source/licence review; task fidelity; typed API boundary; all critical states |
| Domain/workflow | `src-ts/domain`, `services`, `contracts`, `ports` | Keep/refactor vs alternate implementation/incumbent configuration | PRD state semantics; domain/DB agreement; normal/failure tests |
| Persistence | `db/migrations`, PostgreSQL adapters | Current schema vs revised model/configured incumbent | Real-database tenant, transaction, migration and concurrency tests |
| API/runtime | Legacy `server.js` plus typed HTTP/runtime foundations | New composition root vs supported framework | Session/auth, validation, idempotency, readiness and operator evidence |
| Messaging | Inbound contracts and adapter foundations | Provider candidates, current national availability and provisioning | Verified callback contract, simulator, delivery/session/replay tests and quote |
| Public site/docs | `public/`, repository Markdown | Extend static site vs dedicated static/docs build | Sitemap, truthful claims, accessible rendered pages, real release downloads |
| Public intelligence | New source/rights/editorial workflow | Manual reviewed workflow vs bounded ingestion tools | Exact claim/source traceability; corrections; rights and freshness |
| Integrity | Existing commitment and HCS boundaries | Required integrity value vs complexity/cost; optional adapter mode | Approved envelope, outage recovery and persisted verifiable receipts |
| Official exchange | Existing mapping/port concepts | Approved manual handoff, OpenHIM mediation or direct approved adapter | Partner mapping, authorisation, conformance/reconciliation evidence |

Do not infer suitability from language choice, existing test count or code volume.
Do not discard useful foundations merely to claim a rewrite. Record a short
decision per component: requirement coverage, observed defects/limits, alternative,
cost/operability, licence and migration. Detailed security findings stay private.

## Proposed repository organisation

This is a possible target layout, not a migration already performed. First use
clear module boundaries in the current repository; move paths only when build,
test and release tooling can preserve a working state. A monorepo tool is optional.

| Proposed path | Responsibility | Independent contract |
|---|---|---|
| `apps/web` | Public product, intelligence and community navigation | Public content only; build-time/runtime separation |
| `apps/console` | Lovable-derived authenticated application | Typed session/query/mutation client |
| `apps/api` | Composition root and HTTP endpoints | Versioned OpenAPI and authorisation |
| `apps/worker` | Outbox, channel/handoff processing and bounded scheduled work | Claim/lease/idempotency/reconciliation |
| `packages/domain` | Pure workflow, schema and transition rules | No transport/provider/global environment dependencies |
| `packages/contracts` | DTOs, schemas and generated client candidate | Compatibility/version checks |
| `packages/ui` | Tokens, accessible primitives and task components | State examples and rendered tests |
| `packages/adapters` | Database, messaging, integrity and official-system ports | Fake + contract tests per adapter |
| `packages/intelligence` | Source metadata, observations and editorial workflow | Public-source classification and provenance |
| `deploy` | Evaluation container definitions and release templates | No credentials; safe defaults; operator guide |
| `docs` | Product, API, design, operating and contributor docs | Versioned with release |
| `tests` | Synthetic unit, integration, fault and browser scenarios | Reproducible environments and safe fixtures |

Publish a server/container release first if that is the simplest dependable
distribution. Publish a reusable SDK only when external developers need one
and its compatibility/support burden is accepted. Do not rename a web app an SDK.
Reassess the main package entry point and actual service version before release;
package metadata alone does not establish product maturity.

## Work packages and dependencies

| Package | Concrete output | Depends on | Acceptance |
|---|---|---|---|
| WP-01 Direction | Founder-reviewed blueprint and requirement coverage register | Current source inventory | Every requested surface has owner/disposition |
| WP-02 Alternatives | Configure/extend/compose prototype comparison | Equivalent scenarios and source/licence access | Raw evidence and total operating burden, not homepage scores |
| WP-03 Experience | Lovable flow map, wireframes, tokens and component states | PRD and source inspection | Rendered review; task and accessibility checks |
| WP-04 Runtime choice | Component dispositions and deployable composition | WP-02; current implementation assessment | Rationale, contracts and synthetic boot |
| WP-05 Persistence | Real DB harness, migrations, role/tenant and worker tests | Reproducible toolchain | Failure/concurrency coverage with supported database |
| WP-06 Connected console | Submit, receipt, queue, detail and review against API | WP-03/04/05 | Restart-safe end-to-end tests and conflicts |
| WP-07 Messaging | SMS simulator and USSD session harness; provider discovery | Approved grammar/contract draft | Timeout/replay/revocation/delivery states |
| WP-08 Public presence | Website, docs, community entry and install guide | Truth/claim and design review | No broken navigation; clean synthetic evaluator journey |
| WP-09 Intelligence | Source register, report template and reviewed sample | Rights/source/editorial checks | Traceable claims, dates, definitions and correction path |
| WP-10 Release | Downloadable reference release, checksums, notes and upgrade/restore | WP-05/06/08 | Independent clean installation and restore |
| WP-11 Pilot preparation | Workflow agreement, baseline, support, budget and evaluation | Discovery and named owners | Required governance/operational approvals |
| WP-12 Repeatability | Reusable onboarding, adapter evidence and support policy | Evaluated deployment | Costs, burden and adoption evidence justify next deployment |

WP-02, WP-03, WP-08, WP-09 and non-contact discovery preparation can proceed
alongside engineering. They are not all blocked behind a production database.
Real provisioned integrations and private data stay behind applicable gates.
Founder time is a constraint: size work in focused hours with uncertainty, then
select active packages; do not present all streams as simultaneous solo execution.

## Coverage ledger template

For every requirement: ID; user/job; source or founder decision; competitor
reference; priority/release; disposition; owner; code/design/contract link;
classification; normal/failure acceptance; verification evidence; status;
blocker; next action. Status vocabulary: `specified`, `in progress`, `implemented`,
`verified`, `released`, `deferred`, `rejected`. A document links requirements;
it does not promote them to verified.

Use separate reviews for capability coverage, visual/workflow quality,
operability and commercial validation. None substitutes for the others. Keep
named stakeholder pipelines, budgets and unpublished security details outside
this public repository under the publication policy.

## Current evidence as of this document

- Blueprint, technical PRD, design and agent operating model: specified drafts.
- Lovable routes/source: inspected; no rendered parity/usability acceptance.
- Existing typed core and migrations: foundations requiring requirement-led assessment.
- Public-source pages: inspected; no newly enabled HealthMap API, provider or official integration.
- Dependencies/tests: not verified green; installation/toolchain blocker previously observed.
- Production release, stakeholder outreach, real-data workflow and social publication:
  not performed by this planning work.

Immediate engineering action is restore a reproducible toolchain and create the
real-database/connected-console acceptance harness while the incumbent comparison
informs component decisions. Do not extend a legacy in-memory runtime into a
pilot or freeze architecture before the comparison is documented.
