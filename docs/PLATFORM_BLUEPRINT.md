# TrustRx platform blueprint

Version: 0.2 proposal, 1 December 2026. Owner: Hassan.
Classification: public-safe product and architecture planning. Not a release,
clinical-workflow approval, integration claim or statement of installed capabilities.

## The product decision

Build a coherent, installable surveillance platform and public knowledge presence
for African public-health workflows. TrustRx comprises an operational reporting
and review product, a public epidemic-intelligence publication, and a documented
software distribution. These share vocabulary, evidence standards and a visual
identity. Public intelligence can deliver value before a private reporting pilot.

The immediate product is not merely a backend library. Nor does a polished demo
constitute an operational surveillance service. The dashboard, core, collection
channels, documentation, installation, support and public explanation are all
product deliverables. Deliver them in coordinated slices.

This proposal broadens the previous backend-led reset. Existing code has no
presumption of retention. Retain, refactor, replace or integrate an incumbent
according to requirement coverage, quality evidence, licensing, operating cost,
maintainer capacity and migration risk. TypeScript is an implementation candidate,
not the venture's purpose or competitive advantage.

## Product family and boundaries

| Surface | User and outcome | Distribution | First useful release |
|---|---|---|---|
| TrustRx website | Visitor understands product, evidence, limitations and participation | Public website | Clear product narrative, demo, docs, downloads and contact |
| TrustRx Console | Reporter, reviewer and programme administrator complete authorised work | Authenticated web application | Lovable-derived navigation with durable submission and review |
| TrustRx Core | Implementer installs and operates a bounded workflow | Versioned source/release and container distribution candidate | Synthetic reference deployment, migrations, API, worker and restore instructions |
| TrustRx Lite | Authorised reporter submits through an available low-bandwidth channel | SMS and USSD adapters; web fallback where approved | Simulator first; provisioned channel after provider/workflow approval |
| TrustRx Intelligence | Analyst, practitioner and interested public inspect source-linked reports | Public briefings, source catalogue and aggregate map | Manually reviewed Nigeria-focused digest with African context |
| TrustRx Docs | Operator, contributor and adopter can install, evaluate and extend | Versioned documentation site and repository docs | Quickstart, architecture, API, channels, operations and contribution |
| TrustRx Community | Contributors and practitioners can participate without accessing restricted data | Repository contribution and moderated community entry | Contribution guide, discussions candidate, roadmap and conduct/moderation policy |

Names are proposed navigation labels, not separate companies or paid editions.
Do not publish invented package names, registry commands or domains as available.
The installable product needs an operator guide and release evidence; npm
publishing is optional and inappropriate as the only installation story for a
database-backed multi-component service.

## What connects the surfaces

```mermaid
flowchart TD
  subgraph Public["Public product"]
    Site["Website and docs"]
    Intel["Reviewed public intelligence"]
    Releases["Versioned downloads"]
  end
  subgraph Private["Authorised operations"]
    Console["Console"]
    Channels["SMS and USSD adapters"]
    Core["Workflow core and API"]
    Store["Private records and outbox"]
    Handoff["Approved handoff adapters"]
  end
  Sources["Permitted public sources"] --> Intel
  Intel --> Site
  Releases --> Console
  Console --> Core
  Channels --> Core
  Core --> Store
  Store --> Handoff
```

Public intelligence is not an automatic publication of private operational
signals. Any future aggregate publication crosses a separately reviewed release
boundary. Integrity anchoring receives only the approved commitment envelope.

## Existing Lovable experience becomes the interaction reference

Read-only source inspected on 1 December 2026 in project
`bc5aeb91-fecb-4f07-9c45-e70b2beafa40`; paths below were observed, not rendered UX
acceptance-tested. Preserve recognisable flows while engineering their behaviour.

| Observed screen/source | Preserve | Engineer or change |
|---|---|---|
| `/`, `src/pages/Dashboard.tsx` | Summary, trends, disease breakdown, recent reports, quick submission | Typed aggregate queries; explicit source/time window; reviewer workload; safe drill-down |
| `/report`, `ReportPage.tsx` | Structured reporting and recent submissions | Server validation, identity binding, durable receipt, retries, correction and reporter-specific visibility |
| `/map`, `MapPage.tsx` | Geographic exploration and filterable summaries | Real licensed boundaries/geography; spatial uncertainty; accessible table; authorised detail; no invented pin placement |
| `/export`, `ExportPage.tsx` | Filters, preview and download journey | Server-side export policy, field minimisation, audit, expiring download, safe CSV and validated mappings |
| `AppSidebar.tsx` | Collapsible navigation and theme choice | Session-issued capabilities; demo role switch only in isolated synthetic demo |
| Current alert toast | Visible actionable notification | Review-needed signal language, reason and owner; no automatic declaration of an outbreak |

Add a signal detail/timeline, reviewer work queue, handoff reconciliation, source
catalogue, programme configuration and operator health views. Additions must fit
the same shell and role-specific information architecture, not become unrelated
mini applications. See [technical PRD](TECHNICAL_PRD.md) and [design](DESIGN.md).

## Architecture is selected from alternatives

Compare three complete product strategies, including their user interface and
operating model: (A) configure/extend an incumbent; (B) compose collection,
interoperability and intelligence tools with a thin TrustRx workflow; (C) own
the bounded platform core and adapters. A hybrid may win per component.

Run equivalent synthetic scenarios for each: submit, duplicate, correct,
permission denial, reviewer action, channel outage, handoff uncertainty, restore
and upgrade. Score requirement fit (25%), operating burden (20%), workflow/UX
fit (20%), security/governance fit (15%), integration/licensing (10%) and full
cost (10%). Weights are proposed decision preferences, not measured evidence.
Record raw evidence and disqualifying constraints alongside scores. Do not use
weighted totals to excuse a failed security or legal requirement.

