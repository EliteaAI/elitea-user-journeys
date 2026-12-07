# UJ-ARTIFACT-014 — Chat output becomes an artifact: latest run

**FAIL** · run `12031635` · published 2026-12-03 14:43 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-ARTIFACT-014](../../journeys/artifact/UJ-ARTIFACT-014-chat-output.md) · spec: [UJ-ARTIFACT-014-chat-output.js](../../specs/artifact/journeys/UJ-ARTIFACT-014-chat-output.js) · report: [2026-12-02-dzianisslava.md](../../reports/artifact/2026-12-02-dzianisslava.md) · [history](../../history/artifact/UJ-ARTIFACT-014.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-014-FAIL.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-FAIL.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed an empty bucket, the Artifact toolkit and an agent (API)

- ✔ bucket, toolkit and agent exist → "200,201,201,201"

![UJ-ARTIFACT-014-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-0.png)

## Step 1 ✔ The agent creates a markdown file in chat

- ✔ the reply names the file → "Created qa5-note.md."
- ✔ the file is in the bucket with the requested content → "# QA5 note\nRef: ART-12031635"

![UJ-ARTIFACT-014-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-1.png)
![UJ-ARTIFACT-014-1-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-1-reply.png)

## Step 2 ✘ The chat shows the created file as a file item with the file name

- ✘ a file item with the file name is shown under the reply → "file items: 0"

![UJ-ARTIFACT-014-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-2.png)
![UJ-ARTIFACT-014-2-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-2-chat.png)

## Step 3 ✘ View/Edit on the file item opens the file in the canvas

- ✘ the file item has a View/Edit action → "no file item, so no action"

![UJ-ARTIFACT-014-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-3.png)

## Step 4 ✔ The file can still be edited and saved in its bucket (the way around when the chat has no item)

- ✔ the bucket file holds the edit and the original line → "# QA5 note\nRef: ART-12031635\nEdited: ART-12031635"

![UJ-ARTIFACT-014-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-4.png)

