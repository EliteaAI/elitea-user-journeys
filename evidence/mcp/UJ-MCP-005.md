# UJ-MCP-005 — Recover from an unreachable server: latest run

**Corresponds to Old app** · run `12160814` · published 2026-12-16 08:15 UTC · factory · round · demo.elitea.ai · journey verdict **?** · old app **WORKS** · priority 2

Journey: [UJ-MCP-005](../../journeys/mcp/UJ-MCP-005-recover-unreachable-server.md) · spec: [UJ-MCP-005-recover-unreachable-server.js](../../specs/mcp/journeys/UJ-MCP-005-recover-unreachable-server.js) · report: [2026-12-15-factory.md](../../reports/mcp/2026-12-15-factory.md) · [history](../../history/mcp/UJ-MCP-005.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-005-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-005-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Choose a unique name

- ✔ name chosen → "QA5-mcp-005-12160814"

![UJ-MCP-005-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-005-0.png)

## Step 1 ✔ New Remote MCP with an unreachable URL

- ℹ project switched in storage → {"from": null, "to": "44"}
- ✔ Load Tools is enabled → "enabled"

![UJ-MCP-005-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-005-1.png)

## Step 2 ✔ Load Tools fails with a clear error and no tools

- ✔ an error about the failed tool sync is shown → "P Project: Private Chats Yesterday 28 Previous 7 days 5 Archived Applications Artifacts Marketplace Workshop Agents Pipe"
- ✔ Tools stays 0/0 → "TOOLS 0/0"
- ✔ no tool is listed → "none"

![UJ-MCP-005-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-005-2.png)
![UJ-MCP-005-2-error.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-005-2-error.png)

## Step 3 ✔ Fix the URL and load the tools

- ✔ Tools counter is 3/3 → "TOOLS 3/3"
- ✔ the three tool names are listed → "ask/read contents/read structure"

![UJ-MCP-005-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-005-3.png)
![UJ-MCP-005-3-tools.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-005-3-tools.png)

## Step 4 ✔ Save: the MCP opens connected with its tools

- ✔ the saved MCP opens with its name → "QA5-mcp-005-12160814"
- ✔ connection status "Connected!" is shown → "status shown"
- ✔ Tools is 3/3 after save → "TOOLS 3/3"

![UJ-MCP-005-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-005-4.png)

