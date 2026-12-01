# TrustRx commit stages and PR preparation

Date: 1 December 2026. Seven commits are pushed on
`feat/synthetic-evaluation-workflow`; draft PR #2 targets `main`. The original
local branch is preserved separately. Do not bypass Git lock failures,
force-reset changes or imply that excluded worktree files are part of these
commits.

## Current status

**Done as local artefacts:** source-of-truth plan revision 0.3; governing rules;
decision/assumption pairs; tool/security/accessibility registers; sitemap; website
and console draft; evaluation/core changes and regression test code. Previously
verified: 80 unit/contract/HTTP tests, compile/typecheck and whitespace checks.

**In progress:** full visual/accessibility acceptance; dependency licence/notices
review; D008 API-recreation, failure-cleanup and sub-millisecond cursor regressions.
Clean root/evaluation installs pass. Initial rendered checks at 1440/768/390 show
no horizontal overflow; phone-console keyboard focus is visible. The core real
PostgreSQL journey passes locally. On PR #2, Node 22 tests and the production
dependency audit passed, but the Synthetic PostgreSQL workflow failed before the
journey tests because `pg_ctl` could not start the isolated cluster; the workflow
output lacked the PostgreSQL server-log detail. Failure handling now includes a
bounded, secret-redacted log tail and local test, type and database suites pass
again. Diagnose the next remote run and obtain green CI, independent GitHub review
and remaining acceptance evidence before merge.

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

Draft PR #2 is open from the inspected, committed allowlist. Resolve the failed
PostgreSQL CI job and verify all required checks; prepare any outstanding
acceptance evidence, risks and rollback details. Obtain independent GitHub review
before merge. No automated merge/deployment.

Use product-focused names and factual authorship. No invented contributors or
automatic tool/vendor co-author trailers; mandatory dependency notices remain.

The Git blocker must be resolved before staging/committing in this checkout.
Relevant failed integration/UI gates must be resolved before their stage becomes
PR-ready. See [PROGRESS.md](PROGRESS.md) for explicit percentages and denominators.
