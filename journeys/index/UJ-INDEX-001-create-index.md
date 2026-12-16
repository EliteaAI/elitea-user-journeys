---
id: "UJ-INDEX-001"
title: "Create an index and see it complete"
priority: "1"
area: "index"
feature: "indexes"
round_journey: "J1"
spec: "specs/index/journeys/UJ-INDEX-001-create-index.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "3712, 3716, 3718"
written: "2026-12-09 Sshchornyi"
report: "reports/index/2026-12-09-Sshchornyi.md"
---

# UJ-INDEX-001 — Create an index and see it complete

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Create an index and see it complete |
| Old app path | WORKS |
| Old TMS / auto cases | 3712, 3716, 3718 |
| NG app equivalent | `/app/toolkits/all/:id` → Indexes tab → Add index. ⚠ `index_data` listed in `unavailable_tools` for toolkits 1, 4, 5 |
| Spec | [`UJ-INDEX-001-create-index.js`](../../specs/index/journeys/UJ-INDEX-001-create-index.js) · `./run.sh UJ-INDEX-001` from `specs/index/` |
| Evidence (latest run) | [UJ-INDEX-001 evidence](../../evidence/index/UJ-INDEX-001.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/index.md) |

| Step | Action (UI) | Old app — observed | New app — expected | Evidence |
|---|---|---|---|---|
| 0 | Seed: bucket `qa5-idx-<stamp>` with `qa5-alpha.txt` (Ref: IDX-1001), `qa5-beta.md` (Ref: IDX-1002), `qa5-broken.bin`; artifact toolkit with index tools on (API) | bucket + 3 files + toolkit 114 | fixtures exist | [j1-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-001-0.png) |
| 1 | Toolkit → Indexes → Add index | `/toolkits/all/114/create-index`: form above, Index disabled until name (`old/j1-1.yml`) | New Index form visible, **Index disabled until a name is entered** | [j1-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-001-1.png) |
| 2 | Type `qa5-j1`, click Index | status "Indexing…" then ready | index card appears and shows an in-progress state | [j1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-001-2.png) |
| 3 | Wait for completion | "Index is ready! 2 files indexed, 1 file not indexed. The index is ready to search." Created 09.12.2026 12:54:11; Files indexed 2; skipped 1 ([j1-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/old-j1-3.png)) | card status Completed/Partially indexed; counts 2 indexed, 1 skipped | [j1-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-001-3.png) |
| 4 | Name length: type 40 chars | field stops at 32 | field stops at 32 (no error text in either app) | [j1-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-001-4.png) |

Docs vs observed: old docs say Index Name `max_length=7`, old app does 32.
Control run for J1: remove PgVector/embedding or the Index data tool: Indexes section must say "Indexing is not available for now" (docs; not walked). New app: `unavailable_tools:["index_data"]` is reported for the demo toolkits, so a failed J1 there may be an env/config issue.
