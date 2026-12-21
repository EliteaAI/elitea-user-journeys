# UJ-MCP-012 — Add an MCP node to a pipeline: MCP, tool, input mapping, change tool, run: latest run

**FAIL** · run `12161517` · published 2026-12-16 16:43 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **FAIL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-MCP-012](../../journeys/mcp/UJ-MCP-012-add-mcp-node-to-pipeline.md) · spec: [UJ-MCP-012-add-mcp-node-to-pipeline.js](../../specs/mcp/journeys/UJ-MCP-012-add-mcp-node-to-pipeline.js) · report: [2026-12-15-bhargavipatel22.md](../../reports/mcp/2026-12-15-bhargavipatel22.md) · [history](../../history/mcp/UJ-MCP-012.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-012-FAIL.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-FAIL.webm) (download; GitHub doesn't play release videos inline)

Known defects: **#3783** reproduced · **minor-save-needs-entry-point** reproduced

## Step 0 ✔ Seed fixtures: a Remote MCP with tools loaded (UI), an empty pipeline (API)


![UJ-MCP-012-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-0.png)

## Step 1 ✔ Open the pipeline, add an MCP node, open the picker (1955 steps 1-4)

- ✔ before the node, TOOLS has no attached MCP → "TOOLS | Tools you select in nodes will appear here. | INTERNAL TOOLS | Attachments | WELCOME MESSAGE | CHAT STARTERS | + Starter | TRIGGERS & SCHEDULES | An ext"
- ✔ an MCP node is added: it shows "Not configured" or an empty MCP field → "P | Project: | Private | Chats | Today | 3 needs you | Schedule: QA5-pj12-sched-12151512 | Finished, unread | QA5-J8-parent-12161509 | Finished | QA5-J8-agent-12161509 | Finished | QA5-J8-agent-121615"
- ✔ the picker has a search box, "Create new" and the project MCPs (nothing attached first) → "P | Project: | Private | Chats | Today | 3 needs you | Schedule: QA5-pj12-sched-12151512 | Finished, unread | QA5-J8-parent-12161509 | Finished | QA5-J8-agent-12161509 | Finished | QA5-J8-agent-12161509 | Finished | Sche"

![UJ-MCP-012-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-1.png)
![UJ-MCP-012-1-picker.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-1-picker.png)

## Step 2 ✔ Search, pick the MCP: it is the node value and appears in TOOLS (1955 steps 5-8, 2037 4-6)

- ✔ searching "QA5-J12" leaves only matching MCPs → "matches: 5"
- ✔ the MCP is the node's selected value → "P | Project: | Private | Chats | Today | 3 needs you | Schedule: QA5-pj12-sched-12151512 | Finished, unread | QA5-J8-parent-12161509 | Finished | QA5-J8-agent-12161509 | Finished | QA5-J8-agent-121615"
- ✔ the MCP appears in the left TOOLS section without any "+ MCP" click (auto-attach) → "TOOLS | QA5-J12-ctx-12161517 | Show tools | Used by | MCP_1 | INTERNAL TOOLS | Attachments | WELCOME MESSAGE | CHAT STARTERS | + Starter | TRIGGERS & SCHEDULES | An external system can start this pipeline version by calling this URL with its secret. | This pip"
- ✔ the TOOLS card says "Used by MCP 1" `[#3783]` → "TOOLS | QA5-J12-ctx-12161517 | Show tools | Used by | MCP_1 | INTERNAL TOOLS | Attachments | WELCOME MESSAGE | CHAT STARTERS | + Starter | TRIGGERS & SCHEDULES | An external system can start this pipeline version by calling this URL with its secret. | This pip"

![UJ-MCP-012-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-2.png)
![UJ-MCP-012-2-picked.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-2-picked.png)

## Step 3 ✘ Select a tool: INPUT MAPPING shows one block per parameter (2037 steps 7-8, 1953)

- ✔ the node card shows <MCP> > resolve-library-id → "P | Project: | Private | Chats | Today | 3 needs you | Schedule: QA5-pj12-sched-12151512 | Finished, unread | QA5-J8-parent-12161509 | Finished | QA5-J8-agent-12161509 | Finished | QA5-J8-agent-121615"
- ✘ INPUT MAPPING lists the tool parameters (LIBRARYNAME, QUERY), each with Type and Value `[#3783]` → "BASIC | MCP | QA5-J12-ctx-12161517 | The QA5-J12-ctx-12161517 server is disconnected. Log in to use it. | Tool | Tool | resolve-library-id | ADVANCED | Make Entrypoint | J12 · step 3: Select a tool: INPUT MAPPING shows one block per parameter (2037 steps 7-8, 1953)"
- ✘ the YAML node has tool, toolkit_name and a non-empty input_mapping `[#3783]` → "nodes:\n  - id: MCP_1\n    type: mcp\n    input: []\n    input_mapping: {}\n    output: []\n    structured_output: false\n    tool: resolve-library-id\n    toolkit_name: QA5-J12-ctx-12161517\n    transition: END\nname: QA5 J12\n\n"

![UJ-MCP-012-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-3.png)
![UJ-MCP-012-3-tool.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-3-tool.png)

## Step 4 ✘ Fill a mapping and change a Fixed parameter to Variable `input` (2037 steps 8-10)

- ✘ there are Value fields to fill (one per parameter) `[#3783]` → "value fields: 0"

![UJ-MCP-012-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-4.png)
![UJ-MCP-012-4-mapping.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-4-mapping.png)

## Step 5 ✘ Change the tool: the mapping follows the new tool (1954 steps 5-8)

- ✔ the Tool field now shows query-docs → "BASIC | MCP | QA5-J12-ctx-12161517 | The QA5-J12-ctx-12161517 server is disconnected. Log in to use it. | Tool | Tool | query-docs | ADVANCED | Make Entrypoint | J12 · step 5: Change the tool: the mapping follows the new tool (1954 steps 5-8)"
- ✘ INPUT MAPPING now lists the new tool's parameters (LIBRARYID, QUERY) `[#3783]` → "BASIC | MCP | QA5-J12-ctx-12161517 | The QA5-J12-ctx-12161517 server is disconnected. Log in to use it. | Tool | Tool | query-docs | ADVANCED | Make Entrypoint | J12 · step 5: Change the tool: the mapping follows the new tool (1954 steps 5-8)"

![UJ-MCP-012-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-5.png)
![UJ-MCP-012-5-changed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-5-changed.png)

## Step 6 ✘ Save, reload: MCP, tool and mapping persist; TOOLS still lists the MCP (2037 11-13, 1954 9-11, 1955 9)

- ✘ Save is enabled after configuring the node, without setting an entry point first (dev saves it) `[minor-save-needs-entry-point]` → "enabled=false"
- ✔ after reload the node still has the MCP and tool query-docs → "BASIC | MCP | QA5-J12-ctx-12161517 | The QA5-J12-ctx-12161517 server is disconnected. Log in to use it. | Tool | Tool | query-docs | ADVANCED | Entrypoint"
- ✔ TOOLS still lists the MCP → "TOOLS | QA5-J12-ctx-12161517 | Show tools | Used by | MCP_1 | INTERNAL TOOLS | Attachments | WELCOME MESSAGE | CHAT STARTERS | + Starter | TRIGGERS & SCHEDULES | An external system can start this pipeline version by calling this URL with its secret. | This pip"
- ✔ TOOLS says "Used by MCP 1" and offers "Show tools" `[#3783]` → "TOOLS | QA5-J12-ctx-12161517 | Show tools | Used by | MCP_1 | INTERNAL TOOLS | Attachments | WELCOME MESSAGE | CHAT STARTERS | + Starter | TRIGGERS & SCHEDULES | An external system can start this pipeline version by calling this URL with its secret. | This pip"
- ✘ the saved YAML keeps input_mapping with the parameters `[#3783]` → "nodes:\n  - id: MCP_1\n    type: mcp\n    input: []\n    input_mapping: {}\n    output: []\n    structured_output: false\n    tool: query-docs\n    toolkit_name: QA5-J12-ctx-12161517\n    transition: END\nname: QA5 J12\n\n"

![UJ-MCP-012-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-6.png)
![UJ-MCP-012-6-reloaded.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-6-reloaded.png)

## Step 7 ✘ Run the pipeline: the MCP tool is called and its output comes back (2037 14-15; no case file: run, output reaches next node)

- ✔ Test Pipeline opens a chat to send a message to → "chat open"
- ✘ the thinking steps show the MCP tool call (query-docs) → " | less than a minute ago | QA5-J12-pipe-12161517 | Request refused | The execution input is invalid. | INVALID_INPUT | Details for support | less than a minute ago | Runs (1) | Claude Haiku 5.5 | J12 · step 7: Run the pipeline: the MCP tool is called and its "
- ✘ the MCP node returns its output (documentation text) and the run has no error `[#3783]` → " | less than a minute ago | QA5-J12-pipe-12161517 | Request refused | The execution input is invalid. | INVALID_INPUT | Details for support | less than a minute ago | Runs (1) | Claude Haiku 5.5 | J12 · step 7: Run the pipeline: the MCP tool is called and its output comes back (2037 14-15; no case 

![UJ-MCP-012-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-7.png)
![UJ-MCP-012-7-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-019-7-run.png)

