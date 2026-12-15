---
id: "UJ-TOOLKIT-008"
title: "Find answers in the indexed data, from tools and from an agent"
priority: "1"
area: "toolkit"
feature: "toolkits"
round_journey: "J8"
spec: "specs/toolkit/journeys/UJ-TOOLKIT-008-index-search.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "index Search page cases (crit), ELITEA-0700, 3192/3193"
written: "2026-12-11 SamvelSimonyan"
report: "reports/toolkit/2026-12-11-SamvelSimonyan.md"
---

# UJ-TOOLKIT-008 — Find answers in the indexed data, from tools and from an agent

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Find answers in the indexed data, from tools and from an agent: Search Index, Stepback Search Index and Stepback Summary Index on two indexes; the whitelist index never returns the file it excluded; an agent answers from the index; Remove index deletes one index |
| Old app path | old: toolkit → Test toolkit → Stepback search index with a Model, Query, Index Name → Run Test |
| Old TMS / auto cases | index Search page cases (crit), ELITEA-0700, 3192/3193 |
| NG app equivalent | toolkit page → Indexes → index card → **Run** tab (Tool, model, Query) → Run; index header **Delete** (name confirmation) |
| Spec | [`UJ-TOOLKIT-008-index-search.js`](../../specs/toolkit/journeys/UJ-TOOLKIT-008-index-search.js) · `./run.sh UJ-TOOLKIT-008` from `specs/toolkit/` |
| Evidence (latest run) | [UJ-TOOLKIT-008 evidence](../../evidence/toolkit/UJ-TOOLKIT-008.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/toolkit.md) |

Fixtures: branch `qa5-tk-j7` from J7 (alpha.md v2 marker read live, `beta.md`, `gamma.txt` with `Ref: QA5-TK-7-GAMMA`).

| Step | Action (UI) | Old app — observed / reference | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): credential, GitHub toolkit with index + search tools + `remove_index` on `qa5-tk-j7`; read alpha's marker | — | fixtures and marker | [j8-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-0.png) |
| 1 | Indexes → 2 indexes: `qa5a<run>` (`qa5-tk-idx/*`), `qa5m<run>` (`qa5-tk-idx/*.md`) | — | cards count `/ 3` and `/ 2` | [j8-1-indexes.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-1-indexes.png) |
| 2 | Run tab → **Search Index**: alpha query on `qa5a`, gamma query on `qa5a` and `qa5m` | Search index returns the matching files | alpha marker on `qa5a`; gamma.txt on `qa5a`; never on `qa5m` | [j8-2-all.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-2-all.png), [j8-2-md.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-2-md.png) |
| 3 | Run tab → **Stepback Search Index**, same queries | runs with the selected model, "Found 3 documents", alpha.md first | results as in step 2 (**D6**) | [j8-3-all.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-3-all.png), [j8-3-md.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-3-md.png) |
| 4 | Run tab → **Stepback Summary Index**, same queries | (same Test page) | a summary from the index (**D6**) | [j8-4-all.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-4-all.png), [j8-4-md.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-4-md.png) |
| 5 | Agent with the toolkit, search tools only (no Index data): ask for alpha's Ref line | — | the reply quotes the v2 marker | [j8-5-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-5-agent.png) |
| 6 | Index `qa5m` → **Delete** → type the name → Delete | — | `qa5m` leaves the panel; `qa5a` stays | [j8-6-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-6-confirm.png), [j8-6-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-008-6-after.png) |
