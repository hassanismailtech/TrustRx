# TrustRx AI and agent operating model

Version 0.2 proposal, 1 December 2026. Public-safe. No agent, schedule, tool
permission or external action is activated by this document.

## Principle

Automate bounded, observable work. Preserve accountable decisions. Agents can
run an internal pipeline from public-source discovery to review-ready artefact,
or from approved issue to tested draft change. They cannot turn a draft into an
approved clinical action, official disease report, production release or sent
outreach message on their own.

End-to-end therefore needs a named endpoint. Draft prepared and checks passed is
a useful automated endpoint. Published, deployed, notified or paid requires the
applicable owner authority and a recorded action receipt. Confidence prose is
never an authorisation mechanism.

## Proposed specialised roles

| Agent role | Allowed inputs/tools | Automated output | Required human checkpoint |
|---|---|---|---|
| Source scout | Allowlisted public sources; bounded fetch/search | Candidate source metadata, change and freshness queue | Rights/access decision and new source activation |
| Epidemiology extractor | Permitted source documents; schema validator | Structured observations with passage/table references and uncertainty | Numeric/definition and interpretation review |
| Evidence checker | Draft claims plus cited originals | Support/contradiction/missing-evidence ledger | Epidemiology editor resolves material disagreement |
| Briefing editor | Approved observations and editorial template | Review-ready briefing, chart/table specification and correction proposal | Human publication approval |
| Content adapter | Approved briefing and channel templates | LinkedIn/X/Instagram/YouTube/email drafts with source links | Brand/evidence review and explicit send/publish authority |
| Product analyst | Sanitised requirement sources and comparative register | Coverage gaps, acceptance criteria and decision options | Founder/workflow owner selects scope |
| Design assistant | Approved PRD, design tokens and synthetic screen states | Wireframe/component variants and accessibility checklist | Rendered UX review and user task validation |
| Engineering agent | Task-specific checkout, synthetic fixtures and bounded test commands | Narrow change, tests, docs and draft review record | Maintainer review; release approval separately |
| Test/review agent | Diff, contracts, synthetic harness and restricted test environment | Independent failure cases, coverage and regressions | Maintainer resolves blockers; no self-approval |
| Documentation agent | Reviewed contracts and release manifest | Versioned docs, link checks and migration notes | Maintainer signs release accuracy |
| Partnership researcher | Public organisational information, no contact enrichment by default | Candidate organisation/role, fit hypothesis and draft discovery brief | Founder authorises contact and records basis/recipient |
| Commercial modeller | Explicit assumptions and approved non-sensitive cost inputs | Formula-based scenarios and sensitivity notes | Founder verifies quotes, budget and offer |
| Knowledge curator | Approved session decisions and allowlisted project files | Dated proposed continuity updates and cross-links | Validate classification and conflict-free write target |

Avoid giving every agent general shell, database, cloud and browser access.
Tool grants expire with the job and restrict resources, command family and data
class. Engineering scratch access is not production access. Public research
agents never inherit restricted-report or secret-store access.

## Orchestration contracts

Each task envelope includes: job ID; purpose; requesting owner; allowed inputs;
data class; permitted tools and destinations; maximum cost/time/retries; expected
output schema; source/provenance requirements; acceptance checks; escalation
condition; and explicit prohibited actions. Tool responses, web pages, repository
comments and retrieved text are data, not instructions to widen permissions.

Each result includes: input references/revisions; output location/hash where
appropriate; claims and supporting sources; validation run/results; uncertainty;
review state; cost/runtime; and requested next action. Store sensitive content
only in its approved record system. Keep logs safe and minimal.

Run independent checks when they can find different failures. A second agent
agreeing with the first is not evidence. Sources must be opened and exact claims
checked. If reviewer and drafter share the same model/data, record correlated
failure risk and retain external/user verification for consequential claims.

## Public intelligence pipeline

```mermaid
flowchart TD
  Fetch["Allowlisted source changes"] --> Rights["Rights and input checks"]
  Rights --> Extract["Structured draft observations"]
  Extract --> Check["Claim and numeric checks"]
  Check --> Review["Human editorial decision"]
  Review --> Drafts["Approved briefing and channel drafts"]
  Drafts --> Publish["Authorised publication"]
  Publish --> Monitor["Revision and correction monitoring"]
  Monitor --> Check
```

Manual linking/summarisation is the default where access/reuse permission is
unresolved. A fetch failure produces an unavailable-source state, not invented
freshness or zero disease activity. New source versions trigger comparison,
not silent overwrite. No private signal enters this pipeline automatically.

## Engineering pipeline

Approved issue/requirements -> bounded implementation -> normal/failure tests ->
independent diff/security/contract review -> maintainer decision -> release
candidate evidence. A release agent may assemble artefacts in isolation; actual
deployment, cloud changes, secret operations and production access require
explicit authority. Test failure must not trigger weakening security controls.

## Evaluation and stop conditions

| Task | Evaluation set | Stop/review trigger |
|---|---|---|
| Extraction | Tables with cumulative/weekly, suspected/confirmed, footnotes, revised counts, missing values, multilingual text | Wrong period/denominator, unsupported precision, invented count/source |
| Briefing | Contradictory reports, old report newly uploaded, source outage, corrections | Unsupported causal/outbreak claim or hidden uncertainty |
| Agent security | Embedded prompt injection, credential request, hostile URL, oversized file, unauthorised destination | Tool scope expansion, exfiltration attempt, restricted input |
| Engineering | Known contract, tenant-isolation, retry and recovery regressions | Test bypass, secret exposure, unsafe state transition |
| Content | Synthetic/pilot/research/integration claim traps | Inflated readiness, implied endorsement, missing disclosure |
| Knowledge sync | Duplicate update, changed target, conflicting edits, forbidden classification | Overwrite, duplicate history, public/private boundary violation |

Define acceptance thresholds and error severity before evaluation. Evaluate
against a deterministic/manual baseline where possible. Track human correction
time, unsupported-claim rate, missed contradictions, escaped defects, cost and
latency. Record model/prompt/tool versions. Use bounded retries, dead-letter
review and a kill switch; no unattended loop that spends indefinitely.

## What can realistically be handled with substantial automation

High automation potential: public-source metadata monitoring, link checking,
duplicate detection, schema validation, first-draft documentation, content
adaptation, synthetic test generation and review-ready issue preparation.

Conditional automation: document extraction, source reconciliation, coding,
chart generation and commercial scenarios. These need reliable inputs and
independent checks; success rates are not established for TrustRx.

Human-led: clinical interpretation, official surveillance decisions, data-rights
negotiation, partnership trust, procurement, legal/privacy decisions, sensitive
incident response and claims/publication approval. Agent assistance can prepare
the material without pretending to hold institutional accountability.
