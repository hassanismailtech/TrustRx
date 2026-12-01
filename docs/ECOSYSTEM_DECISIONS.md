# Ecosystem-informed product decisions

Date: 2026-12-01. Status: proposed; no integration, pilot or release approval.
Scope: public-safe conclusions from primary documentation and selected source
files. Detailed comparative strategy and evidence remain controlled.

## Correct the baseline assumptions

- [SORMAS features](https://www.sormas.org/sormas/features) document offline
  Android capture/synchronisation, configurable roles and APIs.
- [DHIS2 Android](https://dhis2.org/android/),
  [SMS configuration](https://docs.dhis2.org/en/use/user-guides/dhis-core-version-243/maintaining-the-system/configure-sms.html)
  and [Android-specific features](https://docs.dhis2.org/en/use/android-app/android-specific-features.html)
  document existing offline and configured SMS capabilities. Availability on a
  particular institutional deployment still needs verification.
- [OpenMRS O3](https://o3-docs.openmrs.org/en-US/docs/introduction/) demonstrates
  documented component/configuration boundaries;
  [OpenHIM](https://openhim.org/docs/introduction/about/) documents mediation and
  transaction reconciliation; [OpenLMIS](https://openlmis.org/product/features/)
  documents distinct authorisation, approval and fulfillment workflows.

These sources were checked on 1 December 2026. They are documentation/code
observations, not hands-on integration tests, a security assessment or evidence
that TrustRx already has the same capabilities.

## Proposed decisions

1. Compare configuring/extending an approved incumbent with composing existing
   collection/messaging tools and building a thin TrustRx core. Use equivalent
   minimum data, permissions, durable acceptance, reviewer burden and failure
   scenarios. Do not claim an incumbent lacks a feature from a homepage alone.
2. Preserve the bounded reporting/review/handoff workflow. Do not import patient
   charts, billing, contact tracing, logistics, a generic form builder or a new
   analytics database merely because a reference system has them.
3. Keep the modular TypeScript core and private PostgreSQL/outbox architecture.
   Add integrations only when a validated workflow and operational owner need
   them. A public SDK does not license a proprietary server or data feed.
4. Use shared accessible components, explicit loading/error/permission states,
   source/freshness labels and truthful lifecycle status. A design system is
   more than colours or an inherited component library.
5. Maintain versioned setup, API/configuration, migration, support and release
   evidence, with a clear [contributor path](../CONTRIBUTING.md) and honest
   [private security reporting process](../SECURITY.md).

The next engineering milestone remains the persistent synthetic end-to-end
journey in [ENGINEERING_RESET.md](ENGINEERING_RESET.md). Partner discovery and
the alternatives comparison run alongside it before broader custom expansion.
