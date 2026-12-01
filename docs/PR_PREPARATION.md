# TrustRx commit stages and PR preparation

## Current candidate — 2 December 2026

PR #2 is merged at `37031aa`. The public-safe candidate is committed as `433e914`
on `feat/public-entry-d009`, based on fetched `origin/main`, and pushed. Draft
PR #3 is open; its Vercel preview check succeeded, while remote CI is pending.
Local tests pass: 89 unit/contract/HTTP tests, 12 real-DB integration scenarios,
typecheck, static website build and whitespace check. Rendered responsive/task
checks pass; full accessibility and formal PR review remain open. Independent
read-only candidate review found no significant issue. `.gitignore` and the four
controlled planning documents remain outside the PR. No production deployment
authority is implied.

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

## Excluded from PR #3

Preserve existing controlled/unrelated work without deleting or staging it:
`docs/GTM_AND_FUNDING.md`, `docs/REGULATORY_WORKFLOW_REGISTER.md`,
`docs/STARTUP_EXECUTION_PLAN.md` and the October priority startup-replan document.
Also exclude `.env`, credentials, private master/commercial records, node_modules,
build output, browser profiles/screenshots and temporary database files. Use a
positive file/hunk allowlist; never `git add .` or `git clean` for this handoff.

## PR gate and body

PR #2, which carried the preceding delivery increment, is merged. PR #3 is open
as a draft; checks passed on code-bearing commit `433e914`, and its Vercel preview
completed. A documentation-only follow-up will trigger a fresh check run. Full
accessibility acceptance, formal review and explicit production deployment
authority remain required before merge. No production deployment is authorized.

Use product-focused names and factual authorship; do not invent contributors.
Mandatory dependency notices remain.

See [PROGRESS.md](PROGRESS.md) for explicit percentages and denominators.
