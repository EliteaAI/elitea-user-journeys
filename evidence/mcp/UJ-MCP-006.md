# UJ-MCP-006 — Find an MCP in a busy list: search, type filter, card / table view, pin: latest run

**KNOWN** · run `12161227` · published 2026-12-16 16:43 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-MCP-006](../../journeys/mcp/UJ-MCP-006-find-mcp-in-list.md) · spec: [UJ-MCP-006-find-mcp-in-list.js](../../specs/mcp/journeys/UJ-MCP-006-find-mcp-in-list.js) · report: [2026-12-15-bhargavipatel22.md](../../reports/mcp/2026-12-15-bhargavipatel22.md) · [history](../../history/mcp/UJ-MCP-006.md) · all files: Release [`evidence-mcp`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-mcp)

🎬 **Video of the whole run:** [UJ-MCP-006-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-013-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **#3956** reproduced · **#3957** reproduced · **minor-no-table-view** reproduced

## Step 0 ✔ Seed fixtures (API)


![UJ-MCP-006-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-013-0.png)

## Step 1 ✔ Search by name (ELITEA-1941)

- ✔ search box has the dev placeholder "Search MCPs" → "Search MCPs"
- ✔ searching the DeepWiki fixture name shows only that MCP → "QA5-J6-deepwiki-12161227"
- ✔ a name that matches nothing shows the empty state → "0 cards"
- ✔ clearing the search brings all MCPs back (all three fixtures listed) → "20 cards"

![UJ-MCP-006-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-013-1.png)

## Step 2 ✘ Type filter: Remote (ELITEA-1942)

- ✘ the Types filter offers a Remote option `[#3956]` → "Local=false Remote=false"
- ℹ Types chips present → "List / New MCP / Folders / All / Pinned / 2 / QA5-j7-folder-12161223 / 0 / QA5-J7-folder / 0 / TYPES / mcp / TB"

![UJ-MCP-006-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-013-2.png)

## Step 3 ✘ Type filter: Local option (ELITEA-1943)

- ✘ the Types filter offers a Local option `[#3956]` → "no Local option"
- ℹ Local filtering → "NOT RUN: Local MCP client not set up (only the option is checked)"

![UJ-MCP-006-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-013-3.png)

## Step 4 ✘ Card / Table view toggle (ELITEA-1944)

- ✘ a Table view and a Card view button exist `[minor-no-table-view]` → "table=0 card=0"

![UJ-MCP-006-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-013-4.png)

## Step 5 ✘ Mixed types: badge matches the type (ELITEA-1958)

- ✘ each Remote MCP card shows the type badge "Remote" `[#3956]` → "QA5-J6-context7-12161227 / mcp"

![UJ-MCP-006-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-013-5.png)

## Step 6 ✘ Pin and unpin (ELITEA-1945)

- ✔ the MCP is not first before pinning (precondition) → "QA5-J6-deepwiki-12161227|QA5-J6-mslearn-12161227|QA5-J6-context7-12161227"
- ✘ pinning moves the MCP to the top of the list `[#3957]` → "QA5-J6-deepwiki-12161227|QA5-J6-mslearn-12161227|QA5-J6-context7-12161227"
- ✔ the pin button now says Unpin → "Unpin QA5-J6-context7-12161227"
- ✔ the Pinned folder count goes up by 1 → "before=2 after=3"
- ✔ unpinning returns the MCP to its place → "before=2 after=2"

![UJ-MCP-006-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-013-6.png)

