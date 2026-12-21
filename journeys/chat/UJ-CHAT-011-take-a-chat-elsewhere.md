---
id: "UJ-CHAT-011"
title: "Take a chat elsewhere"
priority: "1"
area: "chat"
feature: "chat"
round_journey: "J11"
spec: "specs/chat/journeys/UJ-CHAT-011-take-a-chat-elsewhere.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "conversations export/share (check TMS)"
written: "2026-12-09 marara-h"
report: "reports/chat/2026-12-09-marara-h.md"
---

# UJ-CHAT-011 — Take a chat elsewhere

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Take a chat elsewhere: duplicate, export (md/json), playback, share by link, archive |
| Old app path | chat ⋮ Playback / Duplicate / Export / Share (no Fork, no Archive) |
| Old TMS / auto cases | conversations export/share (check TMS) |
| NG app equivalent | ⋮ duplicate / fork / export-md, -json / playback / share-by-link / archive; `shell-chats-archived` |
| Spec | [`UJ-CHAT-011-take-a-chat-elsewhere.js`](../../specs/chat/journeys/UJ-CHAT-011-take-a-chat-elsewhere.js) · `./run.sh UJ-CHAT-011` from `specs/chat/` |
| Evidence (latest run) | [UJ-CHAT-011 evidence](../../evidence/chat/UJ-CHAT-011.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/chat.md) |

