# UJ-MCP-007 — Organise and remove MCPs: copy link, pin, delete, folders: latest run

**KNOWN** · run `12161223` · published 2026-12-16 16:43 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-MCP-007](../../journeys/mcp/UJ-MCP-007-organise-remove-mcps.md) · spec: [UJ-MCP-007-organise-remove-mcps.js](../../specs/mcp/journeys/UJ-MCP-007-organise-remove-mcps.js) · report: [2026-12-15-bhargavipatel22.md](../../reports/mcp/2026-12-15-bhargavipatel22.md) · [history](../../history/mcp/UJ-MCP-007.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-007-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **#3957** reproduced · **#3958** reproduced

## Step 0 ✔ Seed fixtures (API)


![UJ-MCP-007-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-0.png)

## Step 1 ✘ ELITEA-1946: open an MCP, three-dot menu, copy link, pin and see it first in the list

- ✔ menu offers Copy link → "Copy link"
- ℹ menu items on NG (dev: Export (disabled), Fork (disabled), Copy link, Pin to top, Delete) → "Copy link"
- ✔ pin button becomes Unpin → "Unpin QA5-j7-keep-12161223"
- ✔ pin persists after reload → "Unpin visible"
- ✘ pinned MCP is first in the list `[#3957]` → "QA5-J1-nourl-12161222 | QA5-j7-del-12161223 | QA5-j7-keep-12161223"

![UJ-MCP-007-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-1.png)
![UJ-MCP-007-1-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-1-menu.png)

## Step 2 ✔ ELITEA-1959: copy link and open it in a new tab

- ✔ a copy confirmation is shown → "Copied!"
- ✔ the copied link points at this MCP → "https://demo.elitea.ai/app/<project>/mcps/all/153"
- ℹ copied link on NG (dev adds ?viewMode=owner&name=<name>) → "https://demo.elitea.ai/app/<project>/mcps/all/153"
- ✔ the link opens the same MCP in a new tab → "https://demo.elitea.ai/app/mcps/all/153"

![UJ-MCP-007-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-2.png)
![UJ-MCP-007-2-newtab.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-2-newtab.png)

## Step 3 ✘ ELITEA-1947: delete an MCP from its page and confirm it is gone

- ✔ confirmation dialog asks for the name → "Delete confirmation / Are you sure you want to delete QA5-j7-del-12161223? Enter the name to complete the action. / Name / Cancel / Delete"
- ✔ Delete is disabled until the name is typed → "disabled"
- ✔ Delete is enabled after the name is typed → "enabled"
- ✘ user is redirected to the MCP list `[#3958]` → "https://demo.elitea.ai/app/mcps/all/154"
- ✘ a "successfully deleted" message is shown `[#3958]` → "toast"
- ✔ deleted MCP is absent from the list after reload → "QA5-J6-deepwiki-12161224 | QA5-J6-mslearn-12161224 | QA5-J6-context7-12161224"

![UJ-MCP-007-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-3.png)
![UJ-MCP-007-3-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-3-dialog.png)

## Step 4 ✘ Folders: create a folder

- ✔ the folder appears in the Folders panel → "QA5-j7-folder-12161223"
- ✘ a "folder created" message is shown `[#3958]` → "toast"

![UJ-MCP-007-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-4.png)

## Step 5 ✘ Folders: move an MCP into the folder

- ✔ move menu lists the folder → "QA5-j7-folder-12161223 | QA5-J7-folder"
- ✘ move menu offers Create Folder `[#3958]` → "QA5-j7-folder-12161223 | QA5-J7-folder"
- ✘ a "moved" message is shown `[#3958]` → "toast"
- ✔ the folder view shows the MCP → "QA5-j7-keep-12161223"
- ✔ only that MCP is in the folder → "QA5-j7-keep-12161223"

![UJ-MCP-007-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-5.png)

## Step 6 ✘ Folders: remove the MCP from the folder

- ✔ menu offers Remove from folder → "QA5-j7-folder-12161223 | QA5-J7-folder | Remove from folder"
- ✘ a "removed" message is shown `[#3958]` → "toast"
- ✔ the folder is now empty → "empty folder"
- ✔ the MCP is back in the main list → "QA5-j7-keep-12161223"

![UJ-MCP-007-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-6.png)

