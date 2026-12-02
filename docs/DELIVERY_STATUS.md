# TrustRx delivery status
Date: 1 December 2026. Owner: Hassan. Governing master: revision 0.3.
Public delivery contract: [PRODUCT_PLAN.md](PRODUCT_PLAN.md).

## D009 merged delivery — 2 December 2026

PR #2 is merged into `main` at `37031aa`. The D009 public-safe candidate was
committed as `433e914` on `feat/public-entry-d009`; PR #3 was subsequently
merged into `main` at `329ed8c`. Node 22, production dependency, PostgreSQL and
Vercel checks passed on `a09ec91` before that merge. The separate D010 local
candidate is described below; it has not been pushed or opened as a PR.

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
PostgreSQL CI fix are merged in PR #2. The D009/D008 candidate was merged in
PR #3. D010 is a separate local candidate.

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
| Git staging | D009 merged through PR #3; D010 commit `857d53b` is pushed and tracked by draft PR #4 | `.gitignore` and four controlled planning documents remain excluded |
| Remote PR CI | PR #3 passed on `a09ec91`; all five PR #4 check contexts passed on `e64cb17` | A documentation follow-up will trigger another CI run; formal review remains open |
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
3. Complete full accessibility acceptance, required remote checks and formal
   independent review on a D010 PR before considering merge.
4. Confirm the hosting/production side effect before any merge that can trigger
   Vercel deployment. No production deployment is authorized.
5. Reconcile legacy public routing with new apps. No deployed URL proves it
   contains this local candidate.

## D009 public entry increment — 2 December 2026

See [D009_DELIVERY_EVIDENCE.md](D009_DELIVERY_EVIDENCE.md) for the updated
validation evidence and remaining accessibility/review gates.

## D010 implementation checkpoint — 2 December 2026

Corrected LinkedIn to https://www.linkedin.com/showcase/trust-rx. Public header/content/footer use a shared grid, repaired CSS carets and brighter accents. Disease catalogue restores Nigeria/African surveillance context and official NCDC/Africa CDC/WHO links. /intelligence and public console share a synthetic aggregate/threshold/trend explorer; fictional zone matrix remains distinct from public-domain Natural Earth country outlines (context only, 51 countries). /console/ now supports browser-memory submit, review, filters, JSON export and reset, while connected PostgreSQL evaluation and failures retain separate handling. /newsletter opens a reviewed mailto request, without automatic collection/subscription.

Predictive analytics scope restored: aggregation/coverage, anomalies and spatial screening, calibrated forecasts, preparedness, and complementary LLM evidence work. Only deterministic demo aggregation/thresholds execute today. No live disease feed, trained forecast, official acknowledgement, messaging or newsletter provider enabled.

Independent source review found no blocking mode/input/export issue; rendered task verification recorded separately. Latest starting HEAD 329ed8c includes merged PR #3; earlier D009 permission-blocker statements are historical. Existing unrelated planning files preserved. Current source sync is pending because Drive connector is unavailable in this session.

## Final D010 delivery state — 2 December 2026

The D010 feature branch `feat/surveillance-playground-d010` is based on
`329ed8c`; feature commit `857d53b` and accessibility fix `64739e4` are pushed,
and draft PR #4 targets `main`. Branch creation succeeded without changing
ACLs. `.gitignore` and four controlled planning documents remain excluded. PR
#4 has not been merged, and no deployment has occurred.

The prior four-viewport evidence is in [browser-checks.json](evidence/D010/browser-checks.json).
A current local-preview rerun at 485 CSS pixels verified the public-only
browser-memory mode, submit/review/analyse/export/reset journey and Enter/Escape
Product-menu operation. It recorded one missing `/favicon.ico` (404), with no
other browser error observed. The independent read-only source review found no
significant issue. Full assistive-technology/contrast acceptance and operational
model/data gates remain open.

All five PR #4 check contexts passed on `2e93aa5` and again on `e64cb17`: Node
22, production dependency audit, synthetic PostgreSQL workflow, Vercel and
Vercel Preview Comments. This evidence update is a documentation-only change
and will trigger another CI run. Formal independent GitHub review and full
assistive-technology/contrast acceptance are also outstanding. Drive connector
unavailable; canonical master/knowledge/status/Obsidian sync not performed.
[D010_DELIVERY_EVIDENCE.md](D010_DELIVERY_EVIDENCE.md) is the local resume
checkpoint, not a replacement governing master.

Lighthouse now reports accessibility 100 for homepage desktop/mobile and mobile
console after fixing the brand name and heading hierarchy. Full screen-reader
testing remains open. Missing `/favicon.ico` still causes a 404, and one cold
homepage audit reported CLS 0.519 from client-rendered content moving the
footer; a warm rerun did not reproduce it. This is recorded as unresolved
initial-load stability, not a pass.
