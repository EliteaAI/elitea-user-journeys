---
id: "UJ-MCP-001"
title: "Connect a remote MCP server and load its tools"
priority: "1"
area: "mcp"
feature: "mcps"
round_journey: "J1"
spec: "specs/mcp/journeys/UJ-MCP-001-connect-remote-mcp.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "1"
written: "2026-12-15 factory"
report: "reports/mcp/2026-12-15-factory.md"
---

# UJ-MCP-001 — Connect a remote MCP server and load its tools

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | UJ-MCP-001 |
| Old app path | Connect a remote MCP server and load its tools |
| Old TMS / auto cases | 1 |
| NG app equivalent | built |
| Spec | [`UJ-MCP-001-connect-remote-mcp.js`](../../specs/mcp/journeys/UJ-MCP-001-connect-remote-mcp.js) · `./run.sh UJ-MCP-001` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-001 evidence](../../evidence/mcp/UJ-MCP-001.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Server: public no-login remote MCP `https://mcp.deepwiki.com/mcp` (3 tools: ask_wiki_question, read_wiki_contents, read_wiki_structure). Unreachable → ENV.

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Choose a unique name `QA5-mcp-001-<stamp>` (no API fixture needed) | — | name ready | [j1-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-001-0.png) |
| 1 | MCPs → New MCP → Remote → Remote MCP | create form "New Remote MCP", Save, Cancel, Form / Raw JSON, Load Tools disabled, "0 of 0 tools enabled" ([j1-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j1-4.png)) | form shown with name and URL fields, Load Tools disabled, Tools 0/0 | [j1-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-001-1.png) |
| 2 | Type name and URL | Load Tools becomes enabled ([j1-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j1-5.png)) | Load Tools enabled | [j1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-001-2.png) |
| 3 | Click Load Tools | "Connected!", 3 of 3 tools enabled, 3 tool names ([j1-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j1-6.png)) | connection status shown, Tools 3/3, the three tool names listed | [j1-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-001-3.png) |
| 4 | Click a tool to deselect it | counter 2 / 3 ([j1-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j1-7.png)) | counter 2/3 | [j1-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-001-4.png) |
| 5 | Click it again | counter 3 / 3 (`old/j1-8.png`) | counter 3/3 | [j1-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-001-5.png) |
| 6 | Save | URL becomes `/mcps/all/<id>`, name kept, Connected!, 3 / 3 ([j1-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j1-9.png)) | saved MCP opens with its name, status connected, Tools 3/3 | [j1-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-001-6.png) |

Docs vs observed: none. ⚠ new docs: Authorization header is used both for load and run; `/sse` URLs may be refused (not used here).

Control run for J1: same URL via `POST /elitea_core/mcp_sync_tools/prompt_lib/44` (`ng-api.md`) — tools returned there but not in the UI = product defect; none there = server down (ENV).
