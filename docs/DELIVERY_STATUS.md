# TrustRx delivery status
Date: 1 December 2026. Owner: Hassan. Governing master: revision 0.3.
Public delivery contract: [PRODUCT_PLAN.md](PRODUCT_PLAN.md).

Current [percentage tracker](PROGRESS.md) and machine-readable
[requirement ledger](PROGRESS.json) cover 77 PRD requirements. The
[commit/PR preparation record](PR_PREPARATION.md) separates completed artefacts,
in-progress verification, planned work and four proposed commit groups.
Prepared groups are not staged files or successful commits.

## Written in this repository
- Company website/docs/navigation in apps/web; console/report/review views in
  apps/console. Lovable is reference-only.
- Evaluation HTTP/bootstrap in apps/evaluation; new synthetic PostgreSQL instance
  by design, random credentials and non-owner runtime role.
- Typed intake; composite queue cursor; concurrent first-key serialization;
  stale-decision conflict response; migration 0011.
- Independent review fixes: no fabricated external-action transitions; idempotent
  logout and expired-session recovery. Regression transport tests pass.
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
| Git staging | Governance and public-shell commits recorded locally | `a37dd12` and `dda5a4b` on the feature branch; no push, PR or merge yet |
| Rendered UI check | Initial pass at 1440/768/390; phone console also inspected | No horizontal overflow; first-tab skip link has visible focus; full taste/accessibility acceptance remains open |
| Browser console/network | Pass on public-only website and console | No failed requests or page errors after runtime capability check |
| Clean install/dependency scan | Not verified | Cached compiler recovery/staged driver do not prove distribution |

No production/cloud changes, live feed/channel/handoff, real health data, clinical
result, partner agreement or external publication/contact occurred. Map/export
states are not working adapters. Intelligence is a source catalogue/editorial
plan, not a live feed. Current preview is temporary local development, not hosting
or a promise of background operation.

## Before promotion
1. Re-run the real-DB journey in CI and retain the local acceptance evidence above.
2. Direction selection, rendered look/fix and viewport/reflow, keyboard/focus,
   contrast, targets and error-recovery checks.
3. Clean dependency installation/integrity and audit.
4. Authorised Git metadata writes; split tested units; commit; PR with evidence;
   independent review/required CI before merge.
5. Explicit hosting decision and reconciliation of legacy public routing with
   new apps. No deployed URL proves it contains the local draft.
