---
id: "UJ-TOOLKIT-004"
title: "Use a toolkit in chat without an agent"
priority: "1"
area: "toolkit"
feature: "toolkits"
round_journey: "J4"
spec: "specs/toolkit/journeys/UJ-TOOLKIT-004-chat-toolkit.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "docs \"Create Toolkit from Chat\", url-normalization \"via Chat\""
written: "2026-12-11 SamvelSimonyan"
report: "reports/toolkit/2026-12-11-SamvelSimonyan.md"
---

# UJ-TOOLKIT-004 — Use a toolkit in chat without an agent

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Use a toolkit in chat without an agent: create a toolkit from the chat's + menu, it joins the chat, and the reply reads real data through it |
| Old app path | chat → + → Toolkits → Create Toolkit → type → form in the side panel → Create; the toolkit is a chat participant |
| Old TMS / auto cases | docs "Create Toolkit from Chat", url-normalization "via Chat" |
| NG app equivalent | chat `plus-menu-button` → Toolkits → Create Toolkit (side editor "New Toolkit"); switch a toolkit on in the same list |
| Spec | [`UJ-TOOLKIT-004-chat-toolkit.js`](../../specs/toolkit/journeys/UJ-TOOLKIT-004-chat-toolkit.js) · `./run.sh UJ-TOOLKIT-004` from `specs/toolkit/` |
| Evidence (latest run) | [UJ-TOOLKIT-004 evidence](../../evidence/toolkit/UJ-TOOLKIT-004.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/toolkit.md) |

| Step | Action (UI) | Old app — observed / reference | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): a GitHub credential from the project secret | — | credential exists | [j4-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-0.png) |
| 1 | New chat → + → Toolkits | Create Toolkit + the toolkit list with switches | **Create Toolkit** is offered | [j4-1-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-1-menu.png) |
| 2 | Create Toolkit → GitHub → name, credential, repository, Read file → Create | form has Github Configuration; Create saves and adds it to the chat | a "New Toolkit" side editor with a credential field; Create saves the toolkit (**D5**) | [j4-2-fields.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-2-fields.png), [j4-2-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-2-form.png), [j4-2-created.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-2-created.png) |
| 3 | (workaround for D5: same toolkit made over the API) + → Toolkits → switch it on | switch in the same list | the participants panel shows "Toolkits · 1" with the toolkit | [j4-3-switch.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-3-switch.png), [j4-3-participants.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-3-participants.png) |
| 4 | Ask for the Marker line of `qa5-tk/marker.md` | `read_file` chip + marker | the thought shows `read_file`; the reply has `Marker: QA5-TK-4101` | [j4-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-4-reply.png) |
| 5 | Reload the conversation | — | the toolkit is still listed | [j4-5-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-004-5-reload.png) |
