# TrustRx progress tracker

Date: 1 December 2026. Source of truth: master programme revision 0.3.

## Percentages and definitions

| Measure | Count | Percentage | Interpretation |
|---|---:|---:|---|
| Current PRD requirements indexed | 77/77 | 100% | Register coverage only; not an exhaustive-specification or delivery claim |
| Requirements with partial implementation/foundations | 43/77 | 55.8% | Work started; no completion credit |
| Requirements formally closed against full acceptance | 0/77 | 0% | Conservative closure status; individual tests do pass |
| Master release gates closed | 0/5 | 0% | R0–R4 have not been accepted as complete |

This counts the software PRD, not the entire commercial/research/GTM scope. No weighted or invented overall venture completion score. The five-gate metric is the master delivery percentage. Update the denominator explicitly when scope changes.

## Requirement ledger

| ID | State | Evidence | Full acceptance closed |
|---|---|---|---|
| WEB-01 | implementation started | apps/web/public/site.js | No |
| WEB-02 | implementation started | apps/web/public/site.js | No |
| WEB-03 | implementation started | apps/web/public/site.js | No |
| WEB-04 | implementation started | apps/web/public/site.js | No |
| WEB-05 | implementation started | apps/web/public/site.js | No |
| WEB-06 | implementation started | apps/web/public/site.js | No |
| DOC-01 | implementation started | docs/EVALUATION_QUICKSTART.md | No |
| DOC-02 | implementation started | docs/EVALUATION_QUICKSTART.md | No |
| DOC-03 | implementation started | docs/EVALUATION_QUICKSTART.md | No |
| DOC-04 | implementation started | docs/EVALUATION_QUICKSTART.md | No |
| DOC-05 | specified only | docs/TECHNICAL_PRD.md | No |
| IAM-01 | implementation started | apps/evaluation/server.cjs | No |
| IAM-02 | implementation started | apps/evaluation/server.cjs | No |
| IAM-03 | implementation started | src-ts/services/authorised-reporter-transport-resolver.ts | No |
| IAM-04 | specified only | docs/TECHNICAL_PRD.md | No |
| SIG-01 | implementation started | src-ts/services/synthetic-web-ingress-factory.ts | No |
| SIG-02 | implementation started | src-ts/services/synthetic-web-ingress-factory.ts | No |
| SIG-03 | implementation started | src-ts/adapters/postgres-signal-repository.ts | No |
| SIG-04 | implementation started | src-ts/adapters/postgres-signal-repository.ts | No |
| SIG-05 | implementation started | src-ts/services/synthetic-web-ingress-factory.ts | No |
| SIG-06 | specified only | docs/TECHNICAL_PRD.md | No |
| SIG-07 | implementation started | src-ts/services/outbound-receipt-service.ts | No |
| SMS-01 | implementation started | src-ts/services/provider-inbound-signal-intake.ts | No |
| SMS-02 | implementation started | src-ts/services/outbound-receipt-service.ts | No |
| SMS-03 | specified only | docs/TECHNICAL_PRD.md | No |
| SMS-04 | implementation started | src-ts/domain/reporting-protocol.ts | No |
| USD-01 | specified only | docs/TECHNICAL_PRD.md | No |
| USD-02 | specified only | docs/TECHNICAL_PRD.md | No |
| USD-03 | specified only | docs/TECHNICAL_PRD.md | No |
| CHN-01 | specified only | docs/TECHNICAL_PRD.md | No |
| UI-01 | implementation started | apps/console/console.js | No |
| UI-02 | implementation started | apps/console/console.js | No |
| UI-03 | implementation started | apps/console/console.js | No |
| UI-04 | implementation started | apps/console/console.js | No |
| REV-01 | implementation started | src-ts/adapters/postgres-signal-repository.ts | No |
| REV-02 | implementation started | src-ts/adapters/postgres-signal-repository.ts | No |
| REV-03 | implementation started | src-ts/adapters/postgres-signal-repository.ts | No |
| REV-04 | specified only | docs/TECHNICAL_PRD.md | No |
| REV-05 | specified only | docs/TECHNICAL_PRD.md | No |
| MAP-01 | specified only | docs/TECHNICAL_PRD.md | No |
| MAP-02 | specified only | docs/TECHNICAL_PRD.md | No |
| MAP-03 | specified only | docs/TECHNICAL_PRD.md | No |
| MAP-04 | specified only | docs/TECHNICAL_PRD.md | No |
| INT-01 | implementation started | src-ts/services/outbox-handlers.ts | No |
| INT-02 | implementation started | src-ts/services/outbox-handlers.ts | No |
| INT-03 | implementation started | src-ts/services/outbox-handlers.ts | No |
| EXP-01 | specified only | docs/TECHNICAL_PRD.md | No |
| EXP-02 | specified only | docs/TECHNICAL_PRD.md | No |
| EXP-03 | specified only | docs/TECHNICAL_PRD.md | No |
| EXP-04 | specified only | docs/TECHNICAL_PRD.md | No |
| HND-01 | implementation started | src-ts/services/outbox-handlers.ts | No |
| HND-02 | implementation started | src-ts/services/outbox-handlers.ts | No |
| SRC-01 | implementation started | apps/web/public/site.js | No |
| SRC-02 | specified only | docs/TECHNICAL_PRD.md | No |
| SRC-03 | specified only | docs/TECHNICAL_PRD.md | No |
| SRC-04 | implementation started | apps/web/public/site.js | No |
| EPI-01 | specified only | docs/TECHNICAL_PRD.md | No |
| EPI-02 | specified only | docs/TECHNICAL_PRD.md | No |
| EPI-03 | specified only | docs/TECHNICAL_PRD.md | No |
| EPI-04 | specified only | docs/TECHNICAL_PRD.md | No |
| EPI-05 | specified only | docs/TECHNICAL_PRD.md | No |
| EPI-06 | specified only | docs/TECHNICAL_PRD.md | No |
| RES-01 | specified only | docs/TECHNICAL_PRD.md | No |
| RES-02 | specified only | docs/TECHNICAL_PRD.md | No |
| OPS-01 | implementation started | apps/evaluation/database.cjs | No |
| OPS-02 | implementation started | src-ts/adapters/postgres-signal-repository.ts | No |
| OPS-03 | implementation started | src-ts/services/outbox-dispatcher.ts | No |
| OPS-04 | implementation started | src-ts/services/operational-telemetry-service.ts | No |
| OPS-05 | implementation started | src-ts/runtime/deployment-readiness.ts | No |
| OPS-06 | specified only | docs/TECHNICAL_PRD.md | No |
| OPS-07 | specified only | docs/TECHNICAL_PRD.md | No |
| OPS-08 | specified only | docs/TECHNICAL_PRD.md | No |
| OPS-09 | implementation started | package-lock.json | No |
| OPS-10 | implementation started | docs/IMPLEMENTATION_PLAN.md | No |
| AI-01 | specified only | docs/TECHNICAL_PRD.md | No |
| AI-02 | specified only | docs/TECHNICAL_PRD.md | No |
| AI-03 | specified only | docs/TECHNICAL_PRD.md | No |

80 unit/contract/HTTP tests previously passed; real DB and visual/accessibility/clean-install gates remain open. See DELIVERY_STATUS.md and PR_PREPARATION.md.

## D009 evidence update — 1 December 2026

89 unit/contract/HTTP tests and 12 real-PostgreSQL integration scenarios pass;
public static build and rendered reflow/control evidence added.
Denominators and accepted closure remain unchanged: 43/77 partially started,
0/77 formally closed, 0/5 master gates closed. See D009_DELIVERY_EVIDENCE.md.

## D010 checkpoint — 2 December 2026

92 tests pass; browser task/reflow/menu checks pass at 1440/768/390/320. Disease catalogue, contextual Africa basemap, synthetic analytical playground and newsletter request implemented. Current 43/77 partially started (55.8%), 0/77 formally closed and 0/5 master release gates accepted remain unchanged; these are acceptance counts, not a visual-progress score.
