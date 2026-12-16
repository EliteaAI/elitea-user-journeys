# UJ-CHAT-011 — Take a chat elsewhere: latest run

**FAIL** · run `12161700` · published 2026-12-16 13:15 UTC · marara-h · rerun · demo.elitea.ai · journey verdict **PASS with defects** · old app **WORKS** · priority 1

Journey: [UJ-CHAT-011](../../journeys/chat/UJ-CHAT-011-take-a-chat-elsewhere.md) · spec: [UJ-CHAT-011-take-a-chat-elsewhere.js](../../specs/chat/journeys/UJ-CHAT-011-take-a-chat-elsewhere.js) · report: [2026-12-16-1315-marara-h-rerun.md](../../reports/chat/2026-12-16-1315-marara-h-rerun.md) · [history](../../history/chat/UJ-CHAT-011.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-011-FAIL.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-FAIL.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D26** not reproduced

## Step 0 ✔ Setup (UI): chat QA5-C11-<run> with 2 turns, renamed

- ✔ the chat row shows the new name → "QA5-C11-12161700\nFinished"
- ✔ both replies carry the marker (4 = 2 prompts + 2 replies) → 5

![UJ-CHAT-011-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-0.png)

## Step 1 ✔ Duplicate: a new row opens with no messages; the source is unchanged

- ✔ a second row for the chat appears → [["244", "QA5-C11-12161700 (copy)"], ["243", "QA5-C11-12161700"]]
- ℹ duplicate name → "QA5-C11-12161700 (copy)"
- ✔ the duplicate opens with no messages (participants and settings only, as in the old app) → 0
- ✔ the source still has both turns with the marker → 5

![UJ-CHAT-011-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-1.png)
![UJ-CHAT-011-1-source.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-1-source.png)

## Step 2 ✔ Export: Markdown and JSON hold both turns and the marker, JSON in order

- ℹ files → {"md": "QA5-C11-12161700.md", "json": "QA5-C11-12161700.json", "mdBytes": 619, "jsonBytes": 7235}
- ✔ the .md file holds both prompts → "# QA5-C11-12161700\n\n- Conversation: 243\n- Project: 19\n- Messages: 4\n- Exported: 2026-12-16T13:01:21Z\n\n---\n\n## Mariam Hakobyan — 2026-12-16T13:00:29Z\n\nReply with one short sentence about rivers, then a last line that is exactly: Ref: QA5-C11-12161700\n\n---\n\n## Assistant — 2026-12-16T13
- ✔ the .md file holds the marker of both replies (≥4) → 4
- ✔ the .json file is plain JSON → "{\n  \"id\": \"243\",\n  \"uuid\": \"4fab446e-ffee-43ad-bb65-04258cfbe540\",\n  \"project_id\": \"19\",\n  \"name\": \"QA5-C11-12161700\",\n "
- ✔ the .json file holds the marker of both replies (≥4) → 11
- ✔ in the JSON the first prompt comes before the second → {"iRiv": 404, "iMnt": 2673, "order": [410, 699, 2679]}

![UJ-CHAT-011-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-2.png)
![UJ-CHAT-011-2-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-2-menu.png)

## Step 3 ✔ Playback: opens empty and Forward shows the messages one by one; the source is unchanged

- ✔ playback starts before the first reply (no marker shown in replies yet) → 0
- ✔ Forward is enabled `[D26]` → {"disabled": false}
- ✔ after 4 forward steps all 4 messages are shown (marker ×4) `[D26]` → [1, 2, 3, 4]
- ✔ the messages come in order (rivers before mountains) `[D26]` → "QA5-C11-12161700\nMariam Hakobyan\nReply with one short sentence about rivers, then a last line that is exactly: Ref: QA5-C11-12161700\n1 minute ago\nAssistant\n\nRivers carve landscapes and sustain life.\nRef: QA5-C11-12161700\n\n1 minute ago\nMariam Hakobyan\nNow one short sentence about mountain
- ✔ each Forward step adds content (non-decreasing) `[D26]` → [1, 2, 3, 4]
- ✔ the source still has 4 messages, no new reply → 4

![UJ-CHAT-011-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-3.png)
![UJ-CHAT-011-3-start.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-3-start.png)

## Step 4 ✔ Share by link: expiry 1 hour, no password; logged out the link opens read-only

- ✔ expiry offers 1 hour, 1 day, 7 days, 30 days → ["1 hour", "1 day", "7 days", "30 days"]
- ℹ no "Never expires" option (NG by design; the old app has it) → {"hasNever": false}
- ✔ the dialog shows the new link once → "https://demo.elitea.ai/app/shared/chat/<token>"
- ✔ the link list shows one active link → "Active\nExpires 12/16/2026, 6:02:16 PM · Opened 0\nRevoke"
- ℹ viewer → "logged out (new browser context)"
- ✔ the link opens the chat with both replies' marker → 4
- ✔ the shared view has no composer (read-only) → 0

![UJ-CHAT-011-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-4.png)
![UJ-CHAT-011-4-expiry.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-4-expiry.png)
![UJ-CHAT-011-4-open.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-4-open.png)

## Step 5 ✘ Revoke the link; the open tab shows the link is unavailable

- ✘ the link row now reads revoked or expired → "Active\nExpires 12/16/2026, 6:02:16 PM · Opened 0\nRevoke"
- ✘ the shared view no longer shows the chat → "QA5-C11-12161700 Shared conversation · Read only Mariam Hakobyan 12/16/2026, 5:00:29 PM Reply with one short sentence about rivers, then a last line that is exactly: Ref: QA5-C11-12161700 Assistant 12"
- ✘ the shared view says the link is unavailable → "QA5-C11-12161700 Shared conversation · Read only Mariam Hakobyan 12/16/2026, 5:00:29 PM Reply with one short sentence about rivers, then a last line that is exactly: Ref: QA5-C11-12161700 Assistant 12"

![UJ-CHAT-011-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-5.png)
![UJ-CHAT-011-5-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-5-dialog.png)

## Step 6 ✔ Archive the duplicate; it leaves the list and shows under Archived

- ✔ the duplicate left the chat list → 0
- ✔ the duplicate shows under Archived → {"byId": 0, "byName": 1}
- ℹ restore offered (Unarchive) → true

![UJ-CHAT-011-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-6.png)
![UJ-CHAT-011-6-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-011-6-confirm.png)

