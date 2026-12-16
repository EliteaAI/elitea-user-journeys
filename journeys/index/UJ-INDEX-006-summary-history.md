---
id: "UJ-INDEX-006"
title: "Read the indexing summary and history"
priority: "1"
area: "index"
feature: "indexes"
round_journey: "J6"
spec: "specs/index/journeys/UJ-INDEX-006-summary-history.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "3717, 3983–3985"
written: "2026-12-09 Sshchornyi"
report: "reports/index/2026-12-09-Sshchornyi.md"
---

# UJ-INDEX-006 — Read the indexing summary and history

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Read the indexing summary and history |
| Old app path | WORKS |
| Old TMS / auto cases | 3717, 3983–3985 |
| NG app equivalent | History tab; `indexes.indexing-summaries.spec` |
| Spec | [`UJ-INDEX-006-summary-history.js`](../../specs/index/journeys/UJ-INDEX-006-summary-history.js) · `./run.sh UJ-INDEX-006` from `specs/index/` |
| Evidence (latest run) | [UJ-INDEX-006 evidence](../../evidence/index/UJ-INDEX-006.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/index.md) |

Note: the Activity pane after the first run still shows the raw `"message"`/`"report"` JSON of the `index_data` call ([j1-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/old-j1-3.png)), while History shows the formatted text.

| Step | Action (UI) | Old app — observed | New app — expected | Evidence |
|---|---|---|---|---|
| 1 | Open Run History | table of events with duration | History tab lists the runs | [j6-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-006-1.png) |
| 2 | Open latest entry | formatted summary with reason "Unsupported format" and file name | categorised summary (indexed / skipped / not indexed), reason text, no raw JSON | [j6-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-006-2.png) |

Control run: same index via `list_indexes`/API report categories.
