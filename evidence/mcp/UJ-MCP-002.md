# UJ-MCP-002 — Prove a tool in Test settings: latest run

**KNOWN** · run `12160735` · published 2026-12-16 07:37 UTC · factory · round · demo.elitea.ai · journey verdict **?** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-MCP-002](../../journeys/mcp/UJ-MCP-002-prove-tool-test-settings.md) · spec: [UJ-MCP-002-prove-tool-test-settings.js](../../specs/mcp/journeys/UJ-MCP-002-prove-tool-test-settings.js) · report: [2026-12-15-factory.md](../../reports/mcp/2026-12-15-factory.md) · [history](../../history/mcp/UJ-MCP-002.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-002-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-002-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Create and save a remote MCP with 3 tools (precondition, UI)

- ✔ the MCP is saved with 3/3 tools → "TOOLS 3/3"

![UJ-MCP-002-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-002-0.png)

## Step 1 ✔ Open the saved MCP: Test settings panel with a tool list

- ✔ the Test settings panel is shown → "pane visible"
- ✔ the dropdown lists the three tools → "ask/contents/structure"
- ✔ the tool is selected and its parameter repoName is shown → "repoName field"

![UJ-MCP-002-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-002-1.png)

## Step 2 ✘ Run the tool

- ✘ the result lists the repository pages ("Available pages") `[D1]` → "The tool \"read_wiki_structure\" changes data, and this route only runs read-only tools."

![UJ-MCP-002-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-002-2.png)
![UJ-MCP-002-2-result.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-002-2-result.png)

## Step 3 ✘ Copy icons below the result

- ✘ Copy markdown and Copy text icons are visible `[D1]` → "markdown 0, text 0"

![UJ-MCP-002-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-002-3.png)

## Step 4 ✘ Clear the chat

- ✘ a clear-chat control exists after a run `[D1]` → "count 0"

![UJ-MCP-002-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-002-4.png)

## Step 5 ✘ Run history lists the run

- ✘ a history entry for read_wiki_structure with status Success is listed `[D1]` → "https://demo.elitea.ai/app/mcps/all/10"

![UJ-MCP-002-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-002-5.png)
![UJ-MCP-002-5-history.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-002-5-history.png)

