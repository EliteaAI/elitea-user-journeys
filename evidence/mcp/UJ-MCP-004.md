# UJ-MCP-004 — Connect to the server and discover its tools: latest run

**KNOWN** · run `12161358` · published 2026-12-16 16:43 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-MCP-004](../../journeys/mcp/UJ-MCP-004-connect-discover-tools.md) · spec: [UJ-MCP-004-connect-discover-tools.js](../../specs/mcp/journeys/UJ-MCP-004-connect-discover-tools.js) · report: [2026-12-15-bhargavipatel22.md](../../reports/mcp/2026-12-15-bhargavipatel22.md) · [history](../../history/mcp/UJ-MCP-004.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-004-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-011-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **#3952** reproduced · **#3953** reproduced · **#3954** reproduced

## Step 0 ✔ Seed fixtures (API): a reachable and an unresolvable Remote MCP


![UJ-MCP-004-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-011-0.png)

## Step 1 ✘ Load Tools: empty state, tools appear, status Connected, Raw JSON (1933)

- ✘ before loading the Tools section says "No tools to display for now" `[#3954]` → "0/2 | s\n\nEnter scopes separated by commas or spaces\n\nVerify TLS Certificates\nTimeout\nURL\n *\nTOOLS 0/2\nResolve-library-id\nQuery-docs\nLoad Tools\nTEST SETTINGS\nTool\nNone"
- ✘ the status before loading is "Not Connected" with a Login button `[#3954]` → "Connected"
- ✔ Load Tools finds 2 tools, both selected (2/2) → "2/2"
- ✔ both tool names show as chips → "chips"
- ✔ status becomes Connected → "Connected"
- ✘ Raw JSON has available_mcp_tools objects with label, value and args_schema `[#3953]` → "keys: name,settings,cache_ttl,enable_caching,selected_tools,ssl_verify,timeout,url,available_mcp_tools,available_mcp_tool_schemas"
- ✔ Raw JSON selected_tools lists both tools → "selected"

![UJ-MCP-004-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-011-1.png)

## Step 2 ✘ Load Tools on an unresolvable URL: DNS error toast, status stays Not Connected (1934)

- ✘ the toast says "Failed to sync MCP tools: DNS resolution failed. Please check the server hostname in the URL." `[#3954]` → "Could not load the tools of this MCP server: MCP tool discovery failed"
- ✔ status stays "Not Connected" → "Not Connected"

![UJ-MCP-004-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-011-2.png)

## Step 3 ✔ Deselect a tool, save, reload, then select it again (1935)

- ✔ start: 2/2 selected → "2/2"
- ✔ after the click the counter is 1/2 → "1/2"
- ✔ after save and reload the tool is still deselected (1/2) → "1/2"
- ✔ after re-selecting, saving and reloading it is 2/2 again → "2/2"

![UJ-MCP-004-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-011-3.png)

## Step 4 ✔ Connection status in the list and on the detail page (1936)

- ℹ list status words (dev shows none; TMS 1936 expects "Disconnected" badges) → "none"
- ✔ detail page shows "Not Connected" and a Login button → "detail"
- ℹ Login flow (1936 steps 5-7) → "NOT RUN here: needs an OAuth MCP and a manual authorise, covered by J10"

![UJ-MCP-004-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-011-4.png)

## Step 5 ✔ Status is accurate after a reload (0728, UI half)

- ✔ a connected MCP is still Connected after a page reload → "Connected"
- ℹ 0728 steps 3-4, 9, 11-12 (disconnect/reconnect, rapid toggling, agent section, chat) → "NOT RUN: no Disconnect control on a no-auth MCP; agent/chat part needs a callable tool (J8)"

![UJ-MCP-004-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-011-5.png)

## Step 6 ✘ Max Tool Description Length: field exists, accepts 240, persists, clears (3183, 3184, 3185, 3189)

- ✘ the form has a "Max Tool Description Length" field, empty by default `[#3952]` → "field not on the form"
- ℹ 3183/3184/3185/3189 effect on tool descriptions → "NOT RUN: the cap applies when an agent/chat discovers tools (Load Tools list is not capped on dev); needs an agent chat reciting descriptions"

![UJ-MCP-004-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-011-6.png)

