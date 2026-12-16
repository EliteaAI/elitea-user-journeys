# toolkit: re-run 2026-12-16-1531 (dzianisslava)

Re-run of the published specs (`specs/toolkit/`), published 2026-12-16 15:31 UTC · dzianisslava · rerun. Reason: **regression** · Note: 1 Toolkit journey rerun after the latest deployment: UJ-TOOLKIT-012 PASS; D1 not reproduced. Recording retained locally only. · Env: demo.elitea.ai. Journey docs and specs were not changed.

| ID | Journey | Previous run | This run | Run | Defects reproduced | Defects not reproduced | History |
|---|---|---|---|---|---|---|---|
| [UJ-TOOLKIT-012](../../evidence/toolkit/UJ-TOOLKIT-012.md) | Create a toolkit: the form refuses a missing Toolkit Name | KNOWN | **Corresponds to Old app** | `12161658` | — | D1 | [history](../../history/toolkit/UJ-TOOLKIT-012.md) |

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | Toolkit rerun startup | Tracked helpers `envcheck.sh`, `api.sh`, and `pw` are mode 100644 but invoked directly. The first startup failed with `Permission denied`; restoring executable bits only in the staging copy let the retry pass. | 1 blocked start and retry | tool | `specs/toolkit/harness/{envcheck.sh,api.sh,pw}`: fix executable modes or invoke through interpreters | open |
