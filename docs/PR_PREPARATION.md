# TrustRx commit stages and PR preparation

## Current candidate — 2 December 2026

PR #2 is merged at `37031aa`. The local candidate is on
`feat/public-entry-d009`, based on fetched `origin/main`, and has not been
committed or pushed. Local tests pass: 89 unit/contract/HTTP tests, 12 real-DB
integration scenarios, typecheck, static website build and whitespace check.
Rendered responsive/task checks pass; full accessibility and formal PR review
remain open. Independent read-only candidate review found no significant issue.
Review and stage only public-safe files. Preserve `.gitignore` and
the four controlled planning documents outside the public allowlist. No
deployment authority is implied.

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

## Ordered commit groups

| Stage | Proposed branch / commit outcome | Scope | Promotion gate |
|---|---|---|---|
| A | `docs/delivery-contract`: establish the governing product and delivery records | Public-safe specs, AGENTS, decisions/assumptions, progress, sitemap, tools, assurance, contribution/security guidance and related README links | Link/classification/consistency review; Git write access |
| B | `feat/company-console-navigation`: connect company, docs and console entry points | apps/web, apps/console, apps/shared; relevant sitemap/design/README and public-start script hunk | Route tests, rendered mobile/tablet/desktop, keyboard/contrast/reflow; no DB claim |
| C | `fix/review-persistence`: align queue pagination and review persistence | Composite cursor/advisory lock changes, migration 0011, readiness IDs, controller conflict response and corresponding tests | Core real-DB journey passes locally; CI plus D008 recreation/failure/precision cases remain |
| D | `feat/synthetic-evaluation`: compose the isolated evaluation runtime | apps/evaluation, synthetic factory, transport/integration tests, evaluation scripts/lockfile, quickstart and CI changes | Clean install/audit; real-database journey; independent review; no external-action states |

These are dependent review units, not separate competing implementations. Split
`package.json`, README and CI hunks intentionally where groups overlap; do not
stage their entire mixed diff automatically. A documentation commit must describe
later groups as proposed/unverified until their evidence is accepted. Root MIT
metadata consistency is a separate narrow housekeeping hunk if retained.

## Excluded from all public stages

Preserve existing controlled/unrelated work without deleting or staging it:
`docs/GTM_AND_FUNDING.md`, `docs/REGULATORY_WORKFLOW_REGISTER.md`,
`docs/STARTUP_EXECUTION_PLAN.md` and the October priority startup-replan document.
Also exclude `.env`, credentials, private master/commercial records, node_modules,
build output, browser profiles/screenshots and temporary database files. Use a
positive file/hunk allowlist; never `git add .` or `git clean` for this handoff.

## PR gate and body

PR #2, which carried the preceding delivery increment, is merged. This candidate
needs its own focused PR, remote CI, independent review, completed acceptance
evidence and explicit deployment authority before any merge or production effect.
No automated deployment.

Use product-focused names and factual authorship. No invented contributors or
automatic tool/vendor co-author trailers; mandatory dependency notices remain.

See [PROGRESS.md](PROGRESS.md) for explicit percentages and denominators.
