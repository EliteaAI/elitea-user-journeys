# UJ-MCP-001 — Connect a remote MCP server and load its tools: latest run

**KNOWN** · run `12160723` · published 2026-12-16 07:25 UTC · factory · round · demo.elitea.ai · journey verdict **PASS (KNOWN D1, Low)** · old app **WORKS** · priority 1

Journey: [UJ-MCP-001](../../journeys/mcp/UJ-MCP-001-connect-remote-mcp.md) · spec: [UJ-MCP-001-connect-remote-mcp.js](../../specs/mcp/journeys/UJ-MCP-001-connect-remote-mcp.js) · report: [2026-12-15-factory.md](../../reports/mcp/2026-12-15-factory.md) · [history](../../history/mcp/UJ-MCP-001.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-001-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-001-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Choose a unique name

- ✔ name chosen → "QA5-mcp-001-12160723"

![UJ-MCP-001-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-001-0.png)

## Step 1 ✔ MCPs → New MCP → Remote → Remote MCP

- ✔ the form shows name and URL fields → "https://demo.elitea.ai/app/mcps/create"
- ✔ Load Tools is disabled and Tools is 0/0 → "TOOLS 0/0"

![UJ-MCP-001-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-001-1.png)

## Step 2 ✔ Type name and URL

- ✔ Load Tools becomes enabled → "enabled"

![UJ-MCP-001-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-001-2.png)

## Step 3 ✘ Click Load Tools

- ✔ Tools counter is 3/3 → "TOOLS 3/3"
- ✔ the three tool names are listed → "ask/read contents/read structure"
- ✘ connection status "Connected!" is shown after loading `[D1]` → "status badge count: 0"

![UJ-MCP-001-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-001-3.png)
![UJ-MCP-001-3-tools.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-001-3-tools.png)

## Step 4 ✔ Deselect a tool

- ✔ counter is 2/3 → "TOOLS 2/3"

![UJ-MCP-001-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-001-4.png)

## Step 5 ✔ Select it again

- ✔ counter is 3/3 → "TOOLS 3/3"

![UJ-MCP-001-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-001-5.png)

## Step 6 ✔ Save

- ✔ the saved MCP opens with its name → "QA5-mcp-001-12160723"
- ✔ connection status "Connected!" is shown on the saved MCP → "status shown"
- ✔ Tools is 3/3 after save → "TOOLS 3/3"

![UJ-MCP-001-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-001-6.png)

