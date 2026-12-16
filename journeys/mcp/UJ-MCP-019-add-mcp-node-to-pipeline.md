---
id: "UJ-MCP-019"
title: "Add an MCP node to a pipeline: MCP, tool, input mapping, change tool, run"
priority: "1"
area: "mcp"
feature: "mcps"
round_journey: "J12"
spec: "specs/mcp/journeys/UJ-MCP-019-add-mcp-node-to-pipeline.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1954, 1955, 2037"
written: "2026-12-15 bhargavipatel22"
report: "reports/mcp/2026-12-15-bhargavipatel22.md"
---

# UJ-MCP-019 — Add an MCP node to a pipeline: MCP, tool, input mapping, change tool, run

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Add an MCP node to a pipeline: MCP, tool, input mapping, change tool, run |
| Old app path | Pipeline editor > MCP node, TOOLS, Test Pipeline |
| Old TMS / auto cases | ELITEA-1954, 1955, 2037 |
| NG app equivalent | Pipeline editor > MCP node |
| Spec | [`UJ-MCP-019-add-mcp-node-to-pipeline.js`](../../specs/mcp/journeys/UJ-MCP-019-add-mcp-node-to-pipeline.js) · `./run.sh UJ-MCP-019` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-019 evidence](../../evidence/mcp/UJ-MCP-019.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Dev reference (Context7 MCP): the node picker lists every project MCP with a search box and "Create new". Picking one attaches it under TOOLS ("Used by MCP 1"). Tool offers query-docs / resolve-library-id. INPUT MAPPING shows one Type + Value block per parameter (Fixed, F-String, Variable). Changing the tool swaps the blocks, and Save + reload keep everything. With an entry point set, Test Pipeline calls the tool and returns the docs (`old/j12-dev-*.png`).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed a Remote MCP (tools loaded) and an empty pipeline | fixtures exist | fixtures exist | [j12-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-0.png) |
| 1 | Add an MCP node, open the picker (1955) | node "Not configured"; picker with search, Create new, project MCPs ([j12-dev-picker.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j12-dev-picker.png)) | same | [j12-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-1.png) |
| 2 | Search, pick the MCP; TOOLS shows it (1955, 2037 steps 4-6) | node value set; TOOLS card "Show tools", "Used by MCP 1" ([j12-dev-toolspanel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j12-dev-toolspanel.png)) | same | [j12-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-2.png) |
| 3 | Select a tool; INPUT MAPPING per parameter (2037 steps 7-8) | LIBRARYNAME + QUERY blocks, Type Fixed + Value; YAML `input_mapping` filled ([j12-dev-map2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j12-dev-map2.png)) | same | [j12-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-3.png) |
| 4 | Fill values; change a parameter to Variable `input` (2037 steps 8-10) | Fixed / F-String / Variable; Variable selects `input` ([j12-dev-variable.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j12-dev-variable.png)) | same | [j12-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-4.png) |
| 5 | Change the tool (1954) | blocks switch to LIBRARYID + QUERY ([j12-dev-changed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j12-dev-changed.png)) | same | [j12-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-5.png) |
| 6 | Save, reload, reopen the node (2037 steps 11-13, 1954) | everything persists; TOOLS "Used by MCP 1" ([j12-dev-reloaded.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j12-dev-reloaded.png)) | same | [j12-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-6.png) |
| 7 | Entry point, Test Pipeline, send a message (2037 steps 14-15) | thinking step "<mcp>: query-docs", docs text returned ([j12-dev-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j12-dev-run.png)) | same | [j12-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-7.png) |

Note on the recorded run: verdict FAIL. The run reproduces the known defects. The spec's check "Save is enabled without an entry point" also fails; it is listed under the minor differences below.

#### J12 — TMS cases checked (dev = source of truth)
Cases in plan: 3 (5 rows) · Run: 5 · Same: 0 · Differs: 5 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-1955 | Select an MCP directly in the node (auto-attach) | WORKS | DIFFERS | Picker, search, pick, auto-attach and "Used by MCP 1" match dev. An orange "server is disconnected. Log in to use it" banner shows for a Connected no-auth MCP; there is no input mapping | [#3961](https://github.com/elitea-ng/elitea-platform/issues/3961) (open), [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783) (closed) |
| ELITEA-1954 | Change the MCP and tool on an MCP node | TMS OUTDATED: the picker lists every project MCP, not only attached ones | DIFFERS | The tool change persists, but no input-mapping blocks appear for the new tool | [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783) (closed) |
| ELITEA-2037 | MCP node integration, steps 7-10: input mapping per parameter and type | WORKS | DIFFERS | No INPUT MAPPING blocks after picking a tool; YAML `input_mapping: {}`; the type cannot be changed | [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783) (closed) |
| ELITEA-2037 | MCP node integration, steps 11-13: save and reload | WORKS | DIFFERS | Reload keeps the MCP and the tool; the saved YAML has `input_mapping: {}` | [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783) (closed) |
| ELITEA-2037 | MCP node integration, steps 14-15: run returns the MCP output | WORKS | DIFFERS | The run is refused: "Request refused — The execution input is invalid. INVALID_INPUT"; no MCP call | [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783) (closed) |

Case ids: the former ELITEA-1952 (run) and 1953 (mapping type) are retired into ELITEA-2037 steps 14-15 and 8-10.

#### J12 — Bugs and existing issues
- Filed from this journey: [#3961](https://github.com/elitea-ng/elitea-platform/issues/3961) (open).
- Closed issue still reproduced on 2026-12-16: [#3783](https://github.com/elitea-ng/elitea-platform/issues/3783) (closed) (MCP node input mapping; the fix is not yet on demo.elitea.ai).

#### J12 — Minor differences from dev (not raised as bugs)
1. On a new pipeline, Save stays disabled after the MCP node is configured until "Make Entrypoint" is clicked; dev saves at once and sets the entry point.
