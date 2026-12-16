---
id: "UJ-MCP-005"
title: "Recover from an unreachable server"
priority: "2"
area: "mcp"
feature: "mcps"
round_journey: "J5"
spec: "specs/mcp/journeys/UJ-MCP-005-recover-unreachable-server.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "2"
written: "2026-12-15 factory"
report: "reports/mcp/2026-12-15-factory.md"
---

# UJ-MCP-005 — Recover from an unreachable server

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | UJ-MCP-005 |
| Old app path | Recover from an unreachable server |
| Old TMS / auto cases | 2 |
| NG app equivalent | built |
| Spec | [`UJ-MCP-005-recover-unreachable-server.js`](../../specs/mcp/journeys/UJ-MCP-005-recover-unreachable-server.js) · `./run.sh UJ-MCP-005` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-005 evidence](../../evidence/mcp/UJ-MCP-005.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Server: `https://unreachable-mcp.invalid/mcp` (never resolves), then `https://mcp.deepwiki.com/mcp`. Public server down → ENV.

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Choose a unique name `QA5-mcp-005-<stamp>` | — | name ready | [j5-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-005-0.png) |
| 1 | MCPs → New MCP → Remote → Remote MCP, type name and the unreachable URL | Load Tools enabled ([j5-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j5-3.png)) | Load Tools enabled | [j5-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-005-1.png) |
| 2 | Click Load Tools | error toast "Failed to sync MCP tools: DNS resolution failed…", Tools stay 0 / 0 ([j5-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j5-5.png)) | an error naming the failure is shown; Tools 0/0 | [j5-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-005-2.png) |
| 3 | Replace the URL with the working one, click Load Tools | "Connected!", 3 of 3 tools ([j5-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j5-6.png)) | no error; Tools 3/3; three tool names | [j5-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-005-3.png) |
| 4 | Save | opens `/mcps/all/<id>`, "Connected!", 3 / 3 ([j5-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j5-7.png)) | saved MCP with its name, Tools 3/3 | [j5-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-005-4.png) |

Docs vs observed: none. ⚠ D1 of J1 (no "Connected!" on the create page) may show again at step 3.
Control: tools missing at step 3 → same URL via `mcp_sync_tools` (`ng-api.md`): tools there but not in the UI = defect; none = server down (ENV).
