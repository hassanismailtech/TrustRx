# TrustRx security and accessibility evidence contract
Date: 1 December 2026. Target framework, not certification or completed audit.

Primary references checked today: [OWASP ASVS](https://asvs.owasp.org/),
[OWASP Top 10](https://owasp.org/projects/top-ten), [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
Reference ASVS 5.0.0 for verification and Top 10 2025 for risk awareness.
Provisionally target applicable ASVS L2 requirements for the private app, subject
to risk/owner review. Map exact original requirement IDs before claiming coverage.

| Area | Required evidence | Current state |
|---|---|---|
| Identity/session | Expiry, revocation, fixation, CSRF/origin/cookie and recovery | Evaluation sessions only; unit and local integration tests pass; no production auth claim |
| Role/tenant | Direct IDs, fields/exports and non-owner database tests | Unit checks and local isolated PostgreSQL journey pass; CI repeat pending |
| Input/output | Bounded validation, parameterised SQL, encoding, safe export | Code/unit foundations; no full adversarial audit |
| Durability | Atomic receipt, concurrency/retry, stale decision, immutable audit/recovery | Local real-DB scenarios pass; CI repeat pending |
| Browser/transport | CSP, framing, MIME/referrer, production TLS/config | Local header implementation; hosting/TLS review outstanding |
| Secrets/supply chain | No source/log/client secrets, lock integrity, scan/notices | Root/evaluation clean installs and high-severity audits pass; eight low findings remain in the Hedera SDK dependency tree; licence/notices review pending |
| Restricted data | Minimisation, processors, lawful processing, disclosure/retention | Synthetic only; no real-data approval |
| External truth states | No fabricated dispatch/acknowledgement | Evaluation endpoint restricted; unit test confirms external transitions are rejected |
| Agents | Purpose/tool/data limits, injection/egress tests and audit | Model specified; no production agents activated |

## WCAG 2.2 AA acceptance
| Criterion | Check | State |
|---|---|---|
| 1.3.1 / 4.1.2 | Semantic structure, labels, names/roles/states; screen-reader tasks | Markup present; manual verification pending |
| 1.4.3 / 1.4.11 | Actual text/control foreground-background contrast | Rendered measurement pending |
| 1.4.10 | Reflow at 320 CSS-pixel equivalent/zoom without lost functionality | Responsive CSS; acceptance pending |
| 2.1.1 / 2.4.7 / 2.4.11 | Keyboard, visible/unobscured focus through critical journey | First-tab skip links and visible focus inspected; critical task check pending |
| 2.5.8 | 24px minimum/spacing rules; prefer 44px critical touch controls | Measurement pending |
| 3.3.1 / 3.3.2 | Useful errors/instructions and recoverable invalid/uncertain submission | Field/error foundations; full review pending |
| 4.1.3 | Announced asynchronous receipt/decision/failure | Live regions; assistive-technology test pending |
| Motion/sensory | Reduced motion; text/icon distinctions, no colour-only state | CSS/content foundations; rendered check pending |

Record browser/OS, viewport, revision, task, expected/actual, severity, fix and
retest. Automated checks complement manual keyboard, assistive-technology and
usability checks; no automated score proves conformance.

Relevant blocked gates prevent promotion. 80 unit/contract/HTTP transport tests
and the local PostgreSQL journey pass; they do not establish accessibility,
security or pilot readiness. Initial local rendering showed no horizontal
overflow at 1440/768/390 and no page/network errors, but contrast, touch-target,
screen-reader, reduced-motion and full task acceptance remain open. Independent
findings need fixes and regression tests, not only a changed file.
