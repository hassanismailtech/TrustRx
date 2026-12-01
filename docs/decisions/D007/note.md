# D007 - Shared implementation authority and change propagation

Date: 1 December 2026. Accountable owner: Hassan.

## Decision and operational outcome

Use the controlled master programme revision 0.3 as product authority and
`docs/PRODUCT_PLAN.md` as its public-safe contract. `docs/IMPLEMENTATION_AUTHORITY.md`
maps each design, flow, architecture, structure and evidence concern to its owning
document. It is an index and change protocol, not another product plan.

Role: implementer/reviewer. Data: public-safe specifications and synthetic evidence.
Acceptance: an implementer can resolve a conflicting instruction, find the owner
of a changed behaviour and identify the documents/checks affected by that change.
Failure: an older reset order, proposed architecture or passing unit suite silently
overrides product scope or promotes an unverified feature.

## Evidence, authority and alternatives

Hassan explicitly requested shared implementation authority and incremental commits.
The local master and PRODUCT_PLAN agree on revision 0.3, while docs/README still
listed an older authority order and competing G0-G7 sequence. GitHub's default
branch did not contain PRODUCT_PLAN when read on 1 December. Local written work
therefore cannot be described as remotely delivered.

Alternatives: duplicate the master in the public repository (rejected: controlled
content and divergence); leave authority implicit (rejected: observed conflict).
Retain existing architecture/contracts as constraints until explicitly reconciled;
the new index does not authorise silently removing security or operational controls.

## Delivery and stop condition

Dependencies: existing governing records, publication policy and required checks.
Prepare positive file allowlists for small commits; do not bypass denied Git
metadata writes or publish through another interface to evade that restriction.
Stop promotion on conflicting authority, private content or a relevant failed gate.
No provider, deployment or operational workflow is activated by this decision.

Reversible by a superseding decision and link updates. Revisit when Hassan changes
scope, a workflow is approved, contracts conflict, or repository boundaries change.

See [assumptions.md](assumptions.md).
