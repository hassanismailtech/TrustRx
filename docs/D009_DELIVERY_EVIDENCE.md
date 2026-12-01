# D009 delivery evidence — 2 December 2026

## Implemented locally
- Vercel configuration builds apps/web into build/web; 15 public pages, 13 allowlisted documents, synthetic console shell.
- Company entry connects console, platform, Lite, AI, intelligence, developers, company, community, docs and downloads/releases.
- Colourful reference-led homepage with SMS/USSD/Web and capture/receipt/AI/review explanation controls.
- Original LLM-powered outbreak-surveillance mission restored; no live inference or provider enabled.
- Read-only local preview: npm run build:web then npm run preview:web (127.0.0.1:4173).
- README, sitemap, design, architecture, paired D009 decision records and public AI contract updated.

## Verification
- npm test: 89 passed, 0 failed, 0 skipped.
- npm run typecheck, npm run build:web and git diff --check: passed.
- npm run test:integration (isolated rerun): 12 passed, 0 failed/skipped,
  including D008 application recreation/replay and sub-millisecond cursor cases.
  The first concurrent run timed out during PostgreSQL startup.
- Generated server: all declared pages/docs resolve; private API and controlled documents return 404; POST returns 405.
- Browser at 1440, 768 and 390 CSS pixels: no horizontal overflow; USSD and
  AI-context controls update; Product menu opens by keyboard; first-tab skip-link
  focus is visible; reduced-motion disables animation. All seven sampled public
  routes loaded without page errors. Sampled key text/control contrast was at
  least 5.49:1; this is not a full contrast audit. The `/ai` document title
  preserves the AI acronym capitalization.
- Rendered inspections performed at desktop/tablet/phone. Full screen-reader,
  contrast and taste acceptance remains open. No WCAG certification claim.
- Independent read-only review found no significant issue; formal PR review
  remains required.
- Wider 14-system comparison exists; fresh rendered captures of all 14 are not complete.

## Delivery and scope
PR #2 was merged to live main at 37031aa. The public-safe candidate is committed
as 433e914 on feat/public-entry-d009 and pushed from fetched origin/main. Draft
PR #3 is open; Node 22 tests, production dependency audit, PostgreSQL checks and
Vercel preview passed on code commit 433e914. A documentation-only status follow-up
will trigger fresh checks. No production deployment has occurred. The D008
lifecycle/integration changes are included and verified above. Controlled
GTM/regulatory/startup documents and the unrelated .gitignore edit remain
uncommitted and outside the public allowlist. No production service or provider
was activated.

## Percentage
77/77 PRD requirements indexed (100% coverage); 43/77 partially started (55.8%).
0/77 formally closed; 0/5 master release gates closed (0% accepted master completion).
This increment adds evidence to existing website/docs scope, without claiming acceptance closure.

## Next increment
Complete full keyboard/accessibility acceptance and formal PR review after the
remote checks. Obtain fresh competitor renders and tighten console visual/navigation
flow against the actual Lovable reference. Implement bounded AI evaluation and
Lite/provider contracts separately from public-site explanations.
Production promotion, partner ownership, validated reporting workflow and real-data operation remain open gates.

## Tools used for this increment
PowerShell/Node.js, npm/TypeScript/node:test, Git (read/staging attempt), Chrome CDP browser inspection,
official-source web retrieval, Vercel connector (project read only), Google Drive connector (controlled-note sync).
No GCP, messaging provider, inference service, paid resource or external outreach was activated.
