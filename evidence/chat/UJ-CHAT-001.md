# UJ-CHAT-001 — Ask a model and keep talking: latest run

**Corresponds to Old app** · run `12161618` · published 2026-12-16 13:15 UTC · marara-h · rerun · demo.elitea.ai · journey verdict **PASS with defects** · old app **WORKS** · priority 1

Journey: [UJ-CHAT-001](../../journeys/chat/UJ-CHAT-001-keep-talking-to-a-model.md) · spec: [UJ-CHAT-001-keep-talking-to-a-model.js](../../specs/chat/journeys/UJ-CHAT-001-keep-talking-to-a-model.js) · report: [2026-12-16-1315-marara-h-rerun.md](../../reports/chat/2026-12-16-1315-marara-h-rerun.md) · [history](../../history/chat/UJ-CHAT-001.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-001-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-PASS.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** not reproduced

## Step 0 ✔ Setup: the project default model (reference value only)


![UJ-CHAT-001-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-0.png)

## Step 1 ✔ New chat: blank conversation with the default model

- ✔ composer is empty → ""
- ✔ no messages in the new chat → "0"
- ✔ model chip shows the project default model → "chip \"GPT-5.6-Terra\" · project default \"GPT-5.6-Terra\""

![UJ-CHAT-001-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-1.png)

## Step 2 ✔ Send the first message: the reply streams in and ends with the marker

- ✔ a live run is shown while the reply is produced (Stop button) → "stop seen: true"
- ✔ the reply text appears progressively (streamed) → "answer lengths: 111,249,329,329… (12 samples)"
- ✔ the reply ends with this run's marker → " above the sea,\nIts silver beam untangles drifting mist.\nLYNX12161618 stands watch upon the stone,\nA steadfast star where storm-dark waters twist.\nGulls wheel like letters through the salted air,\nOld bells remember every sailor’s plea.\nBy dawn, its lantern crowns the quiet foam,\nRef: QA5-C1-
- ✔ the chat is saved: URL is /chat/<id> → "https://demo.elitea.ai/app/chat/226"
- ✔ the composer is empty and usable again → ""

![UJ-CHAT-001-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-2.png)
![UJ-CHAT-001-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-2-reply.png)
![UJ-CHAT-001-2-streaming.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-2-streaming.png)

## Step 3 ✔ Follow-up: the answer uses the earlier context

- ✔ the follow-up reply recalls the name from the first reply (conversation context) → "LYNX12161618"
- ✔ both of my messages are in the transcript → "2"
- ℹ automatic continuation turns → {"count": 0}

![UJ-CHAT-001-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-3.png)
![UJ-CHAT-001-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-3-reply.png)

## Step 4 ✔ Auto-name: the conversation appears in the Chats list with a name taken from the exchange

- ✔ the conversation has a row in the Chats list (Today) → "row 226"
- ✔ the row has an automatic name (not empty, not "New Chat") → "Lighthouse Poem With Identifier"
- ✔ the chat is retitled from its first exchange (not left as the cut of the first message) `[D1]` → "first \"Lighthouse Poem With Identifier\" · after 45 s \"Lighthouse Poem With Identifier\""

![UJ-CHAT-001-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-4.png)
![UJ-CHAT-001-4-row-titled.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-4-row-titled.png)
![UJ-CHAT-001-4-row.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-4-row.png)

## Step 5 ✔ Reload: the whole conversation is still there

- ✔ URL still points at the same chat → "https://demo.elitea.ai/app/chat/226"
- ✔ both of my messages are shown after reload → "2"
- ✔ the first reply with its marker is shown after reload → "the salted air,\nOld bells remember every sailor’s plea.\nBy dawn, its lantern crowns the quiet foam,\nRef: QA5-C1-12161618 | LYNX12161618"
- ✔ the follow-up reply is shown after reload → "LYNX12161618"

![UJ-CHAT-001-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-5.png)

## Step 6 ✔ Reopen from the Chats list: leave for a new chat, select the row, the history is back

- ✔ left the conversation (blank new chat) → "https://demo.elitea.ai/app/chat"
- ✔ the row keeps its name → "before \"Lighthouse Poem With Identifier\" · now \"Lighthouse Poem With Identifier\""
- ✔ the selected row opens the same chat → "https://demo.elitea.ai/app/chat/226"
- ✔ the history is back: first reply with marker, follow-up with the name → "the salted air,\nOld bells remember every sailor’s plea.\nBy dawn, its lantern crowns the quiet foam,\nRef: QA5-C1-12161618 | LYNX12161618"

![UJ-CHAT-001-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-6.png)

