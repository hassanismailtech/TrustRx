# D008 assumptions

Date: 1 December 2026. Owner: Hassan.

| Assumption | Verification | Revisit trigger |
|---|---|---|
| A disposable cluster is owned by one launcher | Explicit secret dependency and launcher cleanup tests | Cross-process attach/restore requirement |
| API recreation can use the cluster's original in-memory secret | Real-DB submit, recreate API, authenticate, same-key replay and changed-payload conflict | Persistent key management required |
| Queue storage permits microsecond precision | Real-DB distinct .123900/.123800 pagination scenario | Timestamp/schema/driver changes |
| Shutdown failure must not suppress database cleanup | Inject startup and close failures; repeated-stop test | Additional owned resources |

Unit tests are not database evidence. Host-restricted loopback or initialization
leaves integrated acceptance blocked, without skipped-test promotion.
