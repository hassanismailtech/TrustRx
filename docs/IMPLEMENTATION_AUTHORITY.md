# TrustRx shared implementation authority

Date: 1 December 2026. Owner: Hassan. Decision: [D007](decisions/D007/note.md).

The controlled master programme revision 0.3 governs product direction. The
[delivery contract](PRODUCT_PLAN.md) is its public-safe projection. This index
defines where implementation decisions belong; it does not replace either plan.
Applicable law, approved institutional workflows and signed agreements constrain
execution. No such approval is inferred from a planning document.

| Concern | Owning record | Implementation and evidence |
|---|---|---|
| Product scope and release outcomes | PRODUCT_PLAN.md; controlled master | TECHNICAL_PRD.md requirement IDs; PROGRESS.json/PROGRESS.md |
| Requirement acceptance, roles and failures | TECHNICAL_PRD.md | Narrow scenario, permissions, normal/failure checks and code links |
| Visual system, components and states | DESIGN.md | Shared tokens; rendered public-page/app-screen review; responsive/accessibility evidence |
| Routes, destinations and return paths | SITEMAP.md | Route/navigation checks; README and affected links |
| Product journey convergence/divergence | TECHNICAL_PRD.md lifecycle/API contracts; DESIGN.md screen contracts | Reporter receipt and reviewer work converge on one authorised durable record; public intelligence and private signals stay separate |
| Architecture and data boundaries | ARCHITECTURE.md plus TARGET_SYSTEM.md workstream proposal | Existing API/data/runtime contracts; material changes require a paired decision before code |
| Repository structure and component disposition | IMPLEMENTATION_PLAN.md | Current apps/web, apps/console, apps/evaluation, apps/shared, src-ts and db; proposed packages are not an approved bulk move |
| Security, privacy and publication | PUBLICATION_POLICY.md; ASSURANCE.md; existing security contracts | Synthetic-only fixtures, least privilege, safe output and applicable verification |
| Tools/providers and operating scope | TOOLS_AND_PLUGINS.md | Exact purpose/environment/data/cost/access/rollback recorded before activation |
| Material choices and uncertainty | Root note.md and assumptions.md indexes | docs/decisions/<id>/note.md and assumptions.md; evidence, alternatives and revisit trigger |
| Delivery truth and review readiness | DELIVERY_STATUS.md; PR_PREPARATION.md | Exact check results, commits/PRs only when verified, blockers and next action |

Paths in the table are relative to docs unless explicitly stated otherwise.
Older BUILD_SEQUENCE, ENGINEERING_RESET and ADR proposals are history or bounded
workstreams. They do not override the master or remove existing safety constraints.
If records conflict, record the conflict and resolve it with the owner; do not
silently choose the newest timestamp or treat an implementation as its own approval.

## Change propagation

1. Select one role/outcome, requirement IDs, data class, owner, dependencies,
   acceptance/failure scenarios and stop condition.
2. Read the owning records and actual implementation. Record a material choice
   in a new decision pair; preserve prior records and explain supersession.
3. Change the narrow implementation. Update design for interaction changes,
   sitemap for routes, contracts for API/data changes, migrations/runbooks for
   persistence/runtime changes, and implementation plan for structure changes.
4. Update root README for changed entry points, commands, setup or capabilities;
   update docs/README for documentation navigation/authority changes. Separate
   proposed, written, verified and released states. Keep controlled detail out.
5. Run npm test, npm run typecheck and git diff --check. Runtime/database changes
   also require npm run test:integration; UI changes require rendered task and
   accessibility evidence. Blocked/skipped checks remain open.
6. Inspect a positive staged file/hunk allowlist, commit the coherent verified
   unit, then prepare the PR with acceptance evidence and rollback. Independent
   review and required CI precede merge; deployment has separate authority.
7. Update DELIVERY_STATUS and requirement evidence without awarding completion
   for documents alone. Sync identified controlled hubs only through permitted,
   verified writes; explicitly record when continuity sync has not happened.

Do not stage mixed planning/commercial files or use a different remote interface
to bypass denied local Git writes. Preserve unrelated work and leave an exact
resume point when host restrictions prevent a required step.
