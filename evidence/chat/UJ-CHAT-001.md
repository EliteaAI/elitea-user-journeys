# UJ-CHAT-001 — Ask a model and keep talking: latest run

**KNOWN** · run `12151226` · published 2026-12-15 12:29 UTC · factory · rerun · demo.elitea.ai · journey verdict **PASS with defects** · old app **WORKS** · priority 1

Journey: [UJ-CHAT-001](../../journeys/chat/UJ-CHAT-001-keep-talking-to-a-model.md) · spec: [UJ-CHAT-001-keep-talking-to-a-model.js](../../specs/chat/journeys/UJ-CHAT-001-keep-talking-to-a-model.js) · report: [2026-12-15-1229-factory-rerun.md](../../reports/chat/2026-12-15-1229-factory-rerun.md) · [history](../../history/chat/UJ-CHAT-001.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-001-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Setup: the project default model (reference value only)


![UJ-CHAT-001-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-0.png)

## Step 1 ✔ New chat: blank conversation with the default model

- ℹ project switched in storage → {"from": null, "to": "44"}
- ✔ composer is empty → ""
- ✔ no messages in the new chat → "0"
- ✔ model chip shows the project default model → "chip \"GPT-5.6-Terra\" · project default \"GPT-5.6-Terra\""

![UJ-CHAT-001-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-1.png)

## Step 2 ✔ Send the first message: the reply streams in and ends with the marker

- ✔ a live run is shown while the reply is produced (Stop button) → "stop seen: true"
- ✔ the reply text appears progressively (streamed) → "answer lengths: 51,125,216,280,280… (10 samples)"
- ✔ the reply ends with this run's marker → "On blackened cliffs, the salt wind sings,\nA lantern wakes where midnight clings.\nLYNX12151226 keeps watch alone,\nIts beam sweeps far across the foam.\nBelow, the restless waters roar,\nAbove, the stars adorn the shore.\nIt guides lost sails through shadowed sea,\nRef: QA5-C1-12151226"
- ✔ the chat is saved: URL is /chat/<id> → "https://demo.elitea.ai/app/chat/33"
- ✔ the composer is empty and usable again → ""

![UJ-CHAT-001-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-2.png)
![UJ-CHAT-001-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-2-reply.png)
![UJ-CHAT-001-2-streaming.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-2-streaming.png)

## Step 3 ✔ Follow-up: the answer uses the earlier context

- ✔ the follow-up reply recalls the name from the first reply (conversation context) → "LYNX12151226"
- ✔ both of my messages are in the transcript → "2"
- ℹ automatic continuation turns → {"count": 0}

![UJ-CHAT-001-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-3.png)
![UJ-CHAT-001-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-3-reply.png)

## Step 4 ✘ Auto-name: the conversation appears in the Chats list with a name taken from the exchange

- ✔ the conversation has a row in the Chats list (Today) → "row 33"
- ✔ the row has an automatic name (not empty, not "New Chat") → "Write an eight-line poem about a lighthouse. Name"
- ✘ the chat is retitled from its first exchange (not left as the cut of the first message) `[D1]` → "first \"Write an eight-line poem about a lighthouse. Name\" · after 45 s \"Write an eight-line poem about a lighthouse. Name\""

![UJ-CHAT-001-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-4.png)
![UJ-CHAT-001-4-row-titled.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-4-row-titled.png)
![UJ-CHAT-001-4-row.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-4-row.png)

## Step 5 ✔ Reload: the whole conversation is still there

- ✔ URL still points at the same chat → "https://demo.elitea.ai/app/chat/33"
- ✔ both of my messages are shown after reload → "2"
- ✔ the first reply with its marker is shown after reload → " restless waters roar,\nAbove, the stars adorn the shore.\nIt guides lost sails through shadowed sea,\nRef: QA5-C1-12151226 | LYNX12151226"
- ✔ the follow-up reply is shown after reload → "LYNX12151226"

![UJ-CHAT-001-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-5.png)

## Step 6 ✔ Reopen from the Chats list: leave for a new chat, select the row, the history is back

- ✔ left the conversation (blank new chat) → "https://demo.elitea.ai/app/chat"
- ✔ the row keeps its name → "before \"Write an eight-line poem about a lighthouse. Name\" · now \"Write an eight-line poem about a lighthouse. Name\""
- ✔ the selected row opens the same chat → "https://demo.elitea.ai/app/chat/33"
- ✔ the history is back: first reply with marker, follow-up with the name → " restless waters roar,\nAbove, the stars adorn the shore.\nIt guides lost sails through shadowed sea,\nRef: QA5-C1-12151226 | LYNX12151226"

![UJ-CHAT-001-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-001-6.png)

