# UJ-CHAT-007 — Keep many chats organised and find one fast: latest run

**Corresponds to Old app** · run `12161644` · published 2026-12-16 13:15 UTC · marara-h · rerun · demo.elitea.ai · journey verdict **PASS with defects** · old app **NOT OBSERVED** · priority 1

Journey: [UJ-CHAT-007](../../journeys/chat/UJ-CHAT-007-organise-chats.md) · spec: [UJ-CHAT-007-organise-chats.js](../../specs/chat/journeys/UJ-CHAT-007-organise-chats.js) · report: [2026-12-16-1315-marara-h-rerun.md](../../reports/chat/2026-12-16-1315-marara-h-rerun.md) · [history](../../history/chat/UJ-CHAT-007.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-007-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-PASS.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D17** not reproduced · **D18** not reproduced

## Step 0 ✔ Setup: chats A–E and a toolkit over the API; an older chat as the search target

- ✔ the five new chats are listed under Today → "5/5 visible"
- ℹ older chat is not on screen before searching → {"visible": 0}

![UJ-CHAT-007-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-0.png)

## Step 1 ✔ The Chats list: date groups, and Show more loads the rest of a long group

- ✔ the list is grouped by date (Today plus older groups) → "Pinned, Today, Previous 7 days, Older"
- ✔ Show more in "Previous 7 days" loads more rows → "10 → 20"

![UJ-CHAT-007-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-1.png)
![UJ-CHAT-007-1-show-more.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-1-show-more.png)

## Step 2 ✔ Search finds an older chat that is not on screen; clearing brings the list back

- ℹ search result groups as shown (UX: a match inside a collapsed group shows only a count) → [{"text": "Previous 7 days", "expanded": "true"}]
- ✔ search shows the older chat → "\"Remember my code word: QA5-LYNX-12101307. Write an\" (id 5, 2026-12-10): 1 row(s)"
- ✔ search hides chats that do not match → "A visible: 0"
- ✔ clearing the search brings the full list back → ""

![UJ-CHAT-007-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-2.png)
![UJ-CHAT-007-2-search-open.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-2-search-open.png)
![UJ-CHAT-007-2-search.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-2-search.png)

## Step 3 ✔ Pin chat A: shown once, in Pinned only; the menu offers Unpin

- ✔ A is in the Pinned group → ""
- ✔ A is no longer in Today → ""
- ✔ A is shown only once → "1"
- ✔ the menu now offers Unpin → "Unpin menu item shown"

![UJ-CHAT-007-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-3.png)
![UJ-CHAT-007-3-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-3-menu.png)

## Step 4 ✔ Reload keeps A pinned once; Unpin returns it to Today

- ✔ after reload A is still in Pinned → ""
- ✔ after reload A is shown only once (not duplicated) → "1"
- ✔ after Unpin A is back in Today → ""
- ✔ after Unpin A is gone from Pinned → ""

![UJ-CHAT-007-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-4.png)
![UJ-CHAT-007-4-unpinned.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-4-unpinned.png)

## Step 5 ✔ Rename chat B; the name stays after reload and search finds it

- ✔ the row shows the new name → "QA5-C7-REN-12161644"
- ✔ the new name is kept after reload → "QA5-C7-REN-12161644"
- ✔ search finds the renamed chat → ""

![UJ-CHAT-007-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-5.png)

## Step 6 ✔ New folder from the Chats header

- ✔ the folder row appears → "qa5-f7-12161644"

![UJ-CHAT-007-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-6.png)

## Step 7 ✔ Move chat C into the folder from its menu (Move to folder…)

- ✔ the dialog lists the folder and "No folder" → "qa5-f7-12161644 | test2 | test | No folder"
- ℹ Move to dialog offers "Create folder" → {"present": false}
- ✔ C sits under the folder → ""
- ✔ C has left Today → ""

![UJ-CHAT-007-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-7.png)
![UJ-CHAT-007-7-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-7-dialog.png)

## Step 8 ✔ Create a folder while moving chat D (old: Move to › Create folder)

- ℹ parity: the Move to dialog offers Create folder (old app does) → {"present": false, "options": ["qa5-f7-12161644", "test2", "test", "No folder"]}
- ✔ the second folder holds D → ""

![UJ-CHAT-007-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-8.png)
![UJ-CHAT-007-8-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-8-dialog.png)

## Step 9 ✔ Drag chat E onto the (closed) folder

- ✔ E is in the folder after the drop → ""
- ✔ E has left Today → ""

![UJ-CHAT-007-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-9.png)

## Step 10 ✔ Move C out of the folder: (a) drag to the drop-out area, (b) menu → No folder

- ✔ a drop-out area appears while dragging a chat out of a folder → ""
- ✔ (a) after the drag C is back in Today → ""
- ✔ (b) after Move to → No folder C is back in Today → ""
- ✔ the folder still holds E → ""

![UJ-CHAT-007-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-10.png)

## Step 11 ✔ Pin the folder, reload, unpin it

- ✔ the folder shows the pin mark after Pin → ""
- ✔ the folder menu now offers Unpin (folder is pinned) → "Rename | Unpin | Delete…"
- ℹ pinned folder placement: above the other folders, not inside the Pinned group → {"top": "qa5-f7-12161644"}
- ✔ after reload the folder is still pinned (menu offers Unpin) `[D17]` → "Rename | Unpin | Delete…"
- ✔ after Unpin the folder menu offers Pin again and the pin mark is gone → "Rename | Pin | Delete…"
- ✔ the folder still holds E → ""

![UJ-CHAT-007-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-11.png)
![UJ-CHAT-007-11-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-11-reload.png)
![UJ-CHAT-007-11-unpinned.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-11-unpinned.png)

## Step 12 ✔ Rename the folder; the name stays after reload and E stays inside

- ✔ the folder shows the new name after reload → "qa5-f7-ren-12161644"
- ✔ E is still inside the renamed folder → ""

![UJ-CHAT-007-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-12.png)

## Step 13 ✔ Reload: everything is kept and the order is unchanged

- ✔ the folder holds E, the second folder holds D → ""
- ✔ C, A and B are in Today, A is not pinned → ""
- ✔ the order of the run's chats in Today is unchanged → "238,237,236 → 238,237,236"

![UJ-CHAT-007-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-13.png)

## Step 14 ✔ Delete chat A: confirm, gone from the list, from search and after reload

- ✔ a confirm dialog names the chat → "Delete chat This can't be undone. Delete QA5-C7-A-12161644? Cancel Delete"
- ✔ A is gone from the list → ""
- ✔ search finds no match for A → ""
- ✔ A is still gone after reload → ""

![UJ-CHAT-007-14.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-14.png)
![UJ-CHAT-007-14-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-14-confirm.png)

## Step 15 ✔ A toolkit run adds no "Toolkit conversation" row (NG #3432)

- ℹ toolkit run result → {"status": "ok"}
- ✔ no "Toolkit conversation: 120" row in the list or in search → "0 row(s)"

![UJ-CHAT-007-15.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-15.png)
![UJ-CHAT-007-15-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-15-run.png)

## Step 16 ✔ Cleanup: delete both folders; what happens to their chats

- ℹ folder delete dialog (qa5-f7-ren-12161644) → "Delete folder This can't be undone. Delete qa5-f7-ren-12161644? Cancel Delete"
- ℹ folder delete dialog (qa5-f7b-12161644) → "Delete folder This can't be undone. Delete qa5-f7b-12161644? Cancel Delete"
- ✔ deleting a folder that holds a chat removes the folder `[D18]` → "folders left after reload: 0"
- ℹ chats of the deleted folders → {"E_inToday": true, "E_rows": 1, "D_inToday": true, "D_rows": 1}

![UJ-CHAT-007-16.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-16.png)
![UJ-CHAT-007-16-confirm-a.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-16-confirm-a.png)
![UJ-CHAT-007-16-confirm-b.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-16-confirm-b.png)

