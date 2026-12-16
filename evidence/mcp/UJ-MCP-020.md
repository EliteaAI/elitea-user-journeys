# UJ-MCP-020 — A pipeline run asks me to authorize an MCP and names it: latest run

**KNOWN** · run `12161700` · published 2026-12-16 16:43 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **FAIL** · old app **WORKS** · priority 1

Journey: [UJ-MCP-020](../../journeys/mcp/UJ-MCP-020-pipeline-authorize-mcp-names-toolkit.md) · spec: [UJ-MCP-020-pipeline-authorize-mcp-names-toolkit.js](../../specs/mcp/journeys/UJ-MCP-020-pipeline-authorize-mcp-names-toolkit.js) · report: [2026-12-15-bhargavipatel22.md](../../reports/mcp/2026-12-15-bhargavipatel22.md) · [history](../../history/mcp/UJ-MCP-020.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-020-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-020-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **#3959** reproduced · **#3960** reproduced

## Step 0 ✔ Seed fixtures (API): OAuth MCP, pipeline with an MCP node, agent with the MCP, nested pipelines


![UJ-MCP-020-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-020-0.png)

## Step 1 ✘ 2749 steps 1-5: pipeline page: MCP shows Log in; chat names the toolkit

- ✔ TOOLS lists the MCP → "QA5-J13-gh-12161700"
- ✘ the MCP shows a Log in button (not authorised) `[#3959]` → "Log in buttons=0"
- ✘ the pipeline answers with an authorization card `[#3960]` → "A5-J13-pipe-12161700 This pipeline uses a node type that is not available on this deployment. Open the pipeline to see which node, then remove or replace it. PIPELINE_NODE_TYPE_NOT_AVAILABLE Details for support 3 minutes ago Runs (1) Claude Haiku 5.5"
- ✘ the card names the toolkit `[#3960]` → ""
- ✘ the card has Authorize, Skip and Authorization details `[#3960]` → ""
- ✘ the run step names the MCP authorize call `[#3960]` → "ar Test Get my GitHub repositories 3 minutes ago QA5-J13-pipe-12161700 This pipeline uses a node type that is not available on this deployment. Open the pipeline to see which node, then remove or replace it. PIPELINE_NODE_TYPE_NOT_AVAILABLE Details for support 3 minutes ago Runs (1) Claude Haiku 5.

![UJ-MCP-020-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-020-1.png)
![UJ-MCP-020-1-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-020-1-card.png)
![UJ-MCP-020-1-tools.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-020-1-tools.png)

## Step 2 ✘ 2749 steps 6-11: the same pipeline from the Chat page

- ✘ the chat shows an authorization card `[#3960]` → "e-12161700 This pipeline uses a node type that is not available on this deployment. Open the pipeline to see which node, then remove or replace it. PIPELINE_NODE_TYPE_NOT_AVAILABLE Details for support 3 minutes ago Runs (1) QA5-J13-pipe-12161700 base"
- ✘ the card names the toolkit `[#3960]` → ""
- ✘ the card is readable: Authorize and Skip `[#3960]` → ""

![UJ-MCP-020-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-020-2.png)
![UJ-MCP-020-2-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-020-2-card.png)

## Step 3 ✘ 2749 steps 12-17: nested pipeline on the pipeline page

- ✘ an authorization card appears for the nested agent's MCP `[#3960]` → "Bhargavi Patel Run the main workflow: get my GitHub repositories 1 minute ago QA5-J13-outer-12161700 Delegation refused Agent_1 could not use QA5-J13-gh-12161700 from QA5-J13-inner-12161700. This delegation is not approved. Review delegation Details for support 1 minute ago Runs (1) Claude Haiku 5.
- ✘ the card names the toolkit `[#3960]` → ""
- ✘ the nested context is clear: the run shows inner pipeline > agent `[#3960]` → "ode State End Agent_1 Agent Entrypoint QA5-J13-inner-12161700 {input} Input Output Clear Test Thota Bhargavi Patel Run the main workflow: get my GitHub repositories 1 minute ago QA5-J13-outer-12161700 Delegation refused Agent_1 could not use QA5-J13-gh-12161700 from QA5-J13-inner-12161700. This del

![UJ-MCP-020-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-020-3.png)
![UJ-MCP-020-3-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-020-3-card.png)

## Step 4 ✘ 2749 steps 18-23: nested pipeline from the Chat page

- ✘ the chat shows an authorization card for the nested MCP `[#3960]` → "tel Run the main workflow: get my GitHub repositories 1 minute ago QA5-J13-outer-12161700 Delegation refused Agent_1 could not use QA5-J13-gh-12161700 from QA5-J13-inner-12161700. This delegation is not approved. Review delegation Details for support 1 minute ago Runs (1) QA5-J13-outer-12161700 bas
- ✘ the card names the toolkit `[#3960]` → ""
- ✘ the nested context is clear: the run shows inner pipeline > agent `[#3960]` → "Chats New Chat Thota Bhargavi Patel Run the main workflow: get my GitHub repositories 1 minute ago QA5-J13-outer-12161700 Delegation refused Agent_1 could not use QA5-J13-gh-12161700 from QA5-J13-inner-12161700. This delegation is not approved. Review delegation Details for support 1 minute ago Run

![UJ-MCP-020-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-020-4.png)
![UJ-MCP-020-4-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-020-4-card.png)

## Step 5 ✔ NO CASE FILE (e): authorise, then the pipeline resumes and the MCP tool runs

- ℹ authorise then resume → "NOT RUN: needs a manual GitHub authorise step"

![UJ-MCP-020-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-020-5.png)

