# UJ-MCP-006 — Give an agent the tools of a remote MCP: latest run

**Corresponds to Old app** · run `12160839` · published 2026-12-16 08:42 UTC · factory · round · demo.elitea.ai · journey verdict **PASS** · old app **WORKS** · priority 1

Journey: [UJ-MCP-006](../../journeys/mcp/UJ-MCP-006-agent-uses-remote-mcp.md) · spec: [UJ-MCP-006-agent-uses-remote-mcp.js](../../specs/mcp/journeys/UJ-MCP-006-agent-uses-remote-mcp.js) · report: [2026-12-15-factory.md](../../reports/mcp/2026-12-15-factory.md) · [history](../../history/mcp/UJ-MCP-006.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-006-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-006-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed an MCP and an agent (API)

- ✔ fixtures exist → "mcp 22, agent 29"

![UJ-MCP-006-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-006-0.png)

## Step 1 ✔ Open the agent: Tools section with its four tabs

- ✔ tab Toolkit is visible → "Toolkit"
- ✔ tab MCP is visible → "MCP"
- ✔ tab Agent is visible → "Agent"
- ✔ tab Pipeline is visible → "Pipeline"
- ✔ no MCP is attached yet → "no card"

![UJ-MCP-006-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-006-1.png)

## Step 2 ✔ Attach the MCP from the MCP tab

- ✔ the MCP card shows the MCP name → "QA5-mcp-006-12160839"

![UJ-MCP-006-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-006-2.png)

## Step 3 ✔ Show its tools, then save the agent

- ✔ the three tools are listed → "ask / read contents / read structure"
- ✔ Save is disabled when nothing is pending → "saved"

![UJ-MCP-006-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-006-3.png)
![UJ-MCP-006-3-tools.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-006-3-tools.png)

## Step 4 ✔ Reload: the MCP is still attached

- ✔ the MCP card is still there → "QA5-mcp-006-12160839"

![UJ-MCP-006-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-006-4.png)

## Step 5 ✔ Chat with the agent: it calls the MCP tool

- ✔ the reply names the MCP tool that was called → "Elitea\nGoal: List the first 3 documentation page titles from the GitHub repository facebook/react using the MCP tool. · Done when: 1 check\nWorked for <1s\nMCP ca"
- ✔ the reply lists page titles of the repository → "React Repository Overview  \nRepository Structure and Packages  \nFeature Flags System"

![UJ-MCP-006-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-006-5.png)
![UJ-MCP-006-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-006-5-reply.png)

## Step 6 ✔ Remove the MCP from the agent

- ✔ the MCP card is gone → "no card"
- ✔ after reload no MCP is attached → "no card"

![UJ-MCP-006-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-006-6.png)

