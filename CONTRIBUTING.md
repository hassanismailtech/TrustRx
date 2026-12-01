# Contributing to TrustRx

TrustRx is a pre-pilot public-health infrastructure project. All repository
examples, fixtures, demonstrations and issue reproductions must use synthetic
data. Read [AGENTS.md](AGENTS.md), the [product contract](docs/PRODUCT_CONTRACT.md),
[engineering standard](docs/ENGINEERING_STANDARD.md) and
[publication policy](docs/PUBLICATION_POLICY.md) before contributing.

## Start with a bounded outcome

For a bug, describe expected and actual behaviour, affected revision, a minimal
synthetic reproduction and the user/workflow impact. For a substantial feature
or architecture change, first explain the problem, alternatives, data boundary
and acceptance criteria in an issue or reviewable proposal. Search existing
issues before creating another. Documentation, translation, accessibility and
workflow critique are useful contributions alongside code.

Never upload patient information, real facility records, reporter contacts,
credentials, provider payloads or production logs. Do not put sensitive security
findings in a public issue; follow [SECURITY.md](SECURITY.md).

## Implement and verify

Keep changes narrow and reversible. Preserve unrelated work. Use the existing
TypeScript/domain/port boundaries; avoid extending the legacy in-memory runtime
as a deployment shortcut. Test expected, invalid, permission and relevant failure
paths. Database and recovery claims require real integration evidence, not only
mocked query responses or source-string assertions.

Use the lockfile for dependency installation and run:

```bash
npm ci
npm test
npm run typecheck
git diff --check
```

The CI workflow currently selects Node 22. Report the actual tool/runtime
versions and exact failures; do not weaken checks or claim verification when
dependency installation or a required environment is unavailable. Setup commands
do not authorise database provisioning, migrations or external provider access.

Update contracts, documentation, ADRs, migration notes and runbooks when their
behaviour changes. New dependencies and borrowed code/assets need explicit
source, version, licence and attribution review. The existing project licence is
[MIT](LICENSE); it does not automatically cover third-party components or data.

## Submit a reviewable change

Use the [PR template](.github/pull_request_template.md). State the user role,
operational outcome, evidence, data classification, failure mode, acceptance
results and known limits. A small coherent verified change should have a
meaningful reversible commit. Never stage controlled plans or sensitive findings.

Maintainer review does not replace institutional, surveillance, privacy or release
approval. Do not deploy, change cloud settings, alter production data, contact
external stakeholders or activate a clinical workflow through a contribution.
Passing tests is not a pilot approval.
