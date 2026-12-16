---
id: "UJ-MCP-014"
title: "Organise and remove MCPs: copy link, pin, delete, folders"
priority: "2"
area: "mcp"
feature: "mcps"
round_journey: "J7"
spec: "specs/mcp/journeys/UJ-MCP-014-organise-remove-mcps.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1946, 1947, 1959 (+ folder steps from the docs)"
written: "2026-12-15 bhargavipatel22"
report: "reports/mcp/2026-12-15-bhargavipatel22.md"
---

# UJ-MCP-014 — Organise and remove MCPs: copy link, pin, delete, folders

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Organise and remove MCPs: copy link, pin, delete, folders |
| Old app path | MCP three-dot menu, Delete dialog, Folders panel |
| Old TMS / auto cases | ELITEA-1946, 1947, 1959 (+ folder steps from the docs) |
| NG app equivalent | MCP toolbar, list card menu, Folders |
| Spec | [`UJ-MCP-014-organise-remove-mcps.js`](../../specs/mcp/journeys/UJ-MCP-014-organise-remove-mcps.js) · `./run.sh UJ-MCP-014` from `specs/mcp/` |
| Evidence (latest run) | [UJ-MCP-014 evidence](../../evidence/mcp/UJ-MCP-014.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/mcp.md) |

Dev reference: three-dot menu, copy link, pin, delete, and folder create / move / remove all work (`old/j7-*.png`). The three folder steps have no TMS case file; they follow the documentation ("Organize MCPs with Folders").

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed two Remote MCPs over the API | n/a | both exist | [j7-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-0.png) |
| 1 | ELITEA-1946: open the MCP, three-dot menu, Copy link, Pin, back to the list | menu Export / Fork (disabled), Copy link, Pin to top, Delete; pin moves the MCP first, item becomes "Unpin from top" ([j7-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j7-menu.png), [j7-pinned-list.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j7-pinned-list.png)) | Copy link in the menu; pin persists; pinned MCP first in the list | [j7-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-1.png), [j7-1-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-1-menu.png) |
| 2 | ELITEA-1959: Copy link, open the link in a new tab | toast "The link has been copied to the clipboard."; the link opens the same MCP ([j7-1959-newtab.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j7-1959-newtab.png)) | confirmation shown; link opens the same MCP | [j7-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-2.png), [j7-2-newtab.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-2-newtab.png) |
| 3 | ELITEA-1947: trash icon, type the name, Delete | dialog "Enter the name to complete the action"; toast "…successfully deleted"; back to the list; gone after reload ([j7-del-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j7-del-dialog.png), [j7-after-delete.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j7-after-delete.png)) | same dialog; redirect to the list; message; gone after reload | [j7-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-3.png), [j7-3-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-3-dialog.png) |
| 4 | Folders: create a folder (no case file) | Folders panel (+), dialog "Create Folder", toast, folder with count 0 ([j7-fc-created.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j7-fc-created.png)) | folder in the panel; message | [j7-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-4.png) |
| 5 | Folders: move an MCP into it (no case file) | card folder icon, menu "Create Folder" + folders, toast, count 1 ([j7-move-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j7-move-menu.png), [j7-moved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j7-moved.png)) | menu with the folder; message; MCP in the folder view | [j7-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-5.png) |
| 6 | Folders: remove it from the folder (no case file) | menu check mark + "Remove from folder", toast ([j7-remove-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j7-remove-menu.png), [j7-removed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/old-j7-removed.png)) | message; folder empty; MCP back in All | [j7-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-mcp/UJ-MCP-014-6.png) |

#### J7 — TMS cases checked (dev = source of truth)
Cases in plan: 3 (+3 folder steps without a case file) · Run: 6 · Same: 0 · Differs: 6 · Blocked: 0 · Not run: 0

| TMS id | Case / step | Dev (source of truth) | NG | Difference from dev | Bug |
|---|---|---|---|---|---|
| ELITEA-1946 | MCP detail: three-dot menu actions | WORKS | DIFFERS | The menu holds only Copy link (export and delete are toolbar icons, Pin is on the list card); the pinned MCP is not first in the list | [#3957](https://github.com/elitea-ng/elitea-platform/issues/3957) (open) |
| ELITEA-1959 | Remote MCP: copy link from the three-dot menu | WORKS | DIFFERS | The link opens the same MCP; it has no `viewMode` / `name` parameters and the toast reads "Copied!" | none (minor, see below) |
| ELITEA-1947 | Delete Remote MCP | WORKS | DIFFERS | The MCP is deleted, but the page stays on the deleted MCP with no redirect and no "successfully deleted" message | [#3958](https://github.com/elitea-ng/elitea-platform/issues/3958) (open) |
| (no case file) | Folders: create a folder | WORKS | DIFFERS | Folder created and shown; no "has been created" message | [#3958](https://github.com/elitea-ng/elitea-platform/issues/3958) (open) |
| (no case file) | Folders: move an MCP into the folder | WORKS | DIFFERS | Move works; no message; the move menu has no Create Folder entry | [#3958](https://github.com/elitea-ng/elitea-platform/issues/3958) (open) |
| (no case file) | Folders: remove the MCP from the folder | WORKS | DIFFERS | Works (folder empty, MCP back in All); no message | [#3958](https://github.com/elitea-ng/elitea-platform/issues/3958) (open) |

#### J7 — Bugs and existing issues
- Filed from this journey: [#3958](https://github.com/elitea-ng/elitea-platform/issues/3958) (open).
- Also shown here: [#3957](https://github.com/elitea-ng/elitea-platform/issues/3957) (open).
- Related closed issues: [#3790](https://github.com/elitea-ng/elitea-platform/issues/3790) (closed), [#3439](https://github.com/elitea-ng/elitea-platform/issues/3439) (closed) (missing notices in Pipelines and Agents).

#### J7 — Minor differences from dev (not raised as bugs)
1. The detail page three-dot menu holds only Copy link; export and delete are toolbar icons and Pin is on the list card.
2. The copied link has no `viewMode` / `name` query parameters; the toast reads "Copied!".