| Reference family | Decision to inform | Avoid uncritical copying |
|---|---|---|
| SORMAS, DHIS2 | Configure existing workflows, mobile/offline and integration options before custom work | Claiming SMS, offline support or maps are unique |
| OpenEMR, OpenMRS | Professional install/docs/release practices and role-specific operational UI | Importing an EMR scope, patient charts or billing |
| OpenHIM, OpenLMIS | Adapter contracts, reconciliation and explicit approval/receipt lifecycle | Full sensitive payload logging or logistics feature sprawl |
| CommCare | Configurable collection, field usability and deployment support | Rebuilding a generic forms platform without a need |
| HealthMap, BlueDot, Metabiota | Public-source intelligence, provenance and uncertainty | Assuming public browsing grants a data API or commercial reuse licence |
| Esri, Kinetica | Spatial modelling and analytical performance where measured | Replacing databases or buying platforms for prestige |
| CDC | Domain-specific reporting, public documentation and staged modernisation | Treating a national agency as one comparable software product |
| Net Health | Buyer/workflow specificity and service positioning | Importing unrelated specialty clinical workflows |

The detailed 14-system review remains supporting evidence, not a substitute for
hands-on comparison. See [ecosystem decisions](ECOSYSTEM_DECISIONS.md).

## Sitemap and distribution contract

| Area | Required destinations | Completion evidence |
|---|---|---|
| Website | `/`, `/platform`, `/solutions`, `/intelligence`, `/research`, `/developers`, `/community`, `/about`, `/contact`, `/privacy`, `/terms` | Every navigation target resolves; no unsupported capabilities or partner logos |
| Downloads | `/download`, release detail, checksums, release notes, supported versions | Real artefacts install on a clean environment; no placeholder download button |
| Docs | quickstart, concepts, architecture, API, adapters, configuration, operations, upgrade, troubleshooting, security, contribution | Beginner completes synthetic quickstart; operator completes restore/upgrade |
| Console | overview, submit, signals, signal detail, map, exports, handoffs, sources, settings, operations | Role tests and end-to-end stateful acceptance |
| Intelligence | briefings, disease/topic pages, geography pages, methodology, sources, corrections, archive | Every reported statistic traceable to dated source and status |
| Community | contributing, conduct, roadmap, issue templates, support, security route | Moderation owner and response expectations; no sensitive-data upload requests |

The existing Vercel and Lovable URLs are current entry points, not evidence of
the proposed sitemap. Choose canonical public/app/docs URLs only after ownership
and deployment review. Preserve redirects when consolidating. Do not deploy as
part of accepting this plan.

## Coordinated release programme

| Release | Website/docs/community | Console/core/channels | Intelligence/commercial | Gate |
|---|---|---|---|---|
| R0: direction and specification | Blueprint, sitemap, contribution plan | Lovable inventory; requirement and reuse assessment | Source policy; segment and cost hypotheses | Requirement coverage and evidence register |
| R1: credible public preview | Truthful public pages, synthetic demo, versioned docs | One connected synthetic dashboard-to-core slice; install/restore | Reviewed sample briefing; discovery materials | Clean install and synthetic user journey |
| R2: evaluation candidate | Real release download and limitations | Review queue, permissions, corrections, map/export policy; SMS simulator and USSD session harness | Configure/extend/compose comparison; interviews if separately authorised | Fault recovery, usability and operational ownership |
| R3: partner pilot candidate | Accepted support and change policy | Provisioned channel and approved mapping, rollout/rollback | Scoped agreement, baseline, budget and evaluator | Governance, security, training and named owners |
| R4: repeatable supported release | Supported-version policy and contributor onboarding | Upgrade compatibility, multiple deployments, adapter certification evidence | Renewal/value evidence and procurement pack | Demonstrated support capacity and sustainable cost |

Website/docs/public-source editorial work proceed alongside engineering; they
are not all postponed until a partner signs. Real-data and clinical workflow
activation retain their required approvals. Dates follow capacity assessment;
these are release outcomes, not promises that a solo founder ships all in weeks.

## Accountability and measures

| Stream | Owner needed | Meaningful measure |
|---|---|---|
| Product/design | Founder with workflow reviewer | Task completion, errors, time and comprehension |
| Core and delivery | Engineering maintainer | Durable acceptance, recovery, clean installation and upgrade |
| Intelligence/editorial | Evidence editor with epidemiology reviewer | Source traceability, correction speed and review burden |
| Partnerships | Founder/commercial owner | Validated workflow, budget path, accountable implementation owner |
| Operations/privacy | Named operator and privacy reviewer | Access review, restore evidence, support coverage and incident handling |
| Community | Maintainer/moderator | First useful contribution and resolved support requests |

Partner, buyer and production owner remain open gates. Proposed AI roles and
human responsibilities are specified in [AI_OPERATING_MODEL.md](AI_OPERATING_MODEL.md).

## Documentation authority and completion rule

This is the proposed organising blueprint for the entire product. The existing
product contract, threat model and approvals still govern operational changes.
The earlier engineering reset is a backend workstream within this programme,
not the complete product strategy. Expand or amend those contracts explicitly
where needed; do not silently override them with a pitch or code change.

For every deliverable record: requirement IDs, source/decision, owner, status
(specified, implemented, verified, released), test/evidence, dependencies and
next action. A document is specified work; a live link is not proof of a working
integration. Do not call this baseline exhaustive until every requirement and
reference-system review has an auditable coverage disposition.
