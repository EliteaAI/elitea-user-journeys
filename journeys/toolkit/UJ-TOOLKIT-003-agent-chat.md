---
id: "UJ-TOOLKIT-003"
title: "Give an agent the toolkit and get real data in chat"
priority: "1"
area: "toolkit"
feature: "toolkits"
round_journey: "J3"
spec: "specs/toolkit/journeys/UJ-TOOLKIT-003-agent-chat.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "`test_agent_with_github_toolkit.py`, `test_agent_with_toolkit_chat.py`, GH06/GH03"
written: "2026-12-11 SamvelSimonyan"
report: "reports/toolkit/2026-12-11-SamvelSimonyan.md"
---

# UJ-TOOLKIT-003 — Give an agent the toolkit and get real data in chat

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Give an agent the toolkit and get real data in chat: attach an existing toolkit from the agent's Tools, chat, see the tool call; create a new one with Create new and get back to the agent with it attached |
| Old app path | agent → TOOLS → + Toolkit (search, Create new); Test Agent chat |
| Old TMS / auto cases | `test_agent_with_github_toolkit.py`, `test_agent_with_toolkit_chat.py`, GH06/GH03 |
| NG app equivalent | agent editor `agent-add-toolkit-button` → menu; Chat with agent |
| Spec | [`UJ-TOOLKIT-003-agent-chat.js`](../../specs/toolkit/journeys/UJ-TOOLKIT-003-agent-chat.js) · `./run.sh UJ-TOOLKIT-003` from `specs/toolkit/` |
| Evidence (latest run) | [UJ-TOOLKIT-003 evidence](../../evidence/toolkit/UJ-TOOLKIT-003.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/toolkit.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): credential (project secret), GitHub toolkit `qa5-tk-j3-<run>` (Read file, List branches), agent `qa5-tk-j3-ag-<run>` without tools | fixtures 552 / 484 | fixtures exist | [j3-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-0.png) |
| 1 | Agent → TOOLS → + Toolkit → pick the seeded toolkit | menu: Search, Create new, toolkits ([j3-2-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j3-2-menu.png)); pick → attached ([j3-6-attached.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j3-6-attached.png)) | the menu offers Create new and the toolkit; the toolkit card appears in Tools | [j3-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-1.png) |
| 2 | Reload the agent | (attached toolkits are stored) | the card is still there | [j3-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-2.png) |
| 3 | Chat with the agent: "Read the file qa5-tk/marker.md … Marker line exactly" | chip `<toolkit>: read_file`, reply has the marker ([j3-8-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j3-8-reply.png)) | the reply has `Marker: QA5-TK-4101`; the thought/steps show the `read_file` call | [j3-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-3.png) |
| 4 | Agent → + Toolkit → **Create new** → GitHub → name, credential, repository, Read file → Save | `/toolkits/create?source_application_id=…&return_url=…` ([j3-3-create.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j3-3-create.png), [j3-4-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j3-4-form.png)) | the create page opens with a return link; the toolkit saves | [j3-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-4.png) |
| 5 | After Save | back on the agent, new toolkit attached ([j3-5-returned.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/old-j3-5-returned.png)) | back on the agent editor with the new toolkit card | [j3-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-003-5.png) |

Docs vs observed: none in the old app. ⚠ New code: `pages/toolkits/CreateToolkit.tsx:124-127` says the `ReturnUrl`/`SourceApplicationId` round trip is "NOT YET PORTED" (elitea-platform origin/main `b1a8f5a0a`), while the agent menu (`ToolMenuSections.tsx:239-245`) already sends the user there with `return_url`.

Control run for J3: if step 5 fails, step 1 is the control. Attaching from the same menu works, so the agent and the menu are fine and only the return trip is broken.
