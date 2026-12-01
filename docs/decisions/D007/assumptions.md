# D007 assumptions

Date: 1 December 2026. Owner: Hassan.

| Assumption | Evidence / verification | Revisit trigger |
|---|---|---|
| Revision 0.3 remains the governing master | Local controlled file and public delivery contract read in this session; no write/sync claimed | New owner revision or source conflict |
| Existing contracts remain useful constraints | Inspect the relevant contract alongside implementation before each change | Contract and accepted requirement disagree |
| Local Git remains unavailable for commits | `git add --dry-run -- AGENTS.md` failed creating `.git/index.lock` with permission denied | Host permits normal metadata writes |
| CLI availability does not establish service access | gh 2.103.3 and psql 18.6 discovered; gh repo view failed connecting to api.github.com; vercel/gcloud absent from PATH | Connection/tool installation changes |
| Prior verification can become stale | Rerun required checks for the exact candidate; mark blocked commands separately | Any code/dependency change |

Validation is required before promotion. Neither available connectors nor these
assumptions grant permission for cloud resources, release, outreach or real data.
