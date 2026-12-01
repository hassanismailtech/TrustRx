# D006 — Isolated synthetic database evaluation

Date: 1 December 2026. Accountable owner: Hassan.

## Decision
Create only a new local PostgreSQL cluster; use random credentials and non-owner runtime role. No existing DATABASE_URL, cloud data or live integrations.

## Authority and evidence
Authorised reversible local development; not production architecture approval.

`npm run test:integration` passed locally against a fresh loopback-only PostgreSQL cluster: migrations, non-owner runtime, tenant isolation, concurrency, rollback, review history and pool recreation. This is synthetic local evidence, not release or production approval.

## Alternative and tradeoff
Connect an existing database, weaken permissions or present mocks as durability evidence. Reversibility: preserve source/history, change through a new decision and relevant tests; do not silently overwrite prior choices.

## Review trigger
CI must repeat the acceptance suite; any change to cluster isolation, credentials, migrations or runtime permissions requires rerunning it.

Read [assumptions.md](assumptions.md). Implementation and verification states remain distinct.
