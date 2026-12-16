---
id: "UJ-MCP-015"
title: "Use an MCP in an agent and in chat"
priority: "1"
area: "mcp"
feature: "mcps"
round_journey: "J8"
spec: "specs/mcp/journeys/UJ-MCP-015-use-mcp-in-agent-and-chat.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0725, 1950, 1951"
written: "2026-12-15 bhargavipatel22"
report: "reports/mcp/2026-12-15-bhargavipatel22.md"
---

# UJ-MCP-015 — Use an MCP in an agent and in chat

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Use an MCP in an agent and in chat |
| Old app path | Agent > Tools > + MCP / + Agent; chat + > MCPs |
| Old TMS / auto cases | ELITEA-0725, 1950, 1951 |
| NG app equivalent | Agent > Tools; chat + > MCPs |
| Spec | [`UJ-MCP-015-use-mcp-in-agent-and-chat.js`](../../specs/mcp/journeys/UJ-MCP-015-use-mcp-in-agent-and-chat.js) · `./run.sh UJ-MCP-015` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-015 evidence](../../evidence/mcp/UJ-MCP-015.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Dev reference: + MCP in Tools lists the project MCPs, the attach saves at once and persists, and removal asks "Remove MCP?". The chat tool call shows "<MCP>: resolve-library-id", and two MCPs with the same tools both work. A sub-agent is added at once with a version dropdown and is called in chat. In chat, + > MCPs > Create MCP > Remote MCP > Secret dropdown has CREATE / New Private Secret / SAVED SECRETS (`old/j8-*.png`).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed 2 MCPs (same URL) and three agents: one with the MCP, a sub-agent with the MCP, a parent (API) | fixtures exist | fixtures exist | [j8-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-0.png) |
| 1 | Agent > Tools > + MCP (1950) | searchable menu, Create new, project MCPs ([j8-1950-after-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j8-1950-after-reload.png)) | same | [j8-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-1.png) |
| 2 | Pick the MCP, reload (1950) | card with name, Show tools, Log in; persists | same | [j8-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-2.png) |
| 3 | Ask the agent to use the tool | tool call "<MCP>: resolve-library-id", answer with the library id ([j8-dev-chat-toolcall.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j8-dev-chat-toolcall.png)) | same | [j8-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-3.png) |
| 4 | Add a second MCP with the same tool names, ask again | both turns call a tool, no error ([j8-same-name-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j8-same-name-chat.png)) | same | [j8-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-4.png) |
| 5 | Parent > Tools > + Agent > sub-agent (1951) | added at once, version dropdown "base" ([j8-1951-sub-attached.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j8-1951-sub-attached.png)) | same | [j8-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-5.png) |
| 6 | Run the parent: the sub-agent is called and the MCP result is in the answer | sub-agent call shown, result in the answer ([j8-1951-dev-nested-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j8-1951-dev-nested-run.png)) | same | [j8-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-6.png) |
| 7 | Chat + > MCPs > Create MCP > Remote > Client Secret > Secret > dropdown (0725) | CREATE / New Private Secret, SAVED SECRETS; new tab opens Settings > Secrets ([j8-0725-dev-dropdown.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j8-0725-dev-dropdown.png)) | same | [j8-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-7.png) |
| 8 | Remove the MCP from the agent (1950) | "Remove MCP?" confirm, gone after reload ([j8-1950-delete-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j8-1950-delete-confirm.png)) | same | [j8-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-015-8.png) |

#### J8 — TMS cases checked (dev = source of truth)
Cases in plan: 3 (+3 chat steps without a case file) · Run: 6 · Same: 3 · Differs: 3 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-1950 | MCP in an agent: attach via the Tools section | TMS OUTDATED: attach is from + MCP / + Agent buttons; it saves at once, persists, "Remove MCP?" confirm | DIFFERS | Attach, reload and remove match; the MCP card has no "Log in" action | [#3959](https://github.com/elitea-ng/elitea-platform/issues/3959) (open) |
| ELITEA-1951 | MCP in an agent: nested agent with an MCP | WORKS | DIFFERS | The nested run works and the MCP result reaches the parent. The sub-agent attach asks "Approve and attach" first, and its card has no version selector | none (minor, see below) |
| ELITEA-0725 | MCP via chat: Client Secret shows the New Secret shortcut | WORKS | DIFFERS | Flow and new tab match; the dropdown reads "Create new secret" / "Saved secrets" with no CREATE section or Private / Project wording | none (minor, see below) |
| (no case file) | Tool call in chat: the agent calls the MCP tool and answers | WORKS | SAME | none | none |
| (no case file) | Tool reply marker in the chat message | WORKS | SAME | none: the marker names the MCP and the tool (wording "MCP call: <mcp> · <tool>") | none |
| (no case file) | Two MCPs with identical tool names on one agent | WORKS | SAME | none: the chat calls a tool and answers, no error | none |

#### J8 — Bugs and existing issues
- Shown here: [#3959](https://github.com/elitea-ng/elitea-platform/issues/3959) (open).

#### J8 — Minor differences from dev (not raised as bugs)
1. Attaching a sub-agent asks "Approve and attach" before it is added; dev adds it at once.
2. The sub-agent card has no version selector; dev shows a "base" dropdown.
3. The chat secret dropdown reads "Create new secret" / "Saved secrets"; dev has a CREATE section with "New Private Secret".