Goal: *"I reuse, save or show a chat: copy it to try another direction, download it, replay it, send a colleague a link, and put chats I'm done with out of the way without losing them."*
Not repeated here: Fork (UJ-CHAT-003 steps 7–10 check the fork, its "(fork)" row and its history; the list ⋯ › Fork is only another way into the same action) · Delete with a confirm (UJ-CHAT-007 step 14) · sharing with teammates (UJ-CHAT-008).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Setup (UI): new chat, turn **∞ To completion** off (on by default) before the first send, then 2 turns, each reply ends with `Ref: QA5-C11-<run>`; rename it `QA5-C11-<run>` | chat 1160, 2 replies with `Ref: QA5-C11-OLD-12141840`, renamed in the UI; ⋯ = Rename / Move to / Playback / Duplicate / Export / Share / Pin on top / Delete ([j11-0.png]([j11-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j11-0.png)), [j11-menu.png]([j11-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j11-menu.png))) | To completion is off (tooltip "Run to completion is off. The run stops at a limit and waits for you."); the chat is in Today with exactly 2 turns (no "Continued automatically" turn); 2 replies carry the marker | [j11-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-0.png), `j11-0-rtc-off.png` |
| 1 | ⋯ → **Duplicate** | a new row `QA5-C11-OLD-… (1)` opens at once, **empty** (participants and settings only, no messages: as the old docs say); the source keeps its 4 messages ([j11-1.png]([j11-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j11-1.png))) | a new row (NG names it `<name> (copy)`) opens with **no messages**; the source still has both turns and the marker | [j11-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-1.png) |
| 2 | ⋯ → **Export** (old: dialog **Without attachments** / **With attachments**, the latter disabled with no files → **Export**; NG: submenu **Markdown (.md)**, then **JSON (.json)**) | dialog "Export chat <name>", Without attachments preselected, "Only chat messages will be exported as a JSON file." → downloads `QA5-C11-OLD-…_<date>_<time>.json.enc`, an **encrypted** file (`ELITEA-CHAT-ENC/1`, AES-256-GCM), unreadable outside ELITEA ([j11-2-dialog.png]([j11-2-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j11-2-dialog.png)), [j11-2.png]([j11-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j11-2.png))) | both files download; each holds both prompts and both replies with the marker; in the JSON the messages are in order (prompt 1, reply 1, prompt 2, reply 2) | [j11-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-2.png) |
| 3 | ⋯ → **Playback**; step through with → | a row `[Playback] <name>` opens with an empty chat and a "Type your message" bar with ◀/▶; each → shows the next message, 4 presses show all 4 in order; no reply is generated; the row is gone after leaving playback ([j11-3a.png]([j11-3a.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j11-3a.png)), [j11-3.png]([j11-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j11-3.png))) | playback opens empty and → shows the messages one by one in order; the source chat is unchanged (still 2 turns) | [j11-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-3.png) |
| 4 | ⋯ → **Share by link** (old **Share** → Create link): expiry **1 hour**, no password → Generate; open the link in a new tab, logged out | dialog "Share Chat": What to include Messages – 4 / Attachments – 0 files, All / Selected messages, Link expiration 1 hour / 24 hours / 7 days (default) / 30 days / Never expires, Password (optional) → "Active links – 1 · All 4 messages · Expires 14 Dec 2026 · Accessed 0 times", **Copy link** (URL `/app/shared/chat/<token>`); logged out the link shows "Shared chat · Read only · Expires …" with all 4 messages and **no composer** ([j11-4-form.png]([j11-4-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j11-4-form.png)), [j11-4-created.png]([j11-4-created.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j11-4-created.png)), [j11-4-open.png]([j11-4-open.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j11-4-open.png))) | the dialog offers 1 hour, 1 day, 7 days, 30 days (⚠ NG docs: no "Never expires"); the link is shown once; logged out it opens the chat read-only with the marker and no composer | [j11-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-4.png), `j11-4-open.png` |
| 5 | Revoke the link; reload the open tab | "Revoke this link? People who have this link will lose access. This can't be undone." → Revoke; the open tab shows "Link not found · This shared chat link is invalid or has been removed." ([j11-4-revoke.png]([j11-4-revoke.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j11-4-revoke.png)), [j11-4-revoked.png]([j11-4-revoked.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j11-4-revoked.png))) | after revoke the tab shows the "unavailable" message and no messages | [j11-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-5.png) |
| 6 | On the duplicate: ⋯ → **Archive** (NG only); open **Archived** | — no Archive in the old menu (also on the duplicate's menu) ([j11-5.png]([j11-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j11-5.png))) | the chat leaves the list and shows under **Archived**; record whether it can be restored. If Archive is disabled (`canArchive`), record it as info, not a failure | [j11-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-6.png) |

Cleanup (not a check): delete the duplicate. Old: deleted 1161 ([j11-6.png]([j11-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j11-6.png))).
To completion: the old app has no such control (NG-only). It is turned off in step 0 so the goal check adds no automatic turns: Duplicate, Export and Playback (steps 1–3) count exactly 2 turns.
Docs vs observed: the step "Duplicate holds the same 2 turns" (plan draft) was wrong for both apps: the old docs (`chat/chat.mdx:105`, "Messages and history are not copied") and NG (`e2e/journeys/chat/chat.duplicate.spec.ts`: "an EMPTY transcript") copy participants and settings only. Old Export gives only an encrypted `.json.enc` (or `.zip` with attachments); NG offers plain Markdown and JSON, so the content check is NG-only. Old Share has a **Never expires** option; NG docs say there is none (parity difference, by design).
Control: if Duplicate opens with messages or the share link fails, repeat it on a fresh 1-turn chat made in the UI; if the share link fails logged out, open it as the owner in a new tab (old: the owner sees the same read-only view, [j11-4-open-owner.png]([j11-4-open-owner.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j11-4-open-owner.png))).
Old-app fixtures: chat 1160 `QA5-C11-OLD-12141840` (kept); duplicate 1161 (deleted); share link revoked.
Fixtures (retest run `12150018`, 2026-12-15, session `pj11`): demo project 19, chat `QA5-C11-12150018`; its duplicate archived, then deleted. Run `12142323` (2026-12-14): chat 140 `QA5-C11-12142323`; duplicate 141 archived, then deleted from Archived; share link revoked. Known: D26 → #3741 (step 3, Playback Forward disabled).
