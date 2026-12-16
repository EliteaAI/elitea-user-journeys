# UJ-MCP-003 — Configure every field and get validation on missing input: latest run

**KNOWN** · run `12160750` · published 2026-12-16 07:55 UTC · factory · round · demo.elitea.ai · journey verdict **?** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-MCP-003](../../journeys/mcp/UJ-MCP-003-configure-every-field.md) · spec: [UJ-MCP-003-configure-every-field.js](../../specs/mcp/journeys/UJ-MCP-003-configure-every-field.js) · report: [2026-12-15-factory.md](../../reports/mcp/2026-12-15-factory.md) · [history](../../history/mcp/UJ-MCP-003.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-003-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D2** reproduced · **D3** reproduced

## Step 0 ✔ Choose a unique name

- ✔ name chosen → "QA5-mcp-003-12160750"

![UJ-MCP-003-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-0.png)

## Step 1 ✘ MCPs → New MCP → Remote → Remote MCP: defaults

- ✘ Timeout default is 300 `[D3]` → ""
- ✘ Cache TTL default is 300 `[D3]` → ""
- ✘ Enable Caching is checked by default `[D3]` → "checked"
- ✘ Verify TLS is checked by default `[D3]` → "checked"

![UJ-MCP-003-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-1.png)

## Step 2 ✘ Save with a name and no URL

- ✘ "Field is required" is shown under the URL field `[D2]` → "required count: 0"
- ✘ the page stays on the create form (nothing is saved) `[D2]` → "https://demo.elitea.ai/app/mcps/all/16"

![UJ-MCP-003-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-2.png)
![UJ-MCP-003-2-no-url.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-2-no-url.png)

## Step 3 ✔ Save with a URL and no name

- ✔ "Field is required" is shown under the name field → "required count: 1"
- ✔ the page stays on the create form → "https://demo.elitea.ai/app/mcps/create"

![UJ-MCP-003-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-3.png)
![UJ-MCP-003-3-no-name.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-3-no-name.png)

## Step 4 ✔ Fill every field and Save

- ✔ the saved MCP opens with its name → "QA5-mcp-003-12160750"
- ✔ description is kept → "Full configuration test MCP"
- ✔ URL is kept → "https://mcp.example.com/mcp"
- ✔ Client ID is kept → "test_client_id"
- ✔ Scopes are kept → "read, write"
- ✔ Timeout is 600 → "600"
- ✔ Cache TTL is 120 → "120"
- ✔ Verify TLS is unchecked → "unchecked"
- ✔ Enable Caching is still checked → "checked"

![UJ-MCP-003-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-4.png)
![UJ-MCP-003-4-filled.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-4-filled.png)

## Step 5 ✔ Raw Json shows the same values

- ✔ JSON has the name → "name in JSON"
- ✔ JSON has timeout 600 → "timeout"
- ✔ JSON has cache_ttl 120 → "cache_ttl"
- ✔ JSON has the URL → "url"
- ✔ JSON has client_id → "client_id"

![UJ-MCP-003-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-5.png)
![UJ-MCP-003-5-raw.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-5-raw.png)

## Step 6 ✔ Cancel during creation

- ✔ a confirmation dialog asks to confirm the cancel → "Warning\nAre you sure you want to cancel creation of this MCP?\nCancel\nDiscard"
- ✔ the form is left → "https://demo.elitea.ai/app/mcps/create"
- ✔ the cancelled MCP is not in the list → "count 0"

![UJ-MCP-003-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-6.png)
![UJ-MCP-003-6-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-003-6-dialog.png)

