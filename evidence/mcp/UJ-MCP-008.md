# UJ-MCP-008 — Create a Remote MCP with only the required fields and see it in the list: latest run

**KNOWN** · run `12161227` · published 2026-12-16 16:43 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-MCP-008](../../journeys/mcp/UJ-MCP-008-create-remote-mcp-minimal.md) · spec: [UJ-MCP-008-create-remote-mcp-minimal.js](../../specs/mcp/journeys/UJ-MCP-008-create-remote-mcp-minimal.js) · report: [2026-12-15-bhargavipatel22.md](../../reports/mcp/2026-12-15-bhargavipatel22.md) · [history](../../history/mcp/UJ-MCP-008.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-008-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-008-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **#3950** reproduced · **#3956** reproduced · **minor-local-docs-link** reproduced · **spec-check-1960-outdated** reproduced

## Step 0 ✔ Fix fixture names


![UJ-MCP-008-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-008-0.png)

## Step 1 ✘ Open the MCP type page, read Local and Remote sections (1949, NG half)

- ✔ heading "Choose the MCP type" and the Local message show → "MCPs\nNew MCP\nChoose the MCP type\nLocal\nRemote\nLOCAL\nStill no local MCP available. Follow creation guides in our Documentation.\nREMOTE\nRemote MCP"
- ✘ Documentation link points to the local-MCP guide (create-and-use-server-stdio) `[minor-local-docs-link]` → "/docs/integrations/mcp/remote-mcp"
- ✔ Remote MCP card is visible → "Remote MCP"
- ✔ Local filter hides the Remote MCP card → "MCPs\nNew MCP\nChoose the MCP type\nLocal\nRemote\nNo MCPs found\nTry adjusting your search terms"
- ✔ Remote filter shows the Remote MCP card → "Remote MCP"

![UJ-MCP-008-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-008-1.png)

## Step 2 ✘ Open the Remote MCP form: empty, Save disabled (1921)

- ✘ the Remote form opens at /mcps/create/mcp `[#3950]` → "/app/mcps/create"
- ✘ Save is disabled on the empty form `[#3950]` → "disabled=false"

![UJ-MCP-008-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-008-2.png)

## Step 3 ✔ Name missing: Save shows "Field is required" and creates nothing (1924)

- ✔ "Field is required" shows under the name → "errors=1"
- ✔ the page stays on the create form → "/app/mcps/create"
- ✔ Save is enabled once a name is added → "enabled"

![UJ-MCP-008-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-008-3.png)

## Step 4 ✘ URL missing: Save shows "Field is required" and creates nothing (1923)

- ✘ "Field is required" shows under the URL `[#3950]` → "errors=0 url=/app/mcps/all/174"
- ✘ the page stays on the create form (no MCP created) `[#3950]` → "/app/mcps/all/174"

![UJ-MCP-008-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-008-4.png)

## Step 5 ✘ Cancel during creation: warning, Discard returns to the MCP list (1960)

- ✔ a warning dialog asks to confirm → "Warning / Are you sure you want to cancel creation of this MCP? / Cancel / Discard"
- ✔ dialog asks to cancel the creation → "Warning / Are you sure you want to cancel creation of this MCP? / Cancel / Discard"
- ✘ Discard returns to the MCP list, not the type page `[spec-check-1960-outdated]` → "/app/mcps/create | MCPs\nNew MCP\nChoose the MCP type\nLocal\nRemote\nLOCAL\nStill no local MCP available. Follow creation guides in our Document"
- ✔ the cancelled MCP is not in the list → "absent"

![UJ-MCP-008-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-008-5.png)

## Step 6 ✘ Create with name + URL only, open the detail page, see it in the list (1921)

- ✔ Save is enabled with name and URL → "enabled"
- ✔ the detail page opens with the new name → "/app/mcps/all/176"
- ✔ the new MCP is in the list → "QA5-J1-min-12161227"
- ✘ its card shows the "Remote" type badge `[#3956]` → "badge text on page: mcp,mcp,mcp"

![UJ-MCP-008-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-008-6.png)

## Step 7 ✔ Open the detail page, go back to the list with the breadcrumb (1961)

- ✔ the detail page shows a way back (MCPs breadcrumb) → "crumb"
- ✔ the MCP list shows again → "/app/mcps/all"
- ✔ the new MCP is still listed → "QA5-J1-min-12161227"

![UJ-MCP-008-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-008-7.png)

