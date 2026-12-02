# TrustRx Product Documentation

The [source-of-truth delivery contract](PRODUCT_PLAN.md) governs implementation
of the controlled master programme. Read [delivery status](DELIVERY_STATUS.md),
[sitemap](SITEMAP.md), [tools/providers](TOOLS_AND_PLUGINS.md) and
[assurance](ASSURANCE.md). The [decision](../note.md) and
[assumption](../assumptions.md) indexes track material choices.

Start with the [platform blueprint](PLATFORM_BLUEPRINT.md): the proposed direction
for the website, installable platform, Lovable-derived console, reporting channels,
public intelligence, docs and community. Supporting specifications are the
[technical PRD](TECHNICAL_PRD.md), [design specification](DESIGN.md),
[implementation plan](IMPLEMENTATION_PLAN.md) and [AI operating model](AI_OPERATING_MODEL.md).
These are planning baselines, not completed or released capabilities. Research,
applications and pitch materials inform decisions; accepted contracts and workflow
approvals remain authoritative for operational changes.

## Authority order

The controlled master programme revision 0.3 governs product direction;
`PRODUCT_PLAN.md` is its public-safe delivery contract. The
[shared implementation authority](IMPLEMENTATION_AUTHORITY.md) maps requirements,
design, flows, sitemap, architecture, repository structure and change propagation.
Applicable law, signed agreements and approved public-health workflows constrain
execution; no operational approval is inferred from these plans.

Existing PRODUCT_CONTRACT, ARCHITECTURE, API/data/runtime contracts and security
controls remain constraints until explicitly reconciled through a recorded
decision. Historical plans and proposed ADRs do not silently override the master.

## Engineering reset — 1 December 2026

The backend workstream in [ENGINEERING_RESET.md](ENGINEERING_RESET.md) defines
delivery gates and issue specifications. [TARGET_SYSTEM.md](TARGET_SYSTEM.md)
describes the integrated target and acceptance scenarios. [ADR 0003](adr/0003-integrate-the-private-workflow-before-expansion.md)
records the proposed incremental integration approach. These are reviewable
plans, not evidence of deployment or approved operational workflow changes.
The broader platform blueprint supersedes treating backend integration as the
whole product plan. Component reuse must pass requirement-led comparison.

The older [BUILD_SEQUENCE.md](BUILD_SEQUENCE.md), G0-G7 backend workstream and
experience documents remain context. The master R0-R4 programme and current
I-01 through I-06 delivery contract determine coordinated product delivery.
Existing controls remain in force; record conflicts rather than silently
replacing them.

## Baseline status

The [ecosystem decisions](ECOSYSTEM_DECISIONS.md) add a proposed
configure/extend/compose comparison before custom scope expands. Contributor
and private security-reporting entry points are [CONTRIBUTING.md](../CONTRIBUTING.md)
and [SECURITY.md](../SECURITY.md).

Version 0.1 is the implementation baseline. It must be reviewed with the founding, clinical-surveillance and privacy owners before any real data is processed. All development until then uses synthetic data only.

## Public entry implementation (D009)

Read the [AI surveillance contract](AI_SURVEILLANCE_CONTRACT.md),
[design references](DESIGN_REFERENCES.md) and
[delivery evidence](D009_DELIVERY_EVIDENCE.md). The public static build connects
the product family; it does not enable model inference or private evaluation APIs.

D010 adds the public surveillance/playground iteration; see [delivery evidence](D010_DELIVERY_EVIDENCE.md) and [Natural Earth notice](notices/NATURAL_EARTH.md).
