---
id: "UJ-MCP-006"
title: "Give an agent the tools of a remote MCP"
priority: "1"
area: "mcp"
feature: "mcps"
round_journey: "J6"
spec: "specs/mcp/journeys/UJ-MCP-006-agent-uses-remote-mcp.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "1"
written: "2026-12-15 factory"
report: "reports/mcp/2026-12-15-factory.md"
---

# UJ-MCP-006 — Give an agent the tools of a remote MCP

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | UJ-MCP-006 |
| Old app path | Give an agent the tools of a remote MCP |
| Old TMS / auto cases | 1 |
| NG app equivalent | built |
| Spec | [`UJ-MCP-006-agent-uses-remote-mcp.js`](../../specs/mcp/journeys/UJ-MCP-006-agent-uses-remote-mcp.js) · `./run.sh UJ-MCP-006` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-006 evidence](../../evidence/mcp/UJ-MCP-006.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Server: `https://mcp.deepwiki.com/mcp`. Agent and MCP are API fixtures (preconditions); attach, save, chat and remove are UI.

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed an MCP toolkit and an agent (API) | `QA5-mcp-001-deepwiki`, `qa5-agent-006-old` | fixtures exist | [j6-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-006-0.png) |
| 1 | Open the agent, look at Tools | tabs Toolkit / MCP / Agent / Pipeline / Modules ([j6-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j6-2.png)) | the four tabs, no MCP attached | [j6-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-006-1.png) |
| 2 | MCP → pick the MCP | card with the MCP name ([j6-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j6-4.png)) | card shows the MCP name | [j6-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-006-2.png) |
| 3 | Show tools, save | three tools listed; Save disabled (saved at once) ([j6-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j6-6.png)) | three tools; nothing pending after save | [j6-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-006-3.png) |
| 4 | Reload | MCP still attached | card still there | [j6-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-006-4.png) |
| 5 | Chat with the agent, ask for repo page titles | reply from tool `read_wiki_structure`, 3 titles ([j6-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j6-8.png)) | reply shows the MCP tool call and the titles | [j6-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-006-5.png) |
| 6 | Remove the MCP, reload | "Remove MCP?" confirm; gone after reload ([j6-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j6-10.png), [j6-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j6-11.png)) | card gone, still gone after reload | [j6-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-006-6.png) |

Docs vs observed: TMS 1950 expects a Save click; old app saves on attach. TMS 1951 (nested agent with MCP) is not part of this journey.
Control: tool call missing at step 5 → run the tool in the MCP's Test settings (J2) / `mcp_sync_tools`.
