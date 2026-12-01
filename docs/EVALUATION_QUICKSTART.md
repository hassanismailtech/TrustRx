# TrustRx local evaluation

Date: 1 December 2026. Status: synthetic evaluation candidate, not production.

## One repository, one connected journey

Lovable is a read-only interaction reference. Development lives in this repository:

| Directory | Responsibility |
|---|---|
| `apps/web` | Company/informational website, intelligence source catalogue, docs, community and evaluation entry |
| `apps/console` | Overview, structured submission, review queue/detail/timeline and explicit map/export availability states |
| `apps/evaluation` | Loopback-only HTTP composition, synthetic sessions and isolated PostgreSQL bootstrap |
| `apps/shared` | Static route allowlist and browser security headers |
| `src-ts` | Typed domain/services/contracts and PostgreSQL adapters under requirement-led assessment |
| `db/migrations` | Ordered transactional schema migrations |
| `tests/integration` | Real-database and HTTP workflow acceptance |

The company website links into console, docs, downloads and community. The
console links back to the company website and docs. Shared visual tokens and
semantic status vocabulary connect the surfaces. No Lovable service is required.

## Prerequisites

- Node.js 22.13 or later; npm.
- PostgreSQL binaries, including `initdb` and `pg_ctl`. This creates a new cluster;
  it never reads `DATABASE_URL` or connects to an existing database.
- Root development dependencies and the separately locked evaluation driver:

```bash
npm ci --ignore-scripts
npm ci --prefix apps/evaluation --ignore-scripts
```

On Windows, the default PostgreSQL binary directory is
`C:\Program Files\PostgreSQL\18\bin`. Set `TRUSTRX_PG_BIN` to the actual
directory when installed elsewhere. On other systems this variable is required.
PostgreSQL must permit creating and running a cluster as the current non-root
development user. No privileged/system service is modified.

## Run the website only

```bash
npm start
```

Open `http://127.0.0.1:3000`. This mode exposes public content only; the console
explains how to start the connected evaluation. It does not enable signal ingress.
`PORT` selects another local port. Binding is loopback-only, not a deployment recipe.

## Run the connected evaluation

```bash
npm run dev:evaluation
```

The launcher compiles the typed core, creates a new temporary PostgreSQL cluster,
applies every migration, seeds two fictional organisations/facilities and issues
a non-superuser runtime role with row-level security. Both database and HTTP
listen only on `127.0.0.1`, using available local ports. Database credentials and
the commitment secret are randomly generated; no cloud secrets are required.

Open the printed launch URL. Its fragment contains a temporary evaluation key.
The website saves this local capability in session storage and removes the
fragment before navigation. Do not share the launch URL. Choose a synthetic
reporter, reviewer or programme administrator in the console. Role selection is
specific to this isolated evaluation, not production authentication.

Walkthrough:

1. Company home -> Explore console -> select Programme administrator.
2. Submit signal -> choose a demonstration syndrome/count/priority -> submit.
3. Inspect the durable receipt -> open the review queue -> select the signal.
4. Start review with a rationale -> inspect the appended timeline -> record a
   synthetic verified/rejected disposition.
5. The signal leaves the active queue as appropriate. Receipt, review and external
   action remain separate; anchoring/handoff are explicitly unconnected.
6. Follow Documentation or Company website from the console to return to the
   informational surface without changing application origin.

Use Ctrl+C to stop the HTTP server and owned database. Cluster files remain in
the OS temporary directory for development inspection; no deletion/retention
assurance is claimed. A fresh launch uses a fresh synthetic database. This is
not the operational restore/upgrade workflow or an approved data storage location.
If a process is forcibly killed, its database may need stopping with `pg_ctl`
against that exact owned temporary cluster; never stop an unrelated service.

## Verify

```bash
npm test
npm run typecheck
npm run test:integration
git diff --check
```

The integration command explicitly creates/stops its own synthetic cluster and
tests real constraints, least-privilege/RLS, concurrent idempotent submissions,
rollback, pagination, review decisions, audit history, HTTP authentication and
origin boundaries. It requires the evaluation dependencies and PostgreSQL binaries.

## Current limitations

- Synthetic web intake only. SMS/USSD protocol foundations are not live channels.
- No external HCS, HealthMap API, FHIR/official-system exchange or worker dispatch.
- Map and exports show honest unavailable states; they are not implemented adapters.
- Overview counts are from a bounded current review-queue page, not incidence,
  historical analytics, total programme throughput or validated severity scores.
- Public intelligence is a source catalogue/editorial plan, not a live disease feed.
- In-memory development sessions expire; they are not a production identity provider.
- Secrets/session keys are scoped to one evaluation process. Cross-process restart
  and stable operational key management remain production work.
- No production TLS, multi-instance session store, support SLA, cloud configuration,
  clinical outcome, partner approval or public deployment is established by this mode.
- Browser/task/accessibility checks must be reported separately from API/database tests.

## Schema/API changes in this increment

Migration `0011` permits the explicit `under_review` reviewer-decision target and
adds a composite queue index. Do not edit already applied migrations. A rollback
to a schema without that target requires reconciling any such decisions first;
for this disposable evaluation, stop it and launch a new cluster instead.

Queue `nextCursor` is now an opaque composite cursor. Clients pass it unchanged
as `before`; old timestamp-only cursors are rejected with a safe validation error.
Concurrent first use of a tenant/idempotency key is serialised transactionally.
Stale review state returns HTTP 409; reload rather than overwrite another decision.
