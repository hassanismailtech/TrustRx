# TrustRx assumptions

Date: 1 December 2026. These are not validated facts. Each material decision has its own assumptions.md.

| ID | Assumption | Verification |
|---|---|---|
| [D001](docs/decisions/D001/assumptions.md) | The master can be maintained with stable links while public/private material remains separated. | Readback/hash and cross-link checks after every material update. |
| [D002](docs/decisions/D002/assumptions.md) | Native browser modules are sufficient for the current evaluation shell; this does not settle the final frontend framework. | Rendered task/accessibility review and architecture comparison before expanding. |
| [D003](docs/decisions/D003/assumptions.md) | Existing Vercel presence may support the public surface; account/project/preview behaviour remain unverified. | Read-only target discovery and documented decision before any mutation. |
| [D004](docs/decisions/D004/assumptions.md) | Local Git staging and commits work on a product-focused feature branch; merge still requires CI and independent review. | Feature-branch history and local checks verified; use GitHub for remote CI/review evidence. |
| [D005](docs/decisions/D005/assumptions.md) | Current palette and navigation are a useful baseline; no completed taste/accessibility acceptance is claimed. | Direction record, screenshots at desktop/tablet/phone, measurements, critique, fix and retest. |
| [D006](docs/decisions/D006/assumptions.md) | This workstation can run an isolated temporary PostgreSQL cluster; other hosts and CI are not assumed equivalent. | Local `npm run test:integration` passed (11 tests); repeat in CI before promotion. |
| [D007](docs/decisions/D007/assumptions.md) | Revision 0.3 and existing contracts can guide one coherent implementation; host/tool access still needs verification. | Authority index, contract reconciliation and exact CLI/check evidence per increment. |
| [D008](docs/decisions/D008/assumptions.md) | One cluster-owned secret, explicit cleanup ownership and lossless cursor timestamps satisfy the disposable evaluation boundary. | Failure injection plus real-DB API recreation and precise pagination before promotion. |

- [D009 assumptions: Vercel boundary, references and non-inference demo](docs/decisions/D009/assumptions.md).

- [D010 assumptions](docs/decisions/D010/assumptions.md).
