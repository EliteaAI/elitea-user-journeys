# UJ-CHAT-011 — Take a chat elsewhere: latest run

**Corresponds to Old app** · run `12210026` · published 2026-12-20 20:35 UTC · marara-h · rerun · demo.elitea.ai · journey verdict **PASS with defects** · old app **WORKS** · priority 1

Journey: [UJ-CHAT-011](../../journeys/chat/UJ-CHAT-011-take-a-chat-elsewhere.md) · spec: [UJ-CHAT-011-take-a-chat-elsewhere.js](../../specs/chat/journeys/UJ-CHAT-011-take-a-chat-elsewhere.js) · report: [2026-12-20-2035-marara-h-rerun.md](../../reports/chat/2026-12-20-2035-marara-h-rerun.md) · [history](../../history/chat/UJ-CHAT-011.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-011-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-PASS.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D26** not reproduced

## Step 0 ✔ Setup (UI): chat QA5-C11-<run> with 2 turns, To completion off, renamed

- ✔ To completion is off after the user turns it off → "false"
- ✔ the chat row shows the new name → "QA5-C11-12210026\nFinished"
- ✔ both replies carry the marker (4 = 2 prompts + 2 replies) → 4

![UJ-CHAT-011-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-0.png)
![UJ-CHAT-011-0-rtc-off.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-0-rtc-off.png)

## Step 1 ✔ Duplicate: a new row opens with no messages; the source is unchanged

- ✔ a second row for the chat appears → [["354", "QA5-C11-12210026 (copy)"], ["353", "QA5-C11-12210026"]]
- ℹ duplicate name → "QA5-C11-12210026 (copy)"
- ✔ the duplicate opens with no messages (participants and settings only, as in the old app) → 0
- ✔ the source still has both turns with the marker → 4

![UJ-CHAT-011-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-1.png)
![UJ-CHAT-011-1-source.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-1-source.png)

## Step 2 ✔ Export: Markdown and JSON hold both turns and the marker, JSON in order

- ℹ files → {"md": "QA5-C11-12210026.md", "json": "QA5-C11-12210026.json", "mdBytes": 638, "jsonBytes": 4468}
- ✔ the .md file holds both prompts → "# QA5-C11-12210026\n\n- Conversation: 353\n- Project: 19\n- Messages: 4\n- Exported: 2026-12-20T20:27:51Z\n\n---\n\n## Mariam Hakobyan — 2026-12-20T20:26:58Z\n\nReply with one short sentence about rivers, then a last line that is exactly: Ref: QA5-C11-12210026\n\n---\n\n## Assistant — 2026-12-20T20
- ✔ the .md file holds the marker of both replies (≥4) → 4
- ✔ the .json file is plain JSON → "{\n  \"id\": \"353\",\n  \"uuid\": \"68137530-9627-4c42-86e7-db4dde3f6b20\",\n  \"project_id\": \"19\",\n  \"name\": \"QA5-C11-12210026\",\n "
- ✔ the .json file holds the marker of both replies (≥4) → 4
- ✔ in the JSON the first prompt comes before the second → {"iRiv": 405, "iMnt": 1906, "order": [411, 700, 1912]}

![UJ-CHAT-011-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-2.png)
![UJ-CHAT-011-2-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-2-menu.png)

## Step 3 ✔ Playback: opens empty and Forward shows the messages one by one; the source is unchanged

- ✔ playback starts before the first reply (no marker shown in replies yet) → 0
- ✔ Forward is enabled `[D26]` → {"disabled": false}
- ✔ after 4 forward steps all 4 messages are shown (marker ×4) `[D26]` → [1, 2, 3, 4]
- ✔ the messages come in order (rivers before mountains) `[D26]` → "QA5-C11-12210026\nMariam Hakobyan\nReply with one short sentence about rivers, then a last line that is exactly: Ref: QA5-C11-12210026\n1 minute ago\nAssistant\n\nRivers shape landscapes and sustain countless forms of life.\nRef: QA5-C11-12210026\n\n1 minute ago\nMariam Hakobyan\nNow one short sent
- ✔ each Forward step adds content (non-decreasing) `[D26]` → [1, 2, 3, 4]
- ✔ the source still has 4 messages, no new reply → 4

![UJ-CHAT-011-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-3.png)
![UJ-CHAT-011-3-start.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-3-start.png)

## Step 4 ✔ Share by link: expiry 1 hour, no password; logged out the link opens read-only

- ✔ expiry offers 1 hour, 1 day, 7 days, 30 days → ["1 hour", "1 day", "7 days", "30 days"]
- ℹ no "Never expires" option (NG by design; the old app has it) → {"hasNever": false}
- ✔ the dialog shows the new link once → "https://demo.elitea.ai/app/shared/chat/<token>"
- ✔ the link list shows one active link → "Active\nExpires 12/21/2026, 1:28:46 AM · Opened 0\nRevoke"
- ℹ viewer → "logged out (new browser context)"
- ✔ the link opens the chat with both replies' marker → 4
- ✔ the shared view has no composer (read-only) → 0

![UJ-CHAT-011-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-4.png)
![UJ-CHAT-011-4-expiry.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-4-expiry.png)
![UJ-CHAT-011-4-open.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-4-open.png)

## Step 5 ✔ Revoke the link; the open tab shows the link is unavailable

- ✔ the link row now reads revoked or expired → "Revoked or expired\nExpires 12/21/2026, 1:28:46 AM · Opened 1"
- ✔ the shared view no longer shows the chat → "Link not available This shared conversation link is invalid, has been revoked, or has expired."
- ✔ the shared view says the link is unavailable → "Link not available This shared conversation link is invalid, has been revoked, or has expired."

![UJ-CHAT-011-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-5.png)
![UJ-CHAT-011-5-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-5-dialog.png)

## Step 6 ✔ Archive the duplicate; it leaves the list and shows under Archived

- ✔ the duplicate left the chat list → 0
- ✔ the duplicate shows under Archived → {"byId": 0, "byName": 1}
- ℹ restore offered (Unarchive) → true

![UJ-CHAT-011-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-6.png)
![UJ-CHAT-011-6-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-6-confirm.png)

