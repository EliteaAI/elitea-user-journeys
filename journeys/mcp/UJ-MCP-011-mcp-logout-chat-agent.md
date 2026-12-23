---
id: "UJ-MCP-011"
title: "Log out of an MCP from chat or agent chat without breaking other toolkits or the conversation"
priority: "1"
area: "mcp"
feature: "mcps"
round_journey: "J11"
spec: "specs/mcp/journeys/UJ-MCP-011-mcp-logout-chat-agent.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-2227, 3809, 3811, 3813, 3815, 3818, 3820, 3822, 3824, 3826, 3828, 3830"
written: "2026-12-15 bhargavipatel22"
report: "reports/mcp/2026-12-15-bhargavipatel22.md"
---

# UJ-MCP-011 — Log out of an MCP from chat or agent chat without breaking other toolkits or the conversation

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Log out of an MCP from chat or agent chat without breaking other toolkits or the conversation |
| Old app path | Chat participants panel, agent Tools row, agent in chat |
| Old TMS / auto cases | ELITEA-2227, 3809, 3811, 3813, 3815, 3818, 3820, 3822, 3824, 3826, 3828, 3830 |
| NG app equivalent | Chat participants, agent Tools row |
| Spec | [`UJ-MCP-011-mcp-logout-chat-agent.js`](../../specs/mcp/journeys/UJ-MCP-011-mcp-logout-chat-agent.js) · `./run.sh UJ-MCP-011` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-011 evidence](../../evidence/mcp/UJ-MCP-011.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Dev reference (GitHub Copilot MCP): the agent page Tools row has a Log out icon. It asks "Are you sure to log out?", then shows "disconnected. Reconnect it to use." + Log in and clears the token. An MCP added in Chat from + > MCPs shows the panel entry "Server is disconnected! Reconnect it to use. Log in.". A logged-out MCP in Chat or agent chat answers with the "Toolkit Authorization Required" card naming the toolkit, and the tool is not run. Agent-in-chat lists only the agent, with no MCP toolbar (`old/j11-dev-*.png`). On dev a second Login after a Logout needs an extra sign-in that the test account cannot complete, so the Connected-state parts of some cases ran once only or not at all (marked per row).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed 2 OAuth MCPs, an agent with 1 MCP, an agent with 2 MCPs (API) | fixtures exist | fixtures exist | [j11-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-018-0.png) |
| 1 | Chat: add the MCP from + > MCPs; read the participant panel (3811, 3830) | MCPS row "Server is disconnected! Reconnect it to use. Log in." ([j11-dev-chat-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j11-dev-chat-panel.png)) | same status text and Log in | [j11-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-018-1.png) |
| 2 | Chat, MCP logged out: ask for a tool (2227, 3809) | card "Toolkit Authorization Required … toolkit <name>", no tool result ([j11-dev-chat-loggedout-ask.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j11-dev-chat-loggedout-ask.png)) | same card | [j11-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-018-2.png) |
| 3 | Chat: Login, then Logout from the MCP (3813, 3815, 2227) | Login reaches Connected, Logout available | same | [j11-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-018-3.png) |
| 4 | Agent page: the MCP row in Tools has Log in / Log out (3824, 3826, 3828, 3830) | Log in when logged out, Log out icon + confirm when connected ([j11-dev-agent-after-logout.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j11-dev-agent-after-logout.png)) | same | [j11-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-018-4.png) |
| 5 | Agent in Chat: agent with the MCP picked with #, ask (3818, 3820, 3822) | the panel lists the agent only; the card names the toolkit | same | [j11-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-018-5.png) |

#### J11 — TMS cases checked (dev = source of truth)
Cases in plan: 12 · Run: 12 · Same: 1 · Differs: 5 · Blocked: 6 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-3811 | Chat toolkit: Logout button visibility | WORKS | DIFFERS | The chat participant row has only name, Edit and Remove: no status, no Log in / Log out | [#3959](https://github.com/elitea-ng/elitea-platform/issues/3959) (open) |
| ELITEA-3824 | Agent chat: Logout button visibility | WORKS | DIFFERS | The agent Tools row has only open-in-new-tab and delete: no Log in, no Log out | [#3959](https://github.com/elitea-ng/elitea-platform/issues/3959) (open) |
| ELITEA-3826 | Agent chat: Login / Logout flow | PARTLY RUN: Login once, Log out with confirm, Log in back; headers variant not run | DIFFERS | No Login / Logout on the agent row; login from the MCP page fails at token exchange | [#3959](https://github.com/elitea-ng/elitea-platform/issues/3959) (open), [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) |
| ELITEA-3830 | Button placement consistency | TMS OUTDATED: dev has a Log in link in the chat panel, icons on the agent row, nothing in agent-in-chat | DIFFERS | NG has no Login / Logout control in chat or on the agent row to compare | [#3959](https://github.com/elitea-ng/elitea-platform/issues/3959) (open) |
| ELITEA-3813 | Chat toolkit: Login / Logout flow (OAuth and custom headers) | PARTLY RUN: Login worked once; custom headers not run | DIFFERS | Login reaches GitHub, then "Token exchange failed" (502); Connected and Logout never reached | [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) |
| ELITEA-3818 | Agent in chat: Logout button visibility | TMS OUTDATED: agent-in-chat lists only the agent, no MCP toolbar | SAME | none | none |
| ELITEA-3809 | Logout does not break Chat / Agent / Pipeline | PARTLY RUN: agent-page logout and chat after logout work; Connected chat steps and the pipeline not run | BLOCKED | The logged-out state matches dev; the logout itself cannot be reached | [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) |
| ELITEA-2227 | Chat: logout prevents tool invocation | PARTLY RUN: the logged-out MCP gives the authorization card and no tool result; pre-logout steps not run | BLOCKED | The logged-out half matches dev; the logout step cannot be reached | [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) |
| ELITEA-3815 | Chat to agent state independence | NOT RUN on dev: needs the MCP Connected in chat and agent at once | BLOCKED | Needs the Connected state | [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) |
| ELITEA-3820 | Agent in chat: Login / Logout flow | TMS OUTDATED: no Login / Logout control exists in agent-in-chat | BLOCKED | Login cannot complete on NG | [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) |
| ELITEA-3822 | Agent in chat: no cross-toolkit impact | PARTLY RUN: logged-out card names the toolkit; two Connected MCPs not run | BLOCKED | Needs two Connected MCPs | [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) |
| ELITEA-3828 | Agent chat: logout clears session state | PARTLY RUN: the token store is emptied, the row shows "disconnected" + Log in | BLOCKED | NG never gets a token, so there is nothing to clear | [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open) |

#### J11 — Bugs and existing issues
- Shown here: [#3949](https://github.com/elitea-ng/elitea-platform/issues/3949) (open), [#3959](https://github.com/elitea-ng/elitea-platform/issues/3959) (open).
