# TrustRx sitemap and navigation contract
Date: 1 December 2026. All development is in this repository; Lovable is reference.
These are local routes, not evidence of production deployment.

| Route | Job / state | Links onward |
|---|---|---|
| / | Company/product introduction | Platform, console, docs, intelligence, community |
| /platform | Product/workflow boundaries | Console, requirements, architecture |
| /intelligence | Source catalogue/editorial approach; no live feed | Primary sources and docs |
| /developers | Repository and integration entry | GitHub, docs, setup |
| /community | Contribution/practitioner/research entry | Contribution guide, contact, plan |
| /download | Local evaluation/source; no supported-release claim | Quickstart and remote-source archive with branch caveat |
| /docs | Curated public-safe Markdown reader | Website, console, section navigation |
| /docs/source?file=... | Allowlisted text only; unknown/private file denied | Documentation reader |
| /about | Mission and readiness | Product plan |
| /contact | General enquiry and supplied socials | Mail/LinkedIn/X/Instagram; YouTube unresolved |
| /privacy, /terms | Evaluation/data-use explanation | Company/footer; not production certification |
| /console/ | Workspace shell; API requires session | Company website, docs and community |
| /console/#overview | Role-specific overview; bounded queue counts | Submit or queue |
| /console/#report | Structured synthetic submission/receipt | Overview or queue |
| /console/#queue | Authorised review queue/composite cursor | Signal detail |
| /console/#signal/{id} | Observation, decision and audit | Queue |
| /console/#map | No connected geographic layer | Public-source context |
| /console/#export | No enabled export adapter | Requirements |

Hash routes are current browser-shell destinations, not separate applications.
API paths are not public navigation pages. The public-only website explains how
to start the connected evaluation; it must not imply an active private API.

For route changes update this file, navigation/route tests and README together.
Check current-route indicators, no orphan pages, keyboard/focus, narrow-screen
reflow, safe unknown routes and a consistent route back to website/docs.
Deployment redirects/canonical domains need a separate verified hosting decision.

## Added public entry routes — D009

- /lite: low-connectivity reporting product and channel boundary.
- /ai: LLM-powered surveillance vision and task/evaluation contract.
- /company: mission, context and collaboration entry.
- /releases: local evaluation, actual documentation download and repository release links.
- /dashboard redirects to /console in the proposed Vercel configuration.
- /docs/content/<allowlisted-file>.md is the shared local/static documentation URL.

Vercel now builds the public-only apps into build/web. Its runtime capability
JSON says consoleAvailable:false; it does not publish the evaluation API. The
root company entry leads to all product surfaces and the console returns to it.

## D010 routes/modes — 2 December 2026

/newsletter: planned briefing scope and explicit mailto subscription request. /intelligence: synthetic filterable zone matrix/trend, disease catalogue and official sources. /ai: aggregation, detection, forecasting/preparedness and LLM boundaries.
/console/#overview and #map: browser-memory analytics when runtime explicitly reports public_website; #report adds fixed synthetic observations; #queue starts demo review; #export downloads synthetic JSON. Connected local evaluation retains its authenticated API and existing map/export limitations. Runtime fetch/authentication failure never selects a demo fallback.

D010 map context: /intelligence and public /console/#map also provide a local Natural Earth country selector. No live case or risk layer is attached.
