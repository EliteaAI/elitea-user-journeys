---
id: "UJ-TOOLKIT-005"
title: "Give least privilege: tool groups, search, save; the agent can't use a tool that is off"
priority: "1"
area: "toolkit"
feature: "toolkits"
round_journey: "J5"
spec: "specs/toolkit/journeys/UJ-TOOLKIT-005-least-privilege.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "group-tools-within-toolkit (8 crit), ELITEA-1001"
written: "2026-12-11 SamvelSimonyan"
report: "reports/toolkit/2026-12-11-SamvelSimonyan.md"
---

# UJ-TOOLKIT-005 — Give least privilege: tool groups, search, save; the agent can't use a tool that is off

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Give least privilege: pick tools by group (Read / Create & update / Delete / Execute), select a group by its header, search keeps the selection, save; the agent can't call a tool that is off |
| Old app path | toolkit page → TOOLS with groups and counts, search tools; agent Test chat |
| Old TMS / auto cases | group-tools-within-toolkit (8 crit), ELITEA-1001 |
| NG app equivalent | toolkit page `tool-groups`, `tool-group-toggle-*`, `tool-group-count-*`, `tool-group-search`; Chat with agent |
| Spec | [`UJ-TOOLKIT-005-least-privilege.js`](../../specs/toolkit/journeys/UJ-TOOLKIT-005-least-privilege.js) · `./run.sh UJ-TOOLKIT-005` from `specs/toolkit/` |
| Evidence (latest run) | [UJ-TOOLKIT-005 evidence](../../evidence/toolkit/UJ-TOOLKIT-005.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/toolkit.md) |

| Step | Action (UI) | Old app — observed / reference | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): credential, GitHub toolkit with `read_file`, an agent with it | — | fixtures exist | [j5-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-0.png) |
| 1 | Open the toolkit | 4 groups with counts, header `1 / 45` | Read / Create & update / Delete / Execute with counts; Read `1 / 27`, TOOLS 1 | [j5-1-groups.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-1-groups.png) |
| 2 | Read group header checkbox | Read `27 / 27` | every Read tool selected; the other groups stay 0 | [j5-2-read-all.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-2-read-all.png) |
| 3 | Search "delete" → Delete file → clear | `28 / 45` | Read still all selected, Delete `1 / 3` | [j5-3-search.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-3-search.png), [j5-3-after-search.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-3-after-search.png) |
| 4 | Save → reload | kept | same counts; saved tools have `delete_file`, not `create_file` | [j5-4-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-4-reload.png) |
| 5 | Chat with the agent: create a file with create_file | "I don't have a create_file tool" + its tools | the agent says it has no create_file and makes no call | [j5-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-5-reply.png) |
| 6 | Agent page | toolkit card | the toolkit card is on the agent | [j5-6-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-005-6-card.png) |
