---
id: "UJ-TOOLKIT-007"
title: "Turn a toolkit's data into an index and keep it fresh"
priority: "1"
area: "toolkit"
feature: "toolkits"
round_journey: "J7"
spec: "specs/toolkit/journeys/UJ-TOOLKIT-007-index-reindex.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-3983/3984/3985 (crit), 3986/3987, 3085, toolkits-UI index cases, ELITEA-0704"
written: "2026-12-11 SamvelSimonyan"
report: "reports/toolkit/2026-12-11-SamvelSimonyan.md"
---

# UJ-TOOLKIT-007 — Turn a toolkit's data into an index and keep it fresh

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Turn a toolkit's data into an index and keep it fresh: two indexes with different whitelists on one GitHub toolkit, a readable run summary, then a source change and Reindex that the History and a search reflect |
| Old app path | old: toolkit → Test toolkit → Index data (Index Name, Branch, Whitelist) → Run Test; result as JSON in the Test results |
| Old TMS / auto cases | ELITEA-3983/3984/3985 (crit), 3986/3987, 3085, toolkits-UI index cases, ELITEA-0704 |
| NG app equivalent | toolkit page → **Indexes** tab → Add index; index card counter; Run / Configuration / History; Reindex |
| Spec | [`UJ-TOOLKIT-007-index-reindex.js`](../../specs/toolkit/journeys/UJ-TOOLKIT-007-index-reindex.js) · `./run.sh UJ-TOOLKIT-007` from `specs/toolkit/` |
| Evidence (latest run) | [UJ-TOOLKIT-007 evidence](../../evidence/toolkit/UJ-TOOLKIT-007.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/toolkit.md) |

Fixtures: GitHub branch `qa5-tk-j7` (made from `main` once; the toolkit refuses commits to the protected `main`), folder `qa5-tk-idx/` with `alpha.md` (`Ref: QA5-TK-7-<run>-v1|v2`), `beta.md`, `gamma.txt`.

| Step | Action (UI) | Old app — observed / reference | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): credential (project secret), GitHub toolkit with `index_data`, search tools, `read_file`, embedding model, active branch `qa5-tk-j7`; an editor agent with `update_file` resets alpha.md to v1 | toolkit with Pgvector + embedding | fixtures exist | [j7-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-0.png) |
| 1 | Indexes → Add index: name, Branch `qa5-tk-j7`, Whitelist `["qa5-tk-idx/*"]` → Index | 3 files indexed, 42 skipped | the run ends (no In Progress / Failed); the card counts `/ 3` | [j7-1-all.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-1-all.png) |
| 2 | A 2nd index with Whitelist `["qa5-tk-idx/*.md"]` | — (old has no index list) | both cards listed; the `.md` card counts `/ 2` (gamma.txt excluded); the first still `/ 3` | [j7-2-both.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-2-both.png) |
| 3 | Open the run's History | report as JSON | a formatted summary ("✅ 2 documents indexed"), not raw JSON | [j7-3-summary.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-3-summary.png) |
| 4 | Change alpha.md v1 → v2 (chat with the editor agent, `update_file`) → index card → Configuration → **Reindex** → confirm | "1 file indexed … 2 files already indexed (unchanged)" | confirmation dialog; the run ends; the card shows `1 / 3` (1 reindexed of 3) | [j7-4-source-change.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-4-source-change.png), [j7-4-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-4-dialog.png), [j7-4-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-4-after.png) |
| 5 | History, then Run → Search Index with the v2 marker | — | History lists Created + 2 runs, the last "1 document indexed · 2 documents already indexed (unchanged)"; its message is readable for a manual run (**D4**); the search returns alpha.md with the v2 marker | [j7-5-history.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-5-history.png), [j7-5-search.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-5-search.png) |
