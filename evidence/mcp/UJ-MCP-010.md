# UJ-MCP-010 — Edit a saved Remote MCP and save or discard the changes: latest run

**KNOWN** · run `12161347` · published 2026-12-16 16:43 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-MCP-010](../../journeys/mcp/UJ-MCP-010-edit-remote-mcp.md) · spec: [UJ-MCP-010-edit-remote-mcp.js](../../specs/mcp/journeys/UJ-MCP-010-edit-remote-mcp.js) · report: [2026-12-15-bhargavipatel22.md](../../reports/mcp/2026-12-15-bhargavipatel22.md) · [history](../../history/mcp/UJ-MCP-010.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-010-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **#3951** reproduced

## Step 0 ✔ Seed one Remote MCP (API)


![UJ-MCP-010-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-0.png)

## Step 1 ✔ Change the name, save, see it in header, list and after reload (1925)

- ✔ Save and Discard/Cancel are enabled after the edit → "save=true discard=true"
- ✔ the header shows the new name → "QA5-J3-edit-12161347-r"
- ✔ the list shows the new name → "QA5-J3-edit-12161347-r"
- ✔ the new name persists after reload → "QA5-J3-edit-12161347-r"

![UJ-MCP-010-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-1.png)

## Step 2 ✔ Change the URL, save, reload, see it in the form and in Raw Json (1926)

- ✔ Save is enabled after the URL edit → "enabled"
- ✔ the new URL persists after reload → "https://new-mcp-server.example.com/sse"
- ✔ Raw Json shows the new url → "{ \"name\": \"QA5-J3-edit-12161347\", \"settings\": { \"cache_ttl\": 300, \"enable_caching\": true, \"selected_tools\": [], \"ssl_verify\": true, \"timeout\": 300, \"url\": \"https://new-mcp-server.example.com/sse\" }, \"type\": \"mcp\" }"

![UJ-MCP-010-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-2.png)

## Step 3 ✘ Edit the description in Raw Json, see it in the form and after reload (1927)

- ✔ Raw Json contains "name" → "{ \"name\": \"QA5-J3-edit-12161347\", \"settings\": { \"cache_ttl\": 300, \"enable_caching\": true, \"selected_tools\": [], \"ssl_verify\": true, \"timeout\": 300, \"url\": \"https://mcp.context7.com/mcp\" }, \"type\": \"mcp\" }"
- ✘ Raw Json contains "description" `[#3951]` → "{ \"name\": \"QA5-J3-edit-12161347\", \"settings\": { \"cache_ttl\": 300, \"enable_caching\": true, \"selected_tools\": [], \"ssl_verify\": true, \"timeout\": 300, \"url\": \"https://mcp.context7.com/mcp\" }, \"type\": \"mcp\" }"
- ✔ Raw Json contains "url" → "{ \"name\": \"QA5-J3-edit-12161347\", \"settings\": { \"cache_ttl\": 300, \"enable_caching\": true, \"selected_tools\": [], \"ssl_verify\": true, \"timeout\": 300, \"url\": \"https://mcp.context7.com/mcp\" }, \"type\": \"mcp\" }"
- ✔ Raw Json contains "timeout" → "{ \"name\": \"QA5-J3-edit-12161347\", \"settings\": { \"cache_ttl\": 300, \"enable_caching\": true, \"selected_tools\": [], \"ssl_verify\": true, \"timeout\": 300, \"url\": \"https://mcp.context7.com/mcp\" }, \"type\": \"mcp\" }"
- ✔ Raw Json contains "cache_ttl" → "{ \"name\": \"QA5-J3-edit-12161347\", \"settings\": { \"cache_ttl\": 300, \"enable_caching\": true, \"selected_tools\": [], \"ssl_verify\": true, \"timeout\": 300, \"url\": \"https://mcp.context7.com/mcp\" }, \"type\": \"mcp\" }"
- ✔ Raw Json contains "ssl_verify" → "{ \"name\": \"QA5-J3-edit-12161347\", \"settings\": { \"cache_ttl\": 300, \"enable_caching\": true, \"selected_tools\": [], \"ssl_verify\": true, \"timeout\": 300, \"url\": \"https://mcp.context7.com/mcp\" }, \"type\": \"mcp\" }"
- ✔ Raw Json contains "enable_caching" → "{ \"name\": \"QA5-J3-edit-12161347\", \"settings\": { \"cache_ttl\": 300, \"enable_caching\": true, \"selected_tools\": [], \"ssl_verify\": true, \"timeout\": 300, \"url\": \"https://mcp.context7.com/mcp\" }, \"type\": \"mcp\" }"
- ✔ Raw Json contains "selected_tools" → "{ \"name\": \"QA5-J3-edit-12161347\", \"settings\": { \"cache_ttl\": 300, \"enable_caching\": true, \"selected_tools\": [], \"ssl_verify\": true, \"timeout\": 300, \"url\": \"https://mcp.context7.com/mcp\" }, \"type\": \"mcp\" }"
- ✔ Save is enabled after the Raw Json edit → "enabled"
- ✔ the Form view shows "Updated via raw JSON" → "Updated via raw JSON"
- ✔ the description persists after reload (Form) → "Updated via raw JSON"
- ✘ the description persists after reload (Raw Json) `[#3951]` → "{ \"name\": \"QA5-J3-edit-12161347\", \"settings\": { \"cache_ttl\": 300, \"enable_caching\": true, \"selected_tools\": [], \"ssl_verify\": true, \"timeout\": 300, \"url\": \"https://mcp.context7.com/mcp\" }, \"type\": \"mcp\" }"

![UJ-MCP-010-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-3.png)
![UJ-MCP-010-3-raw.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-3-raw.png)

## Step 4 ✔ Edit the description, Discard, nothing is kept (1928)

- ✔ Save and Discard/Cancel are enabled → "enabled"
- ✔ a dialog asks "Are you sure you want to discard changes?" → "Warning / Are you sure you want to discard changes? / Cancel / Discard"
- ✔ the description reverts to the original → "Updated via raw JSON -> Updated via raw JSON"
- ✔ Save and Discard/Cancel are disabled again → "save=true discard=true"

![UJ-MCP-010-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-4.png)

## Step 5 ✔ Toggle enable_caching off, save, reload, see it in Raw Json, restore (1929)

- ✔ enable_caching is checked by default → "checked"
- ✔ enable_caching stays unchecked after reload → "false"
- ✔ Raw Json shows "enable_caching": false → "{ \"name\": \"QA5-J3-edit-12161347\", \"settings\": { \"cache_ttl\": 300, \"enable_caching\": false, \"selected_tools\": [], \"ssl_verify\": true, \"timeout\": 300, \"url\": \"https://mcp.context7.com/mcp\" }, \"type\": \"mcp\" }"
- ✔ enable_caching is back to checked → "true"

![UJ-MCP-010-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-5.png)

## Step 6 ✔ Toggle ssl_verify off, save, reload, see it in Raw Json, restore (1930)

- ✔ ssl_verify is checked by default → "checked"
- ✔ ssl_verify stays unchecked after reload → "false"
- ✔ Raw Json shows "ssl_verify": false → "{ \"name\": \"QA5-J3-edit-12161347\", \"settings\": { \"cache_ttl\": 300, \"enable_caching\": true, \"selected_tools\": [], \"ssl_verify\": false, \"timeout\": 300, \"url\": \"https://mcp.context7.com/mcp\" }, \"type\": \"mcp\" }"
- ✔ ssl_verify is back to checked → "true"

![UJ-MCP-010-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-6.png)

## Step 7 ✔ Edit the Headers JSON, save, reload, see it in Raw Json (1931)

- ✔ the Headers editor shows {} by default → "{}"
- ✔ Save is enabled after the headers edit → "enabled"
- ✔ Headers show the custom header after reload → "{ \"X-Custom-Header\": \"test-value\" }"
- ✔ Raw Json holds the custom header → "{ \"name\": \"QA5-J3-edit-12161347\", \"settings\": { \"cache_ttl\": 300, \"enable_caching\": true, \"headers\": { \"X-Custom-Header\": \"test-value\" }, \"selected_tools\": [], \"ssl_verify\": true, \"timeout\": 300, \"url\": \"https://mcp.context7.com/mcp\" }, \"type\": \"mcp\" }"

![UJ-MCP-010-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-7.png)

## Step 8 ✔ Client Secret: Password is the default, switch to Secret, pick git_secret, save, reload (1932)

- ✔ the Secret/Password toggle is shown → "visible"
- ✔ Password is the default mode → "true"
- ✔ Secret mode becomes active → "true"
- ✔ Save is enabled after picking the secret → "enabled"
- ✔ Secret mode is active after reload → "true"
- ✔ the saved secret reference git_secret shows after reload → "git_secret on page: true"

![UJ-MCP-010-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-8.png)
![UJ-MCP-010-8-options.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-010-8-options.png)

