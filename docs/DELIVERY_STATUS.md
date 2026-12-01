# TrustRx delivery status
Date: 1 December 2026. Owner: Hassan. Governing master: revision 0.3.
Public delivery contract: [PRODUCT_PLAN.md](PRODUCT_PLAN.md).

## Current local candidate — 2 December 2026

PR #2 is merged into `main` at `37031aa`. The public-safe candidate is committed
as `433e914` on `feat/public-entry-d009` and pushed from fetched `origin/main`.
Draft PR #3 targets `main`; Node 22, production dependency, PostgreSQL and
Vercel checks passed on `a09ec91`. Subsequent changes are status-documentation
only; formal review and acceptance remain open.

- Added seven lifecycle regressions and expanded real-PostgreSQL coverage for HTTP
  application recreation, receipt replay/conflict, atomic record counts and
  distinct sub-millisecond cursor ordering.
- `npm test`: **89 passed, 0 failed/skipped**. `npm run typecheck`,
  `npm run build:web`, and `git diff --check`: passed.
- `npm run test:integration`: **12 passed, 0 failed/skipped** on an isolated
  rerun with a fresh PostgreSQL cluster, including replay and cursor scenarios.
  The first concurrent run timed out during startup; no test failed on rerun.
- Rendered preview checked at 1440/768/390 CSS pixels with no horizontal overflow.
  Keyboard skip-link focus, Product-menu operation, reporting-channel/journey
  controls and reduced-motion behavior were checked. Sampled contrast pairs were
  at least 5.49:1; full contrast, screen-reader and taste acceptance remain open.
- Review corrected the homepage title and `/ai` title capitalization. Independent
  read-only review of the public-safe candidate found no significant issue;
  formal PR review is still required.
- No production deployment has occurred. The candidate changes Vercel
  production build/routing configuration, so verify the hosting project's
  merge-triggered effects and obtain separate deployment authority before merge.
  `.gitignore` and four controlled planning documents remain outside the public
  allowlist and uncommitted.

Current [percentage tracker](PROGRESS.md) and machine-readable
[requirement ledger](PROGRESS.json) cover 77 PRD requirements. The
[commit/PR preparation record](PR_PREPARATION.md) separates completed artefacts,
in-progress verification and planned work. The baseline, four incremental groups, delivery reconciliation, review fix and
PostgreSQL CI fix are merged in PR #2. The D009/D008 candidate is in draft PR #3.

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
| node --test after compilation | 89 passed, 0 failed/skipped | Unit/contract/HTTP routes, not database coverage |
| TypeScript --noEmit | Pass | Type checking |
| git diff --check | Pass; line-ending warnings | Tracked whitespace; new files separately inspected |
| PostgreSQL integration | 12 passed, 0 failed/skipped | Fresh loopback-only synthetic cluster; includes D008 application recreation, receipt replay/conflict and sub-millisecond pagination |
| Root production dependency audit | Pass at high severity; 8 low findings remain | `cross-spawn`, `ws` and `terser` compatible updates applied; low `elliptic` advisory remains in Hedera SDK dependency tree |
| Evaluation production dependency audit | Pass; 0 vulnerabilities | Runtime dependency audit |
| Git staging | PR #2 merged; candidate committed as `433e914`, pushed, and tracked by draft PR #3 | `.gitignore` and controlled planning files remain excluded and uncommitted |
| Remote PR CI | Draft PR #3 checks passed on `a09ec91`, including Vercel preview | Subsequent local changes are status-documentation only; see PR #3 for live status |
| Rendered UI check | Initial pass at 1440/768/390; phone console also inspected | No horizontal overflow; first-tab skip link has visible focus; full taste/accessibility acceptance remains open |
| Browser console/network | Pass on public-only website and console | No failed requests or page errors after runtime capability check |
| Clean install/dependency scan | Root `npm ci` and evaluation `npm ci --prefix apps/evaluation --ignore-scripts` passed | High-severity audits pass; eight low root findings remain and licence/notices review is open |

No production deployment, live feed/channel/handoff, real health data, clinical
result, partner agreement or external publication/contact occurred. A Vercel
preview was generated for draft PR #3. Map/export states are not working adapters.
Intelligence is a source catalogue/editorial plan, not a live feed. The local
preview is temporary and does not prove production hosting or background operation.

## Before promotion
1. Complete contrast, screen-reader and product-taste acceptance.
2. Review dependency licences/notices and the remaining low-severity advisory.
3. Complete formal independent review and required checks on draft PR #3 before
   merge.
4. Confirm the hosting/production side effect before any merge that can trigger
   Vercel deployment. No production deployment is authorized.
5. Reconcile legacy public routing with new apps. No deployed URL proves it
   contains this local candidate.

## D009 public entry increment — 2 December 2026

See [D009_DELIVERY_EVIDENCE.md](D009_DELIVERY_EVIDENCE.md) for the updated
validation evidence and remaining accessibility/review gates.
