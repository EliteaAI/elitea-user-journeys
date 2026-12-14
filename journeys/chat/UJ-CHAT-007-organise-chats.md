---
id: "UJ-CHAT-007"
title: "Keep many chats organised and find one fast"
priority: "1"
area: "chat"
feature: "chat"
round_journey: "J7"
spec: "specs/chat/journeys/UJ-CHAT-007-organise-chats.js"
old_status: "NOT OBSERVED"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "\"Pinned Conversation Appears Only in Pinned Section\", conversations search criticals; ~20 auto (folders, pin, search, delete)"
written: "2026-12-09 marara-h"
report: "reports/chat/2026-12-09-marara-h.md"
---

# UJ-CHAT-007 — Keep many chats organised and find one fast

Priority **1** · old app **NOT OBSERVED**

| | |
|---|---|
| Goal | Keep many chats organised and find one fast: search finds an older chat behind Show more, pin/unpin a chat and a folder, rename, move chats into and out of folders (menu and drag and drop), all kept after a reload, delete a chat |
| Old app path | chat ⋮ Rename / Move to › Create folder, Back to the list, folders / Pin on top / Delete; header search, new folder |
| Old TMS / auto cases | "Pinned Conversation Appears Only in Pinned Section", conversations search criticals; ~20 auto (folders, pin, search, delete) |
| NG app equivalent | rail `shell-chats-*` (search, new-folder, folder, more), ⋮ `conversationMenu.ts`, `FolderMenu.tsx`, `MoveToFolderDialog.tsx` |
| Spec | [`UJ-CHAT-007-organise-chats.js`](../../specs/chat/journeys/UJ-CHAT-007-organise-chats.js) · `./run.sh UJ-CHAT-007` from `specs/chat/` |
| Evidence (latest run) | [UJ-CHAT-007 evidence](../../evidence/chat/UJ-CHAT-007.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/chat.md) |

Goal: *"I have many chats. I keep the important ones on top, group the rest in folders, find any chat by name even if it is far down the list, and the order is still there tomorrow."*
Project: one that already has many chats in several date groups (demo **QA TEAM**, project 21 / old **Private**). Chats created in the run show under **Today**; chats are not seeded with older dates.
Not repeated here: reopening a chat from its row (UJ-CHAT-001 steps 4–6). Delete with a confirm is also in UJ-SKILL-006 step 9. It stays here on purpose and adds the search and reload checks. Duplicate / Fork / Export / Playback / Share / Archive → J11.

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Setup (API): chats `QA5-C7-A…E-<run>` and artifact toolkit `qa5-c7-tk-<run>`; the oldest unique chat of the listing is the search target | — | A–E show under **Today** | [j7-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-0.png) |
| 1 | Look at the Chats list; open a long group's **Show more** | groups Pinned / folders / This Week … | groups **Pinned**, folders, **Today**, **Previous 7 days**, **Previous 30 days**, **Older**; **Show more** loads more rows | [j7-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-1.png), `j7-1-show-more.png` |
| 2 | **Search chats** (🔍) → the name of the older chat; then clear | 🔍 icon | only the older chat is shown (inside its date group); clearing brings the full list back | [j7-2-search.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-2-search.png), `j7-2-search-open.png` |
| 3 | Chat A: ⋯ → **Pin** (old **Pin on top**) | Pin on top | A shows in **Pinned** only once, not also in Today; the menu now offers **Unpin** | [j7-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-3.png) |
| 4 | Reload; then A: ⋯ → **Unpin** | — | after the reload A is still pinned and shown once; after Unpin it is back in Today and gone from Pinned | [j7-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-4.png), `j7-4-unpinned.png` |
| 5 | Chat B: ⋯ → **Rename** → `QA5-C7-REN-<run>`; reload; search the new name | Rename | the new name is kept after the reload; search finds it | [j7-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-5.png) |
| 6 | Header **New folder** → `qa5-f7-<run>` | folder+ icon | the folder row appears | [j7-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-6.png) |
| 7 | Chat C: ⋯ → **Move to folder…** (old **Move to ›**) → `qa5-f7-<run>` | Move to › folders | the dialog "Move "C" to" lists the folders + **No folder**; C sits under the folder and has left Today | [j7-7-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-7-dialog.png), `j7-7.png` |
| 8 | Chat D: ⋯ → Move to → **Create folder** `qa5-f7b-<run>` | Move to › **Create folder** | NG has no create-from-move (parity difference, recorded as info): the folder is created in the header, then D moves into it | [j7-8-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-8-dialog.png), `j7-8.png` |
| 9 | Drag chat E onto `qa5-f7-<run>` (closed) | dashed outline on the target folder | the closed folder opens; E is in the folder | [j7-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-9.png) |
| 10 | Move C out: (a) drag it to the drop-out area; (b) move it in again and ⋯ → Move to → **No folder** (old **Back to the list**) | Back to the list | "Drop here to take it out of the folder" appears while dragging; C is back in Today both times; the folder still holds E | [j7-10a-dragging.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-10a-dragging.png), `j7-10a.png`, `j7-10b.png` |
| 11 | Folder ⋯ → **Pin**; reload; folder ⋯ → **Unpin** | a pinned folder sits in Pinned ("interview preperation") | the folder shows the pin mark and **Unpin**, and is still pinned after the reload (**D17**); Unpin removes the mark | [j7-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-11.png), `j7-11-reload.png`, `j7-11-unpinned.png` |
| 12 | Folder ⋯ → **Rename** → `qa5-f7-ren-<run>`; reload | folders "New folder_edited" | the new name is kept; E is still inside | [j7-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-12.png) |
| 13 | Reload | — | everything kept: the folder holds E, the second folder holds D, C/A/B in Today, the order unchanged | [j7-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-13.png) |
| 14 | Chat A: ⋯ → **Delete…** → confirm; search A's name; reload | Delete → confirm | the dialog names the chat; A is gone, search shows no match, still gone after the reload | [j7-14-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-14-confirm.png), `j7-14.png` |
| 15 | Run a toolkit tool from its page; open Chats and search "Toolkit conversation: <id>" (NG #3432) | — | no "Toolkit conversation: N" row in the list or in search | [j7-15-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-15-run.png), `j7-15.png` |
| 16 | Folders ⋯ → **Delete…** → confirm (both folders hold a chat); reload | — | the folders are gone (**D18**); record what happens to E and D | [j7-16.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-007-16.png) |

Docs vs observed: NG Move to folder… is a dialog without "Create folder" (old: submenu with Create folder). A pinned NG folder shows a pin mark above the other folders, not inside the Pinned group (old: inside Pinned).
Control for J7: `specs/ctrl-folder-pin.js` — pin a new folder, then open a second tab: separates "the pin is not saved" (D17) from the spec's reload. D18 control (manual, API): a folder holding one chat → DELETE 500; the same folder emptied → 204.
