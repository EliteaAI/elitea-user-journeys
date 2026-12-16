# UJ-MCP-007 — Call a remote MCP from a pipeline MCP node: latest run

**FAIL** · run `12160858` · published 2026-12-16 09:06 UTC · factory · round · demo.elitea.ai · journey verdict **** · old app **WORKS** · priority 2

Journey: [UJ-MCP-007](../../journeys/mcp/UJ-MCP-007-pipeline-mcp-node.md) · spec: [UJ-MCP-007-pipeline-mcp-node.js](../../specs/mcp/journeys/UJ-MCP-007-pipeline-mcp-node.js) · report: [2026-12-15-factory.md](../../reports/mcp/2026-12-15-factory.md) · [history](../../history/mcp/UJ-MCP-007.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-007-FAIL.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-007-FAIL.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed an MCP and a pipeline (API)

- ✔ fixtures exist → "mcp 26, pipeline 33"

![UJ-MCP-007-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-007-0.png)

## Step 1 ✔ Open the pipeline and add an MCP node

- ✔ exactly one MCP node was added → "one node"
- ✔ the MCP node is on the canvas, not configured → "MCP_1"
- ✔ the node panel asks for an MCP → "picker"

![UJ-MCP-007-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-007-1.png)

## Step 2 ✔ Pick the MCP in the node

- ✔ the node panel shows the MCP name → "QA5-mcp-007-12160858"
- ✔ a Tool field appears → "Tool"

![UJ-MCP-007-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-007-2.png)

## Step 3 ✔ Choose the tool read_wiki_structure

- ✔ tool ask_wiki_question is offered → "ask_wiki_question"
- ✔ tool read_wiki_contents is offered → "read_wiki_contents"
- ✔ tool read_wiki_structure is offered → "read_wiki_structure"
- ✔ the card shows MCP › tool → "MCP_1 MCP QA5-mcp-007-12160858 › read_wiki_structure Input Output"
- ✔ no admission warning is left → "none"

![UJ-MCP-007-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-007-3.png)
![UJ-MCP-007-3-node.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-007-3-node.png)

## Step 4 ✔ Make it the entrypoint, map the input in YAML, save

- ✔ the node is the entrypoint → "Entrypoint"
- ✔ Save is enabled → "enabled"
- ✔ Save is disabled after saving → "saved"

![UJ-MCP-007-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-007-4.png)

## Step 5 ✘ Reload: the node and the attached MCP are kept

- ✘ the card keeps the MCP and the tool → "MCP_1 MCP Entrypoint"
- ✔ the MCP is listed in the pipeline Tools → "TOOLS QA5-mcp-007-12160858 Show tools Used by MCP_1 INTERNAL TOOLS Attachments"

![UJ-MCP-007-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-007-5.png)

## Step 6 ✘ Test Pipeline: the run calls the MCP tool

- ✘ the run shows the MCP tool call → "QA5-pipe-007-12160858\nFinal Pipeline State JSON (2 keys)\nTree\nRaw JSON\nShow internal keys\nCopy JSON\noutput\ndict\n{\"result\":\"Available pages for facebook/react:\\n"
- ✔ the run lists page titles of the repository → "l\\n  - 3.5 React Native Renderer (Fabric)\\n  - 3.6 View Transitions and Gesture Scheduling\\n- 4 React Compiler\\n  - 4.1 Compiler Pipeline and HIR\\n  - 4.2 Compi"

![UJ-MCP-007-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-007-6.png)
![UJ-MCP-007-6-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-007-6-run.png)

## Step 7 ✘ Change the node tool to read_wiki_contents

- ✘ spec ran to the end (no exception) → "locator.click: Timeout 30000ms exceeded."
- error: locator.click: Timeout 30000ms exceeded.

![UJ-MCP-007-7-error.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-007-7-error.png)

