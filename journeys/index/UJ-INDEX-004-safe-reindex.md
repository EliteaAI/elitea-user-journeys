---
id: "UJ-INDEX-004"
title: "Reindex safely"
priority: "1"
area: "index"
feature: "indexes"
round_journey: "J4"
spec: "specs/index/journeys/UJ-INDEX-004-safe-reindex.js"
old_status: "NOT OBSERVED"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "3074–3077, 3091, 3092, 3094"
written: "2026-12-09 Sshchornyi"
report: "reports/index/2026-12-09-Sshchornyi.md"
---

# UJ-INDEX-004 — Reindex safely

Priority **1** · old app **NOT OBSERVED**

| | |
|---|---|
| Goal | Reindex safely (active index stays usable) |
| Old app path | PARTLY OBSERVED |
| Old TMS / auto cases | 3074–3077, 3091, 3092, 3094 |
| NG app equivalent | Reindex button; e2e re-index spec |
| Spec | [`UJ-INDEX-004-safe-reindex.js`](../../specs/index/journeys/UJ-INDEX-004-safe-reindex.js) · `./run.sh UJ-INDEX-004` from `specs/index/` |
| Evidence (latest run) | [UJ-INDEX-004 evidence](../../evidence/index/UJ-INDEX-004.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/index.md) |

| Step | Action (UI) | Old app — observed | New app — expected | Evidence |
|---|---|---|---|---|
| 1 | Configuration view → Reindex, confirm | confirm dialog, new run, state back to completed | confirm dialog, new run, counters back to `0 / 2` (Reindex is disabled on Run/History) | [j4-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-004-1.png) |
| 2 | Search during/after | not walked | marker still found | [j4-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-004-2.png) |
| 3 | Failed reindex (delete the bucket, then Reindex) | not observed | status Failed with reason; old content still searchable | [j4-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-004-3.png) |

Control run: same search before the reindex.
