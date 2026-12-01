# TrustRx delivery status
Date: 1 December 2026. Owner: Hassan. Governing master: revision 0.3.
Public delivery contract: [PRODUCT_PLAN.md](PRODUCT_PLAN.md).

Current [percentage tracker](PROGRESS.md) and machine-readable
[requirement ledger](PROGRESS.json) cover 77 PRD requirements. The
[commit/PR preparation record](PR_PREPARATION.md) separates completed artefacts,
in-progress verification and planned work. The baseline, four incremental
groups, delivery reconciliation and review fix are pushed on
`feat/synthetic-evaluation-workflow` in draft PR #2. This does not establish
acceptance or merge.

## Written in this repository
- Company website/docs/navigation in apps/web; console/report/review views in
  apps/console. Lovable is reference-only.
- Evaluation HTTP/bootstrap in apps/evaluation; new synthetic PostgreSQL instance
  by design, random credentials and non-owner runtime role.
- Typed intake; composite queue cursor; concurrent first-key serialization;
  stale-decision conflict response; migration 0011.
- Independent review fixes: no fabricated external-action transitions; idempotent
  logout, expired-session recovery and case-insensitive JSON media types with
  parameters. Regression transport tests pass.
- Strict AGENTS, governing contract, tool register, sitemap, assurance contract,
  six decision-note/assumption pairs and README links.

## Evidence
| Check | Result | Limit |
|---|---|---|
| TypeScript compile | Pass | Current sources compile |
| node --test after compilation | 80 passed, 0 failed/skipped | Unit/contract/HTTP routes, not database coverage |
| TypeScript --noEmit | Pass | Type checking |
| git diff --check | Pass; line-ending warnings | Tracked whitespace; new files separately inspected |
| PostgreSQL integration | 11 passed, 0 failed | Fresh loopback-only synthetic cluster; migrations, tenant isolation, concurrency, rollback, review and pool recreation |
| Root production dependency audit | Pass at high severity; 8 low findings remain | `cross-spawn`, `ws` and `terser` compatible updates applied; low `elliptic` advisory remains in Hedera SDK dependency tree |
| Evaluation production dependency audit | Pass; 0 vulnerabilities | Runtime dependency audit |
| Git staging | Baseline, four incremental batches, delivery reconciliation and review fix are pushed in draft PR #2 to `main` | Existing `.gitignore` and controlled planning files remain uncommitted; all acceptance and review gates still apply |
| Remote PR CI | Node 22 tests and production dependency audit passed; PostgreSQL startup log showed a permission failure creating its default Unix-socket lock under `/var/run/postgresql` | Isolated test cluster now disables Unix sockets and uses loopback TCP; confirm with a green remote rerun before merge |
| Rendered UI check | Initial pass at 1440/768/390; phone console also inspected | No horizontal overflow; first-tab skip link has visible focus; full taste/accessibility acceptance remains open |
| Browser console/network | Pass on public-only website and console | No failed requests or page errors after runtime capability check |
| Clean install/dependency scan | Root `npm ci` and evaluation `npm ci --prefix apps/evaluation --ignore-scripts` passed | High-severity audits pass; eight low root findings remain and licence/notices review is open |

No production/cloud changes, live feed/channel/handoff, real health data, clinical
result, partner agreement or external publication/contact occurred. Map/export
states are not working adapters. Intelligence is a source catalogue/editorial
plan, not a live feed. Current preview is temporary local development, not hosting
or a promise of background operation.

## Before promotion
1. Add D008 regressions for API recreation, startup/close failure and distinct
   sub-millisecond cursor ordering; then rerun the real-DB journey in CI.
2. Direction selection, rendered look/fix and viewport/reflow, keyboard/focus,
   contrast, targets and error-recovery checks.
3. Review dependency licences/notices and the remaining low-severity advisory.
4. Draft PR #2 is open; diagnose the failed PostgreSQL CI job, verify all remote
   checks pass and obtain independent review before any merge.
5. Explicit hosting decision and reconciliation of legacy public routing with
   new apps. No deployed URL proves it contains the local draft.
