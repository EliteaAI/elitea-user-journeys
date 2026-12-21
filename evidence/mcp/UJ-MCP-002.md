# UJ-MCP-002 — Configure a Remote MCP fully: authentication, secret, headers, TLS, caching, timeout, TTL, tool description length: latest run

**KNOWN** · run `12161351` · published 2026-12-16 16:43 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-MCP-002](../../journeys/mcp/UJ-MCP-002-configure-remote-mcp-fully.md) · spec: [UJ-MCP-002-configure-remote-mcp-fully.js](../../specs/mcp/journeys/UJ-MCP-002-configure-remote-mcp-fully.js) · report: [2026-12-15-bhargavipatel22.md](../../reports/mcp/2026-12-15-bhargavipatel22.md) · [history](../../history/mcp/UJ-MCP-002.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-002-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **#3951** reproduced · **#3952** reproduced · **#3953** reproduced

## Step 0 ✔ Fix fixture name


![UJ-MCP-002-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-0.png)

## Step 1 ✘ Open the Remote MCP form: defaults of caching, SSL, timeout, TTL, max length (1922, 3188)

- ✘ Enable Caching is checked by default `[#3951]` → "checked=false"
- ✘ SSL / TLS verify is checked by default `[#3951]` → "checked=false"
- ✘ Timeout defaults to 300 `[#3951]` → "timeout=\"\""
- ✘ Cache TTL defaults to 300 `[#3951]` → "ttl=\"\""
- ✘ "Maximum tool description length" field exists on the form (3188) `[#3952]` → "matches=0"

![UJ-MCP-002-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-1.png)

## Step 2 ✔ Fill every field and Save (1922)

- ✔ SSL / TLS verify can be unchecked → "checked=false"
- ✔ the MCP is created and its detail page opens → "/app/mcps/all/201"
- ✔ the detail page shows the name → "QA5-J2-full-12161351"

![UJ-MCP-002-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-2.png)

## Step 3 ✘ Raw Json holds every configured value (1922 step 15)

- ✔ raw: name → "QA5-J2-full-12161351"
- ✘ raw: description `[#3951]` → "undefined"
- ✔ raw: url → "https://mcp.context7.com/mcp"
- ✔ raw: timeout 600 → "600"
- ✔ raw: cache_ttl 120 → "120"
- ✘ raw: ssl_verify false `[#3951]` → "true"
- ✔ raw: enable_caching true → "true"
- ✔ raw: headers X-Test → "{\"X-Test\":\"qa5\"}"
- ✔ raw: client_id and scopes → "test_client_id [\"read\",\"write\"]"
- ✘ raw: client secret is stored as a secret reference, not plain text `[#3951]` → "undefined"
- ✘ raw: max_tool_description_length 300 `[#3952]` → "undefined"

![UJ-MCP-002-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-3.png)

## Step 4 ✘ Raw Json edit shows in Form; Discard reverts both (1948)

- ✔ Form shows the name edited in Raw Json → "QA5-J2-full-12161351-EDITED"
- ✔ Raw Json keeps the unsaved edit → "raw"
- ✘ the unsaved-changes button is called "Discard" (dev) `[#3953]` → "Discard buttons=0"
- ✘ after Discard Raw Json is back to the saved value `[#3953]` → "raw"
- ✔ after Discard Form is back to the saved value → "QA5-J2-full-12161351"

![UJ-MCP-002-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-4.png)

## Step 5 ✘ Timeout: tooltip, 60, Save, reload, Raw Json, restore 300 (1956)

- ✘ an info tooltip sits next to Timeout `[#3951]` → "tooltip=null"
- ✔ Timeout shows 60 after reload → "60"
- ✔ Raw Json has timeout 60 → "60"
- ✔ Timeout restored to 300 → "300"

![UJ-MCP-002-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-5.png)

## Step 6 ✘ Cache TTL: tooltip, 600, Save, reload, Raw Json (1957)

- ✘ an info tooltip sits next to Cache TTL `[#3951]` → "tooltip=null"
- ✔ Cache TTL shows 600 after reload → "600"
- ✔ Raw Json has cache_ttl 600 → "600"

![UJ-MCP-002-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-6.png)

## Step 7 ✘ Max tool description length: field, tooltip, 300 saved and kept after reload (3188)

- ✔ the field exists in the configuration `[#3952]` → "matches=1"
- ✘ 300 is still shown after reload `[#3952]` → "no field to fill"

![UJ-MCP-002-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-7.png)

## Step 8 ✘ Negative max tool description length is rejected (3186)

- ✘ the field exists, so a negative value can be tried `[#3952]` → "matches=0"
- ✘ Save is blocked with a message (Value must be at least 0) `[#3952]` → "no field"

![UJ-MCP-002-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-8.png)

## Step 9 ✘ Client Secret dropdown: New Private Secret opens Settings > Secrets in a new tab (0726)

- ✔ dropdown has a "New Private Secret" option → "New Private Secret\nSaved secrets\ngit_secret\nsecrets_header_value New Private Secret\nSaved secrets\ngit_secret\nsecrets_header_value"
- ✔ dropdown has a SAVED SECRETS section listing secrets → "New Private Secret\nSaved secrets\ngit_secret\nsecrets_header_value New Private Secret\nSaved secrets\ngit_secret\nsecrets_header_value"
- ✘ dropdown has a CREATE section heading `[#3951]` → "New Private Secret\nSaved secrets\ngit_secret\nsecrets_header_value New Private Secret\nSaved secrets\ngit_secret\nsecrets_header_value"
- ✔ a new tab opens Settings > Secrets with ?createSecret=1 → "https://demo.elitea.ai/app/settings/secrets?createSecret=1"
- ✔ the MCP form tab stays on the create form → "/app/mcps/create"

![UJ-MCP-002-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-009-9.png)

