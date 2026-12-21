---
id: "UJ-INDEX-004"
title: "Reindex safely"
priority: "1"
area: "index"
feature: "indexes"
round_journey: "J4"
spec: "specs/index/journeys/UJ-INDEX-004-safe-reindex.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "3074–3077, 3091, 3092, 3094"
written: "2026-12-09 Sshchornyi"
report: "reports/index/2026-12-09-Sshchornyi.md"
---

# UJ-INDEX-004 — Reindex safely

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Reindex safely (active index stays usable) |
| Old app path | WORKS |
| Old TMS / auto cases | 3074–3077, 3091, 3092, 3094 |
| NG app equivalent | Reindex button; e2e re-index spec |
| Spec | [`UJ-INDEX-004-safe-reindex.js`](../../specs/index/journeys/UJ-INDEX-004-safe-reindex.js) · `./run.sh UJ-INDEX-004` from `specs/index/` |
| Evidence (latest run) | [UJ-INDEX-004 evidence](../../evidence/index/UJ-INDEX-004.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/index.md) |

| Step | Action (UI) | Old app — observed | New app — expected | Evidence |
|---|---|---|---|---|
| 1 | Configuration view → Reindex, confirm | confirm dialog, new run, state back to completed ([old frame](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-004-old-2-confirm.png)) | confirm dialog, new run, counters back to `0 / 2` (Reindex is disabled on Run/History) | [j4-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-004-1.png) |
| 2 | Search during/after | marker found before the reindex and again after the failed one ([before](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-004-old-1-search-before.png), [after](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-004-old-4-search-after.png)) | marker still found | [j4-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-004-2.png) |
| 3 | Failed reindex (delete the bucket, then Reindex) | Folder set to a path that does not exist, then Save & Reindex: red banner "Reindex failed. Indexing failed: the loader returned no content while the index holds data from previous runs. Previously indexed data remains available for search." The counters stay 242 / 1 and Search stays enabled ([old frame](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-004-old-3-failed.png)) | status Failed with reason; old content still searchable | [j4-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-004-3.png) |

Control run: same search before the reindex.

Old app, walked 2026-12-21 (dev.elitea.ai, project 508, index `qa5-j4` on an Artifact toolkit): index the bucket once (242 files indexed, 1 skipped), search `IDX-1002`, set Folder to a path that does not exist, Save & Reindex and confirm. The reindex fails, the previous data stays, and the same search finds `IDX-1002` and `IDX-1001` again. The new-app spec triggers its failure differently, by deleting the bucket before the reindex.
