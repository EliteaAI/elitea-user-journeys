---
id: "UJ-INDEX-003"
title: "Search an index"
priority: "1"
area: "index"
feature: "indexes"
round_journey: "J3"
spec: "specs/index/journeys/UJ-INDEX-003-search-index.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "3718, 5362"
written: "2026-12-09 Sshchornyi"
report: "reports/index/2026-12-09-Sshchornyi.md"
---

# UJ-INDEX-003 — Search an index

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Search an index |
| Old app path | WORKS |
| Old TMS / auto cases | 3718, 5362 |
| NG app equivalent | Index → Search (chat pane on the index page) |
| Spec | [`UJ-INDEX-003-search-index.js`](../../specs/index/journeys/UJ-INDEX-003-search-index.js) · `./run.sh UJ-INDEX-003` from `specs/index/` |
| Evidence (latest run) | [UJ-INDEX-003 evidence](../../evidence/index/UJ-INDEX-003.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/index.md) |

| Step | Action (UI) | Old app — observed | New app — expected | Evidence |
|---|---|---|---|---|
| 1 | Open index → Search | breadcrumb `…/qa5-j1/Search`, "Choose a tool… Select Tool" | search entry exists (new app shows a chat pane on the index page) | [j3-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-003-1.png) |
| 2 | Pick Search Index, query `IDX-1002 beta vector search` | fields Query, Filter, Cut Off 0.1, Search Top 10 | tool selectable; same parameters or equivalent | [j3-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-003-2.png) |
| 3 | Run | result contains `Ref: IDX-1002` and `qa5-beta.md` | result contains `Ref: IDX-1002` | [j3-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-003-3.png) |

Control run: search a marker from a file that was never indexed (`qa5-broken.bin`); expect no hit.
