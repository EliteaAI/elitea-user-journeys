---
id: "UJ-MCP-007"
title: "Call a remote MCP from a pipeline MCP node"
priority: "2"
area: "mcp"
feature: "mcps"
round_journey: "J7"
spec: "specs/mcp/journeys/UJ-MCP-007-pipeline-mcp-node.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "2"
written: "2026-12-15 factory"
report: "reports/mcp/2026-12-15-factory.md"
---

# UJ-MCP-007 — Call a remote MCP from a pipeline MCP node

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | UJ-MCP-007 |
| Old app path | Call a remote MCP from a pipeline MCP node |
| Old TMS / auto cases | 2 |
| NG app equivalent | planned |
| Spec | [`UJ-MCP-007-pipeline-mcp-node.js`](../../specs/mcp/journeys/UJ-MCP-007-pipeline-mcp-node.js) · `./run.sh UJ-MCP-007` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-007 evidence](../../evidence/mcp/UJ-MCP-007.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Server: `https://mcp.deepwiki.com/mcp`. The MCP and the pipeline (one LLM node "Greet") are API fixtures (preconditions); adding the node, picking, mapping, saving, running and changing the tool are UI.

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed an MCP and a pipeline (API) | `QA5-mcp-007-old`, `qa5-pipe-007-old` | fixtures exist | [j7-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-007-0.png) |
| 1 | Open the pipeline, Node → MCP | node "MCP 1" added, panel asks to select an MCP ([j7-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j7-4.png)) | node "MCP_1" added, "Not configured" until an MCP is picked | [j7-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-007-1.png) |
| 2 | Pick the MCP in the node | picker lists project MCPs; Tool field appears ([j7-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j7-6.png)) | node shows the MCP name; Tool field appears | [j7-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-007-2.png) |
| 3 | Choose the tool `read_wiki_structure` | three tools offered; card shows "MCP › tool" ([j7-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j7-7.png), [j7-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j7-8.png)) | same three tools; card shows "MCP › read_wiki_structure"; no admission warning | [j7-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-007-3.png) |
| 4 | Make it the entrypoint, set `repoName: facebook/react` in the node YAML, Save | saved; MCP auto-attached ([j7-15.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j7-15.png)) | saved, Save disabled | [j7-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-007-4.png) |
| 5 | Reload | node still there with MCP and tool | card keeps "MCP › read_wiki_structure"; MCP listed in Tools | [j7-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-007-5.png) |
| 6 | Test Pipeline: send "go" | reply shows tool call `read_wiki_structure (MCP1)` and page titles ([j7-17.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j7-17.png)) | the run shows the MCP tool call and the repository page titles | [j7-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-007-6.png) |
| 7 | Change the node's tool to `read_wiki_contents` | card shows "MCP › read_wiki_contents" ([j7-18.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j7-18.png)) | card shows the new tool | `evidence/j7-7.png` |

Docs vs observed: old node has no input-mapping field (YAML only); TMS 1954/1955 have no case file. ⚠ new: the node picker shows a "disconnected, log in" hint for a no-login MCP (as in J6).
Control: tool call missing at step 6 → run the tool in the MCP's Test settings (J2, known D1) / `mcp_sync_tools`.
