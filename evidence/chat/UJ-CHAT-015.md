# UJ-CHAT-015 — Recover from a reply I stopped or don't want: latest run

**Corresponds to Old app** · run `12151311` · published 2026-12-15 13:16 UTC · factory · round · demo.elitea.ai · journey verdict **PASS** · old app **WORKS** · priority 2

Journey: [UJ-CHAT-015](../../journeys/chat/UJ-CHAT-015-stop-regenerate-delete.md) · spec: [UJ-CHAT-015-stop-regenerate-delete.js](../../specs/chat/journeys/UJ-CHAT-015-stop-regenerate-delete.js) · report: [2026-12-15-factory.md](../../reports/chat/2026-12-15-factory.md) · [history](../../history/chat/UJ-CHAT-015.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-015-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-015-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Setup: none (the chat is the journey)


![UJ-CHAT-015-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-015-0.png)

## Step 1 ✔ New chat; long story; Stop while it streams: partial text stays

- ✔ the reply is streaming → "true"
- ✔ the stopped reply keeps its partial text → "length 573"
- ✔ the stopped reply did not reach the marker → "m. It mourned in rain. And on certain\n\nRun stopped\n\nExecution was cancelled.\n\nDetails for support\nless than a minute ago"
- ✔ the composer is usable again (send button, no stop) → ""

![UJ-CHAT-015-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-015-1.png)
![UJ-CHAT-015-1-stopped.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-015-1-stopped.png)

## Step 2 ✔ Regenerate the stopped reply: a full reply, same question

- ✔ the stopped reply offers Regenerate → "1"
- ✔ the regenerated reply reaches the marker → "estless and full of old stories.\n\nAbove him, the stars appeared one by one.\n\nAnd from Saint Orlan’s Fire, the beam turned through the night, steady as memory, faithful as hope.\n\nRef: QA5-C15A-12151311"
- ✔ still 1 turn: the question is unchanged → "{\"user\":1,\"reply\":1}"

![UJ-CHAT-015-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-015-2.png)
![UJ-CHAT-015-2-regenerated.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-015-2-regenerated.png)

## Step 3 ✔ Delete → dialog → Cancel: everything stays

- ✔ the confirmation dialog asks about deleting the message → "Delete message This also removes the question it answers, and neither can be restored. Are you sure you want to delete this message? Cancel Delete"
- ✔ the dialog is closed → ""
- ✔ the question and the reply are still there → "{\"user\":1,\"reply\":1}"

![UJ-CHAT-015-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-015-3.png)
![UJ-CHAT-015-3-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-015-3-dialog.png)

## Step 4 ✔ Delete → confirm: the reply and its question are gone

- ✔ the reply is gone → "{\"user\":0,\"reply\":0}"
- ✔ its question is gone too → "{\"user\":0,\"reply\":0}"

![UJ-CHAT-015-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-015-4.png)
![UJ-CHAT-015-4-deleted.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-015-4-deleted.png)

## Step 5 ✔ Reload: the chat agrees

- ✔ after reload no turn and no marker are shown → "{\"user\":0,\"reply\":0}"

![UJ-CHAT-015-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-015-5.png)
![UJ-CHAT-015-5-reloaded.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-015-5-reloaded.png)

