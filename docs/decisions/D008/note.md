# D008 - Synthetic runtime lifecycle and precise queue boundaries

Date: 1 December 2026. Owner: Hassan. Scope: evaluation only and queue adapter.

## Outcome and decision

Reporter retries retain their original receipt when the HTTP application is
recreated against the same owned evaluation database. The cluster owner supplies
one randomly generated in-memory ingress secret to every application instance;
missing secret configuration fails before binding HTTP. Fresh launcher processes
still create fresh clusters. No production key storage or restore claim is added.

The launcher owns HTTP/database startup rollback and shutdown. It must attempt
database shutdown even if HTTP startup/shutdown fails. Repeated shutdown shares
one promise and removes its signal handlers.

Reviewer queue cursors preserve PostgreSQL microseconds as UTC text, while the
displayed timestamp can remain millisecond precision. Clients pass cursors
unchanged. Retain validation of existing three-digit fractional cursors.

## Evidence and alternatives

Independent bounded review identified lifecycle/precision gaps in the current
draft. Existing tests cover pool recreation and equal timestamps, but not API
recreation, startup rollback or distinct sub-millisecond ordering. Add meaningful
regressions before promotion. Alternative: leave per-instance secrets and JS Date
cursor conversion (rejected: fails retry/pagination acceptance). Alternative:
production secret service (deferred: unnecessary for disposable evaluation).

Role/outcome: reporter receipt recovery, reviewer complete pagination, evaluator
owned-resource cleanup. Data: synthetic records only. Dependencies: core build,
owned PostgreSQL cluster and permitted loopback transport. Acceptance: normal
and cleanup failure unit tests plus real-DB replay/precision scenarios. Stop
promotion if any relevant scenario fails or cannot execute. Existing security,
tenant and external-action boundaries stay in force. No provider is activated.

Authority: requested implementation and independent review under the delivery
rules. Reversible through a reviewed code/contract change, without editing applied
migrations. Revisit for persistent cluster attachment or multi-process operation.

See [assumptions.md](assumptions.md).

## Regression evidence — 2 December 2026

`npm test`: 89 passed, 0 failed/skipped, including seven lifecycle regressions in
`test/evaluation-lifecycle.test.js`. `npm run test:integration`: 12 passed,
including HTTP application recreation, authentication reset, receipt replay,
changed-payload conflict, unchanged atomic record counts, and distinct
.123900/.123800 cursor pagination. API recreation is in-process and does not
establish operating-system process restart, database restart or restore
acceptance. `npm run typecheck` and `git diff --check` passed.

The local candidate is uncommitted on a branch based on live `main`. Independent
review is pending; no merge or deployment is claimed.
