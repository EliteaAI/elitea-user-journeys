# UJ-MCP-016 — An agent asks me to authorize an MCP and names the right toolkit: latest run

**KNOWN** · run `12161449` · published 2026-12-16 16:43 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-MCP-016](../../journeys/mcp/UJ-MCP-016-authorize-mcp-names-toolkit.md) · spec: [UJ-MCP-016-authorize-mcp-names-toolkit.js](../../specs/mcp/journeys/UJ-MCP-016-authorize-mcp-names-toolkit.js) · report: [2026-12-15-bhargavipatel22.md](../../reports/mcp/2026-12-15-bhargavipatel22.md) · [history](../../history/mcp/UJ-MCP-016.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-016-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **#3949** reproduced · **#3959** reproduced · **#3960** reproduced

## Step 0 ✔ Seed fixtures (API): 2 OAuth MCPs, agent with 1 MCP, agent with 2 MCPs, nested agent and orchestrator


![UJ-MCP-016-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-0.png)

## Step 1 ✘ 2744: agent with one unauthorized Remote MCP: Tools shows Log in; chat names the toolkit

- ✔ the MCP is listed in Tools → "QA5-J9-gh-one-12161449"
- ✘ it has a Log in button (not authorised) `[#3959]` → "Log in buttons=0"
- ✔ a "Toolkit Authorization Required" card appears → "⚠️ Toolkit Authorization Required Authorization is required for toolkit \"QA5-J9-gh-one-12161449\". Authorize now or skip it for this run? Authorization details ▸ Authorize Skip"
- ✔ the card names the toolkit → "⚠️ Toolkit Authorization Required Authorization is required for toolkit \"QA5-J9-gh-one-12161449\". Authorize now or skip it for this run? Authorization details ▸ Authorize Skip"
- ✔ the card has Authorize and Skip → "\". Authorize now or skip it for this run? Authorization details ▸ Authorize Skip"
- ✔ the card has an "Authorization details" panel → "⚠️ Toolkit Authorization Required Authorization is required for toolkit \"QA5-J9-gh-one-12161449\". Authorize now or skip it for this run? Authorization details ▸ Authorize Skip"
- ✔ details show the toolkit server → "⚠️ Toolkit Authorization Required Authorization is required for toolkit \"QA5-J9-gh-one-12161449\". Authorize now or skip it for this run? Authorization details ▾ Toolkit server: https://api.githubcopilot.com/mcp Resource metadata: https://api.githubcopilot.com/.well-known/oauth-protected-resource/
- ✔ details show the authorization server → "⚠️ Toolkit Authorization Required Authorization is required for toolkit \"QA5-J9-gh-one-12161449\". Authorize now or skip it for this run? Authorization details ▾ Toolkit server: https://api.githubcopilot.com/mcp Resource metadata: https://api.githubcopilot.com/.well-known/oauth-protected-resource/
- ✘ details show the scopes `[#3949]` → "⚠️ Toolkit Authorization Required Authorization is required for toolkit \"QA5-J9-gh-one-12161449\". Authorize now or skip it for this run? Authorization details ▾ Toolkit server: https://api.githubcopilot.com/mcp Resource metadata: https://api.githubcopilot.com/.well-known/oauth-protected-resource/
- ℹ Local MCP and Preconfigured MCP halves of 2744 (steps 6-7) → "NOT RUN: Local MCP client not set up yet"

![UJ-MCP-016-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-1.png)
![UJ-MCP-016-1-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-1-card.png)
![UJ-MCP-016-1-details.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-1-details.png)
![UJ-MCP-016-1-tools.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-1-tools.png)

## Step 2 ✘ 2745: agent with 2 unauthorized MCPs: each message names its own toolkit

- ✘ both MCPs are listed with Log in `[#3959]` → "Log in buttons=0"
- ✘ the card names one of the agent's MCPs `[#3960]` → "QA5-J9-agent-multi-12161449 Worked for <1s The model returned an incomplete or invalid response. Try again or select another model. Report repeated failures to an administrator. MODEL_RESPONSE_INVALID"
- ✔ the card does not name an MCP the agent does not have → ""
- ℹ 2745 second/third MCP prompts (steps 6-9): a second prompt cannot be aimed at a named MCP here: both MCPs hit the same server; third is a Local MCP → "NOT RUN for the 3rd (Local MCP)"

![UJ-MCP-016-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-2.png)
![UJ-MCP-016-2-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-2-card.png)
![UJ-MCP-016-2-tools.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-2-tools.png)

## Step 3 ✔ 2746: agent added in the Chat page: the card names the toolkit

- ✔ chat shows the Authorization card → "⚠️ Toolkit Authorization Required Authorization is required for toolkit \"QA5-J9-gh-one-12161449\". Authorize now or skip it for this run? Authorization details ▸ Authorize Skip"
- ✔ chat card names the toolkit → "⚠️ Toolkit Authorization Required Authorization is required for toolkit \"QA5-J9-gh-one-12161449\". Authorize now or skip it for this run? Authorization details ▸ Authorize Skip"
- ✔ chat card is readable: has Authorize and Skip → "\". Authorize now or skip it for this run? Authorization details ▸ Authorize Skip"

![UJ-MCP-016-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-3.png)
![UJ-MCP-016-3-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-3-card.png)

## Step 4 ✘ 2747: nested agent called from the orchestrator on the Agent page: the card names the nested MCP

- ✔ the nested agent is listed in Tools → "QA5-J9-nested-12161449"
- ✘ the nested agent is not refused for a missing delegation approval (dev shows the card at once) `[#3960]` → "Delegation refused / DELEGATION_GRANT_MISSING"
- ✔ the card appears for the nested agent's MCP → "⚠️ Toolkit Authorization Required Authorization is required for toolkit \"QA5-J9-gh-one-12161449\". Authorize now or skip it for this run? Authorization details ▸ Authorize Skip"
- ✔ the card names the nested agent's toolkit → "⚠️ Toolkit Authorization Required Authorization is required for toolkit \"QA5-J9-gh-one-12161449\". Authorize now or skip it for this run? Authorization details ▸ Authorize Skip"

![UJ-MCP-016-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-4.png)
![UJ-MCP-016-4-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-4-card.png)

## Step 5 ✔ 2748: orchestrator added in the Chat page: the card names the nested MCP

- ✔ the nested agent is not refused for a missing delegation approval (dev shows the card at once) `[#3960]` → "no refusal"
- ✔ chat shows the Authorization card for the nested MCP → "⚠️ Toolkit Authorization Required Authorization is required for toolkit \"QA5-J9-gh-one-12161449\". Authorize now or skip it for this run? Authorization details ▸ Authorize Skip"
- ✔ chat card names the nested agent's toolkit → "⚠️ Toolkit Authorization Required Authorization is required for toolkit \"QA5-J9-gh-one-12161449\". Authorize now or skip it for this run? Authorization details ▸ Authorize Skip"

![UJ-MCP-016-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-5.png)
![UJ-MCP-016-5-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-016-5-card.png)

