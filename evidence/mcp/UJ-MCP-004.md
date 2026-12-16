# UJ-MCP-004 — Edit a remote MCP and discard changes: latest run

**Corresponds to Old app** · run `12160805` · published 2026-12-16 08:08 UTC · factory · round · demo.elitea.ai · journey verdict **?** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-MCP-004](../../journeys/mcp/UJ-MCP-004-edit-and-discard.md) · spec: [UJ-MCP-004-edit-and-discard.js](../../specs/mcp/journeys/UJ-MCP-004-edit-and-discard.js) · report: [2026-12-15-factory.md](../../reports/mcp/2026-12-15-factory.md) · [history](../../history/mcp/UJ-MCP-004.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-004-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Create and save a remote MCP

- ✔ the saved MCP opens with its name → "QA5-mcp-004-12160805"

![UJ-MCP-004-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-0.png)

## Step 1 ✔ Untouched MCP: Save and Cancel are disabled

- ✔ Save is disabled → "disabled"
- ✔ Cancel is disabled → "disabled"

![UJ-MCP-004-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-1.png)

## Step 2 ✔ Change name, description, URL, Timeout, caching and TLS

- ✔ Save is enabled → "enabled"
- ✔ Cancel is enabled → "enabled"

![UJ-MCP-004-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-2.png)
![UJ-MCP-004-2-edited.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-2-edited.png)

## Step 3 ✔ Cancel and confirm Discard: every field is back

- ✔ a dialog asks to confirm discarding → "Warning Are you sure you want to discard changes? Cancel Discard"
- ✔ name is the original → "QA5-mcp-004-12160805"
- ✔ description is the original → "Edit test MCP"
- ✔ URL is the original → "https://mcp.example.com/mcp"
- ✔ Timeout is the original 300 → "300"
- ✔ Enable Caching is checked again → "true"
- ✔ Verify TLS is checked again → "true"
- ✔ Save is disabled again → "disabled"
- ✔ Cancel is disabled again → "disabled"

![UJ-MCP-004-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-3.png)
![UJ-MCP-004-3-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-3-dialog.png)

## Step 4 ✔ Change the fields again and Save

- ✔ the new name is in the header → "QA5-mcp-004-12160805-edited"
- ✔ Save is disabled after saving → "disabled"

![UJ-MCP-004-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-4.png)
![UJ-MCP-004-4-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-4-saved.png)

## Step 5 ✔ Reload: the saved values are kept

- ✔ name is kept → "QA5-mcp-004-12160805-edited"
- ✔ description is kept → "Edited description"
- ✔ URL is kept → "https://new-mcp.example.com/mcp"
- ✔ Timeout is 600 → "600"
- ✔ Enable Caching is unchecked → "false"
- ✔ Verify TLS is unchecked → "false"

![UJ-MCP-004-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-5.png)

## Step 6 ✔ Raw Json shows the saved values

- ✔ JSON has the new name → "name"
- ✔ JSON has the new URL → "url"
- ✔ JSON has timeout 600 → "timeout"

![UJ-MCP-004-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-6.png)
![UJ-MCP-004-6-raw.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-004-6-raw.png)

