# TrustRx commit stages and PR preparation

## D009 merged candidate — 2 December 2026

PR #2 is merged at `37031aa`. The D009 public-safe candidate was committed as
`433e914` on `feat/public-entry-d009`, based on fetched `origin/main`, and PR #3
was later merged at `329ed8c`. Node 22, production dependency, PostgreSQL and
Vercel checks passed on `a09ec91` before merge.

D010 is a separate candidate on `feat/surveillance-playground-d010`, based at
`329ed8c`. Feature commit `857d53b` and accessibility fix `64739e4` are pushed;
draft PR #4 targets `main`. All five check contexts passed on `2e93aa5` (Node
22, dependency audit, PostgreSQL, Vercel and Vercel Preview Comments). This
status-only follow-up will trigger another CI run; formal review remains open.
The `.gitignore` edit and
four controlled planning documents remain outside the public allowlist. PR #4
is not merged; production deployment authority is not implied.

## Current status

**Done as local artefacts:** source-of-truth plan revision 0.3; governing rules;
decision/assumption pairs; tool/security/accessibility registers; sitemap; website
and console draft; evaluation/core changes and regression test code. Previously
verified: 80 unit/contract/HTTP tests, compile/typecheck and whitespace checks.

**In progress:** full visual/accessibility acceptance; dependency licence/notices
review and formal PR review. Independent read-only candidate review found no
significant issue. The D008 API-recreation, failure-cleanup and sub-millisecond
cursor regressions now pass in local tests. Rendered checks at
1440/768/390 show no horizontal overflow; keyboard focus and reduced-motion
behavior were checked. The expanded real PostgreSQL journey passes locally.

**Planned:** working map/export adapters, SMS/USSD provider sessions, licensed
public-source ingestion/editorial publishing, approved institutional handoff,
supported release/restore/upgrade, named pilot owners and commercial validation.

## Earlier proposed commit groups

The following grouping was considered before the current candidate. D008/D009
work was ultimately committed together as the focused public-safe PR #3 below.
| Stage | Proposed branch / commit outcome | Scope | Promotion gate |
|---|---|---|---|
| A | `docs/delivery-contract`: establish the governing product and delivery records | Public-safe specs, AGENTS, decisions/assumptions, progress, sitemap, tools, assurance, contribution/security guidance and related README links | Link/classification/consistency review; Git write access |
| B | `feat/company-console-navigation`: connect company, docs and console entry points | apps/web, apps/console, apps/shared; relevant sitemap/design/README and public-start script hunk | Route tests, rendered mobile/tablet/desktop, keyboard/contrast/reflow; no DB claim |
| C | `fix/review-persistence`: align queue pagination and review persistence | Composite cursor/advisory lock changes, migration 0011, readiness IDs, controller conflict response and corresponding tests | Core real-DB journey passes locally; CI plus D008 recreation/failure/precision cases remain |
| D | `feat/synthetic-evaluation`: compose the isolated evaluation runtime | apps/evaluation, synthetic factory, transport/integration tests, evaluation scripts/lockfile, quickstart and CI changes | Clean install/audit; real-database journey; independent review; no external-action states |

The table is historical context, not a sequence of pending branches. For future
mixed changes, use a positive file/hunk allowlist and describe unverified stages
as proposed rather than accepted.

## Excluded from public PRs

Preserve existing controlled/unrelated work without deleting or staging it:
`docs/GTM_AND_FUNDING.md`, `docs/REGULATORY_WORKFLOW_REGISTER.md`,
`docs/STARTUP_EXECUTION_PLAN.md` and the October priority startup-replan document.
Also exclude `.env`, credentials, private master/commercial records, node_modules,
build output, browser profiles/screenshots and temporary database files. Use a
positive file/hunk allowlist; never `git add .` or `git clean` for this handoff.

## PR gate and body

PR #2 and PR #3 are merged. PR #3 checks passed on `a09ec91`, including the
Vercel preview. PR #4 is a draft; Vercel preview passed while Node 22, dependency
audit and PostgreSQL checks were pending. Full accessibility acceptance,
required checks, formal review and explicit production deployment authority
remain required before merge. No production deployment is authorized.

Use product-focused names and factual authorship; do not invent contributors.
Mandatory dependency notices remain.

See [PROGRESS.md](PROGRESS.md) for explicit percentages and denominators.

## D010 candidate

Public shell alignment, corrected LinkedIn, analytical/disease pages, public-memory
console, Natural Earth notice and regression/browser evidence form one coherent
candidate. `npm test` (92 passed), typecheck, static build, whitespace and
bounded source/browser review pass; no accepted release claim. Commit `857d53b`
is pushed on `feat/surveillance-playground-d010` for draft PR #4. Preserve
pre-existing `.gitignore` and four controlled documents outside the public
allowlist. Source changes are limited to README, apps/console, apps/shared,
apps/web/public; related public docs, D010 decision pair, notices/evidence and
`test/public-web-build.test.js` / `test/surveillance-demo.test.js`. No database
migration or dependency changes. PR #4 is not merged; no deployment.

Follow-up commit `64739e4` fixes the Lighthouse accessible-name and heading-order
findings and adds regression assertions. Homepage and mobile-console Lighthouse
accessibility scores are 100 after the fixes; full screen-reader testing remains
open. The missing favicon 404 and intermittent high initial CLS are documented
in [D010_DELIVERY_EVIDENCE.md](D010_DELIVERY_EVIDENCE.md).

The branch was created locally without changing ACLs. Current preview verification
and remaining gates are recorded in
[D010_DELIVERY_EVIDENCE.md](D010_DELIVERY_EVIDENCE.md). Use a positive
file/hunk allowlist; do not stage `.gitignore` or the four controlled documents.
