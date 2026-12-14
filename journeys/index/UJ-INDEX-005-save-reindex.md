---
id: "UJ-INDEX-005"
title: "Save vs Save & Reindex"
priority: "1"
area: "index"
feature: "indexes"
round_journey: "J5"
spec: "specs/index/journeys/UJ-INDEX-005-save-reindex.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "2833, 2880–2883"
written: "2026-12-09 Sshchornyi"
report: "reports/index/2026-12-09-Sshchornyi.md"
---

# UJ-INDEX-005 — Save vs Save & Reindex

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Save vs Save & Reindex |
| Old app path | DIFFERS (confirm dialog) |
| Old TMS / auto cases | 2833, 2880–2883 |
| NG app equivalent | Configuration tab; `indexes.save-reindex.spec` |
| Spec | [`UJ-INDEX-005-save-reindex.js`](../../specs/index/journeys/UJ-INDEX-005-save-reindex.js) · `./run.sh UJ-INDEX-005` from `specs/index/` |
| Evidence (latest run) | [UJ-INDEX-005 evidence](../../evidence/index/UJ-INDEX-005.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/index.md) |

| Step | Action (UI) | Old app — observed | New app — expected | Evidence |
|---|---|---|---|---|
| 1 | Open Configuration tab (form clean) | only **Reindex** button | only Reindex | [j5-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-005-1.png) |
| 2 | Change Progress Step 10 → 20 | **Save** and **Save & Reindex** appear ([j5-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/old-j5-2.png)) | Save + Save & Reindex appear | [j5-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-005-2.png) |
| 3 | Click Save | API `progress_step` 20; history unchanged (no run) | saved, no run started | [j5-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-005-3.png) |
| 4 | Change to 30, Save & Reindex, confirm | `progress_step` 30; history 2 → 4 (new run, completed) | saved first, then run; value 30 on the run | [j5-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-005-4.png) |

Docs vs observed: TMS has no confirm dialog; old app has one. New app: compare.
Control run: reload the page after Save; the value persists.
