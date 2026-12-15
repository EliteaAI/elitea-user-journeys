---
id: "UJ-TOOLKIT-011"
title: "Basic sweep of other toolkit types"
priority: "3"
area: "toolkit"
feature: "toolkits"
round_journey: "J11"
spec: "specs/toolkit/journeys/UJ-TOOLKIT-011-basic-sweep.js"
old_status: "?"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "— (sweep, added 2026-12-15 on request)"
written: "2026-12-11 SamvelSimonyan"
report: "reports/toolkit/2026-12-11-SamvelSimonyan.md"
---

# UJ-TOOLKIT-011 — Basic sweep of other toolkit types

Priority **3** · old app **?**

| | |
|---|---|
| Goal | Basic sweep of other toolkit types: Artifact file tools (Test pane + agent chat, delete asks for approval), Jira, Confluence, ADO Boards / Wiki / Repos, Memory; each type's page opens |
| Old app path | Toolkits → toolkit page → Test pane; agent chat |
| Old TMS / auto cases | — (sweep, added 2026-12-15 on request) |
| NG app equivalent | `edit-toolkit-test-pane-slot`, `test-tool-result`, `chat-with-agent-button` |
| Spec | [`UJ-TOOLKIT-011-basic-sweep.js`](../../specs/toolkit/journeys/UJ-TOOLKIT-011-basic-sweep.js) · `./run.sh UJ-TOOLKIT-011` from `specs/toolkit/` |
| Evidence (latest run) | [UJ-TOOLKIT-011 evidence](../../evidence/toolkit/UJ-TOOLKIT-011.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/toolkit.md) |

| Step | Action | Expected | New evidence file |
|---|---|---|---|
| 0 | Seed (API): a bucket and toolkits Artifact (8 file tools), Jira, Confluence, ADO Boards, ADO Wiki, Memory | all created | [j11-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-011-0.png) |
| 1 | Artifact page → Test pane: the 8 tools are listed; Read file on an uploaded file | the file content with the marker | [j11-1-read.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-011-1-read.png) |
| 2 | Artifact read tools: grep, list, metadata | each answers with the file | [j11-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-011-2.png) |
| 3 | Agent with the Artifact toolkit: create, read, append + edit, delete | content quoted; the file changes; delete asks for approval (sensitive) | [j11-3-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-011-3-chat.png), [j11-3-delete.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-011-3-delete.png) |
| 4 | Jira: list_projects, search_using_jql | projects and issues | [j11-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-011-4.png) |
| 5 | Confluence: search_by_title, site_search | pages | [j11-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-011-5.png) |
| 6 | ADO Boards search_work_items; ADO Wiki get_wiki; ADO Repos branches + read README.md | work items, the wiki, `main`, README text | [j11-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-011-6.png) |
| 7 | Memory: store + search | the fact is found (or: not configured on this env, info) | [j11-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-011-7.png) |
| 8 | Open each new toolkit's page | the form and the Test pane show | [j11-8-last-page.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-011-8-last-page.png) |
