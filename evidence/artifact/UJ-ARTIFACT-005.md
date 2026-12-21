# UJ-ARTIFACT-005 — Use bucket content in chat: latest run

**Corresponds to Old app** · run `12180919` · published 2026-12-21 11:06 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PASS** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-ARTIFACT-005](../../journeys/artifact/UJ-ARTIFACT-005-chat-reads.md) · spec: [UJ-ARTIFACT-005-chat-reads.js](../../specs/artifact/journeys/UJ-ARTIFACT-005-chat-reads.js) · report: [2026-12-21-1106-dzianisslava-rerun.md](../../reports/artifact/2026-12-21-1106-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-005.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-005-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed bucket, file, Artifact toolkit and agent (API)

- ✔ the file is in the bucket → "qa5-facts.txt"

![UJ-ARTIFACT-005-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-0.png)

## Step 1 ✔ The agent reads the stored file and quotes its Seal line

- ✔ the reply quotes this run's Seal line → "Seal: ART-12180919"

![UJ-ARTIFACT-005-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-1.png)
![UJ-ARTIFACT-005-1-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-1-reply.png)

## Step 2 ✔ Attach a file to a chat message

- ✔ the attachment chip shows the file name → "qa5-d.txt"
- ✔ the reply quotes the attached file's Seal line → "Seal: ART-12180919 attached"

![UJ-ARTIFACT-005-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-2.png)
![UJ-ARTIFACT-005-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-2-reply.png)

## Step 3 ✔ The attachment is listed in the chat-attachments bucket

- ✔ the conversation has its own folder (named by its uuid) → "f609623f-e68d-401c-b503-34327a02aa26"
- ✔ qa5-d.txt is inside it → "qa5-d.txt"

![UJ-ARTIFACT-005-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-3.png)
![UJ-ARTIFACT-005-3-attachments.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-3-attachments.png)

