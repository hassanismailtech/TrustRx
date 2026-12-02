# D010 assumptions
- Fictional zone/condition scenarios are useful for testing interactions, not epidemiological accuracy. Verify that every visual/export retains synthetic and non-geographic labels.
- Suspected disease watchlists describe intended surveillance context; a syndrome is not a confirmed diagnosis. No disease-specific clinical rule is inferred.
- Bundibugyo is the intended spelling (WHO Ebola fact sheet); mpox is the current disease label. Preserve monkeypox as search context.
- Shared browser module can remain dependency-free and isolated from private runtime. Test explicit runtime selection and no fallback on network/auth failures.
- In-memory review is demonstrative, not durable/authenticated. No free-text or real-record fields; refresh/reset clears all records.
- Newsletter requests can initially be founder-managed by email. No subscription is complete merely by clicking; provider-backed double opt-in and unsubscribe require a later implementation.
- Accepted PRD closure counts do not increase solely from browser functionality. Preserve the 77-requirement denominator until a separate requirements reconciliation.
- Remote sync tools are currently unavailable; record exact local continuity state, do not claim a Drive sync.
