# UJ-MCP-017 — Log in and out of an OAuth MCP from its page; the status stays accurate: latest run

**KNOWN** · run `12161446` · published 2026-12-16 16:43 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **FAIL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-MCP-017](../../journeys/mcp/UJ-MCP-017-mcp-login-logout-oauth.md) · spec: [UJ-MCP-017-mcp-login-logout-oauth.js](../../specs/mcp/journeys/UJ-MCP-017-mcp-login-logout-oauth.js) · report: [2026-12-15-bhargavipatel22.md](../../reports/mcp/2026-12-15-bhargavipatel22.md) · [history](../../history/mcp/UJ-MCP-017.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-017-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-017-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **#3949** reproduced

## Step 0 ✔ Seed fixture (API): an OAuth Remote MCP with client id and git_secret


![UJ-MCP-017-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-017-0.png)

## Step 1 ✔ Open the MCP before logging in: status Not Connected with a Login button (3836, 3834, 3838)

- ✔ status reads Not Connected → "Not Connected"
- ✔ a Login button is visible and no Logout button → "Login/Logout"

![UJ-MCP-017-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-017-1.png)

## Step 2 ✘ Click Login, authorise (grant reused), status becomes Connected with Logout (3836, 3838)

- ℹ dev goes straight to GitHub on Login; NG first shows an MCP Authorization dialog → "MCP Authorization\nThis MCP server requires OAuth authorization to access its tools. This server requires a pre-registered OAuth application. Please provide your client credentials.\nServer: https://api"
- ℹ #3949: token exchange answered 5xx (dev: 200) → "[{\"at\":\"091727\",\"status\":502,\"url\":\"/api/v2/elitea_core/mcp_oauth_proxy/20\"}]"
- ✘ after Login and authorise the status is Connected `[#3949]` → "not-connected | Token exchange failed"
- ✘ a Logout button replaces Login `[#3949]` → "Logout visible: false"

![UJ-MCP-017-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-017-2.png)
![UJ-MCP-017-2-after-login.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-017-2-after-login.png)

## Step 3 ✘ Reload: status stays accurate (3834, TMS 0728)

- ✔ status after reload equals status before reload → "not-connected -> not-connected"
- ✘ after reload the MCP is still Connected `[#3949]` → "not-connected"

![UJ-MCP-017-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-017-3.png)

## Step 4 ✘ Click Logout and confirm: Login comes back, status Not Connected (2219, 3832, 3834, 3838)

- ℹ Logout not reachable on NG: the login in step 2 never completed (#3949), so logout cannot be exercised → "not-connected"
- ✘ a Logout button is available to click `[#3949]` → "Logout visible: false"

![UJ-MCP-017-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-017-4.png)

## Step 5 ✔ List page shows no connection badge; status only on the detail page (3834 steps 2-3, 6, 8)

- ℹ list text near the MCP card (dev list has no Connected / Not Connected badge) → "MCPs\nQA5-J10-oauth-12161446\nmcp\nQA5-J8-ctx2-12161443\nmcp\nQA5-J8-ctx-12161443\nmcp\nQA5-J10-oauth-12161438\nmcp\nQA5-J12-ctx-12161436\nmcp\nQA5-J9-gh-two-12161433\nmcp\nQA5-J9-gh-one-12161433\nmcp\nQA5-J9-gh-two-12161430\nmcp\nQA5-J9-gh-one-12161430\nmcp\nQA5-J8-ctx-ng\nmcp\nQA5-J5-slow-1216142
- ✔ list has no Connected / Not Connected badge, same as dev → "no badge"

![UJ-MCP-017-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-017-5.png)

