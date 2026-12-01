# D004 — Verified incremental Git delivery

Date: 1 December 2026. Accountable owner: Hassan.

## Decision
Small coherent tested commits; PR after relevant checks; independent review and required CI before merge. No artificial contributor attribution or tool-named branches.

## Authority and evidence
Explicit founder instruction.

The public governance, website/console and persistence batches are committed
locally as `a37dd12`, `dda5a4b` and `969128d`. Unit/contract/HTTP tests,
local real-PostgreSQL integration, clean installs, typecheck, whitespace check
and high-severity dependency audits pass. D008's remaining failure/recreation/
precision regressions, full visual acceptance, remote CI and independent review
are still gates; no push or PR has been made yet.

## Alternative and tradeoff
One large unverified commit, false commit claims or bypassing protected metadata. Reversibility: preserve source/history, change through a new decision and relevant tests; do not silently overwrite prior choices.

## Review trigger
The branch is committed and pushed, and required CI and independent review are complete.

Read [assumptions.md](assumptions.md). Implementation and verification states remain distinct.
