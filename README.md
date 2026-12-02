# TrustRx

TrustRx is building LLM-powered outbreak surveillance for low-connectivity clinics,
with offline-first epidemic-intelligence infrastructure for
authorised public-health workflows. It helps registered reporters submit
minimum-necessary syndromic signals, preserves a private audit trail, and gives
authorised reviewers evidence for an approved official-system handoff.

TrustRx strengthens the final-mile route to IDSR, SORMAS and DHIS2. It does not
replace those systems, diagnose patients, confirm outbreaks, trigger public
action autonomously, or operate as a patient record.

## Current status

This repository is an active pre-pilot rebuild. It contains a static public
launch surface and synthetic-data-only implementation foundations. It is not a
live health-data service. Do not submit health information through any deployed
TrustRx site or endpoint.

## System direction

```text
Authorised reporter → structured SMS/USSD → private TrustRx core
  → integrity commitment → authorised reviewer → approved handoff
```

The public integrity layer receives only a non-sensitive commitment and protocol
metadata. Raw signals, patient data, facility identity and reporter identity do
not belong on a public ledger.

## Repository guide

Start with the [governing delivery contract](docs/PRODUCT_PLAN.md),
[shared implementation authority](docs/IMPLEMENTATION_AUTHORITY.md),
[current delivery status](docs/DELIVERY_STATUS.md), [sitemap](docs/SITEMAP.md),
[tool/provider register](docs/TOOLS_AND_PLUGINS.md) and
[security/accessibility evidence contract](docs/ASSURANCE.md).
The [percentage tracker](docs/PROGRESS.md) defines its denominators;
[PR preparation](docs/PR_PREPARATION.md) separates proposed commit groups from
actual staging, commits and review readiness.
The controlled master programme is the source-of-truth plan. Material choices
have paired decision notes/assumptions indexed in [note.md](note.md) and
[assumptions.md](assumptions.md).

Current applications live in `apps/web` (company website), `apps/console`
(operational interface), `apps/evaluation` (isolated synthetic runtime) and
`apps/shared` (route/security support). Lovable is read-only reference material.
Run `npm start` for the public-only local site; see the
[evaluation quickstart](docs/EVALUATION_QUICKSTART.md) for the connected candidate
and its actual prerequisites/limitations. Local code is not a production deployment.

The [platform blueprint](docs/PLATFORM_BLUEPRINT.md) defines the proposed product
family: public website, installable platform, Lovable-derived console, reporting
channels, public intelligence, documentation and community. Read the
[technical PRD](docs/TECHNICAL_PRD.md), [design](docs/DESIGN.md),
[implementation plan](docs/IMPLEMENTATION_PLAN.md) and
[AI operating model](docs/AI_OPERATING_MODEL.md) for the coordinated programme.
The [engineering reset](docs/ENGINEERING_RESET.md) and
[target system](docs/TARGET_SYSTEM.md) describe the backend workstream.
Existing code reuse is subject to requirement-led comparison. Partner ownership
and workflow validation remain open; public product work, synthetic engineering
and discovery preparation proceed in parallel.

- `public/` — public, static launch experience; no reporting form or health-data intake.
- `src-ts/` — typed replacement-core contracts, domain rules and adapters.
- `db/migrations/` — PostgreSQL private-store baseline; not yet applied to any database.
- `docs/` — public-safe product, architecture and engineering documentation.
- `test/` — synthetic behavioral and migration-contract tests.

Read [AGENTS.md](AGENTS.md) before making changes. The public-document boundary
is defined in [docs/PUBLICATION_POLICY.md](docs/PUBLICATION_POLICY.md).

## Local verification

```bash
npm install
npm test
```

The local environment must provide the pinned TypeScript compiler. CI runs the
same build and test path from the lockfile.

## Safety boundary

No real-data pilot, provider integration, database deployment, SORMAS/DHIS2
handoff or mainnet integrity anchoring is approved by this repository. Those
require partner workflow validation, privacy review, operational controls and
explicit owner approval.

## License

MIT. See [LICENSE](LICENSE).

Read [CONTRIBUTING.md](CONTRIBUTING.md) for the synthetic-only contribution and
verification path, and [SECURITY.md](SECURITY.md) before reporting a security
concern. [Ecosystem decisions](docs/ECOSYSTEM_DECISIONS.md) record the proposed
build-versus-configure comparison and professionalisation priorities.

## Public website build

Run `npm run build:web`, then `npm run preview:web` to inspect the exact static
output at http://127.0.0.1:4173. Vercel uses `build/web` as the public entry before
console, Lite, AI, intelligence, company, community, docs and releases. A public
console has no connected private runtime. Deployment remains a separate step.

The [AI surveillance contract](docs/AI_SURVEILLANCE_CONTRACT.md) preserves the
originating vision; [design references](docs/DESIGN_REFERENCES.md) distinguish
inspected references from pending competitor captures. See the
[D009 evidence](docs/D009_DELIVERY_EVIDENCE.md) for verification and open gates.

## Surveillance playground

The public /console/ now supports an isolated, browser-memory synthetic playground: add an example, start demo review, filter condition/zone trends and export labelled JSON. Refresh/reset discards changes. It is distinct from the connected PostgreSQL evaluation. /intelligence restores disease/source coverage; /ai includes the predictive analytics roadmap; /newsletter opens a subscription-request draft. No live feed, geographic heatmap, trained forecast or newsletter provider is enabled. LinkedIn: https://www.linkedin.com/showcase/trust-rx
