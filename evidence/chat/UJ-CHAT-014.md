# UJ-CHAT-014 — Change my mind while editing a sent message: latest run

**Corresponds to Old app** · run `12151310` · published 2026-12-15 13:16 UTC · factory · round · demo.elitea.ai · journey verdict **PASS** · old app **WORKS** · priority 1

Journey: [UJ-CHAT-014](../../journeys/chat/UJ-CHAT-014-edit-undo.md) · spec: [UJ-CHAT-014-edit-undo.js](../../specs/chat/journeys/UJ-CHAT-014-edit-undo.js) · report: [2026-12-15-factory.md](../../reports/chat/2026-12-15-factory.md) · [history](../../history/chat/UJ-CHAT-014.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-014-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-014-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Setup: none (the chat is the journey)


![UJ-CHAT-014-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-014-0.png)

## Step 1 ✔ New chat; turn 1 with its marker

- ✔ the reply ends with its marker → "Moonlight stitches silver on the sea,\nTides hum softly, wild and free.\nRef: QA5-C14A-12151310"

![UJ-CHAT-014-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-014-1.png)

## Step 2 ✔ Edit → other text → Cancel: the original is back, no new reply

- ✔ the original question is shown again → "autotest_user admin\nWrite a short poem about the sea: two poem lines, then a third line that is exactly: Ref: QA5-C14A-12151310\nless than a minute ago"
- ✔ still 1 turn and no new reply → "{\"user\":1,\"reply\":1}"
- ✔ the discarded text appears nowhere → ""

![UJ-CHAT-014-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-014-2.png)
![UJ-CHAT-014-2-cancelled.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-014-2-cancelled.png)

## Step 3 ✔ Edit → clear the text: Save and apply is disabled

- ✔ Save and apply is disabled for empty text → "true"

![UJ-CHAT-014-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-014-3.png)
![UJ-CHAT-014-3-empty.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-014-3-empty.png)

## Step 4 ✔ Edit → new text → Save and apply: the question and its reply are replaced

- ✔ the new reply carries the edited marker → "Stars stitch silver dreams across the night,\nEach one a whisper of distant light.\nRef: QA5-C14E-12151310"
- ✔ my message shows the edited text → "autotest_user admin\nWrite a short poem about the stars: two poem lines, then a third line that is exactly: Ref: QA5-C14E-12151310\nless than a minute ago"
- ✔ still 1 turn → "{\"user\":1,\"reply\":1}"
- ✔ the first poem question and reply are gone → "gone"

![UJ-CHAT-014-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-014-4.png)
![UJ-CHAT-014-4-edited.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-014-4-edited.png)

## Step 5 ✔ Reload: the edited question and its reply are still there

- ✔ after reload: 1 turn → "{\"user\":1,\"reply\":1}"
- ✔ after reload the edited marker is shown and the original one is not → " when: 1 check\nExecution details\n\nStars stitch silver dreams across the night,\nEach one a whisper of distant light.\nRef: QA5-C14E-12151310\n\nDone · 1 of 1 checks · model-reviewed\nless than a minute ago"

![UJ-CHAT-014-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-014-5.png)

