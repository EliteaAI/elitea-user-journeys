# UJ-MCP-018 — Log out of an MCP from chat or agent chat without breaking other toolkits or the conversation: latest run

**KNOWN** · run `12161717` · published 2026-12-16 16:43 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-MCP-018](../../journeys/mcp/UJ-MCP-018-mcp-logout-chat-agent.md) · spec: [UJ-MCP-018-mcp-logout-chat-agent.js](../../specs/mcp/journeys/UJ-MCP-018-mcp-logout-chat-agent.js) · report: [2026-12-15-bhargavipatel22.md](../../reports/mcp/2026-12-15-bhargavipatel22.md) · [history](../../history/mcp/UJ-MCP-018.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-018-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-018-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **#3949** reproduced · **#3959** reproduced

## Step 0 ✔ Seed fixtures (API): 2 OAuth MCPs, agent with 1 MCP, agent with 2 MCPs


![UJ-MCP-018-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-018-0.png)

## Step 1 ✘ Chat: add the MCP from + > MCPs; participant panel shows its state and Log in (3811, 3830)

- ✔ the MCP is listed as a participant of the chat → "QA5-J11-gh-one-12161717"
- ✘ the participant row says the server is disconnected (dev: "Server is disconnected! Reconnect it to use. Log in.") `[#3959]` → " Context Budget Usage not yet measured — Window: Balanced Skills (0) Applied to every reply here, whichever agent or mod"
- ✘ a Log in control is on the participant row `[#3959]` → "Log in near row"

![UJ-MCP-018-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-018-1.png)

## Step 2 ✔ Chat with the MCP logged out: asking for a tool gives the authorization card, no tool result (2227, 3809)

- ✔ a "Toolkit Authorization Required" card appears → "⚠️ Toolkit Authorization Required Authorization is required for toolkit \"QA5-J11-gh-one-12161717\". Authorize now or skip it for this run? Authorization details ▸ Authorize Skip"
- ✔ the card names the toolkit → "⚠️ Toolkit Authorization Required Authorization is required for toolkit \"QA5-J11-gh-one-12161717\". Authorize now or skip it for this run? Authorization details ▸ Authorize Skip"
- ✔ no tool result is shown, only the card → "no repo list"
- ✔ the conversation still answers a plain message after the failed tool call (3809 step 3) → "messages=4"

![UJ-MCP-018-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-018-2.png)

## Step 3 ✘ Chat: Login then Logout of the MCP from the chat (3813, 3815, 2227)

- ✔ Login is offered on the MCP page (the chat row has none, #3959) → "Login visible"
- ✘ after Login and authorise the MCP is Connected `[#3949]` → "Not Connected / Token exchange failed"
- ✘ a Logout button is available `[#3949]` → "Logout visible"

![UJ-MCP-018-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-018-3.png)
![UJ-MCP-018-3-after-login.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-018-3-after-login.png)

## Step 4 ✘ Agent page: the MCP row in Tools has Log in; Logout when connected (3824, 3826, 3828, 3830)

- ✘ the MCP row has a Log in button (dev: yes when logged out) `[#3959]` → "Log in buttons=0"
- ✔ the MCP row shows a state indicator (dev: "mcp server is disconnected") → "state indicator"

![UJ-MCP-018-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-018-4.png)

## Step 5 ✔ Agent in Chat: agent with the MCP picked with #, ask: card names the toolkit (3818, 3820, 3822)

- ✔ agent in chat answers with the authorization card → "⚠️ Toolkit Authorization Required Authorization is required for toolkit \"QA5-J11-gh-one-12161717\". Authorize now or skip it for this run? Authorization details ▸ Authorize Skip"
- ✔ the card names the agent's MCP toolkit → "⚠️ Toolkit Authorization Required Authorization is required for toolkit \"QA5-J11-gh-one-12161717\". Authorize now or skip it for this run? Authorization details ▸ Authorize Skip"
- ✔ the card has Authorize and Skip → "skip it for this run? Authorization details ▸ Authorize Skip"

![UJ-MCP-018-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-018-5.png)

