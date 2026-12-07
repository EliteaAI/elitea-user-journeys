# UJ-ARTIFACT-005 — Use bucket content in chat: latest run

**Corresponds to Old app** · run `12021632` · published 2026-12-02 13:33 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **PASS** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-ARTIFACT-005](../../journeys/artifact/UJ-ARTIFACT-005-chat-reads.md) · spec: [UJ-ARTIFACT-005-chat-reads.js](../../specs/artifact/journeys/UJ-ARTIFACT-005-chat-reads.js) · report: [2026-12-02-dzianisslava.md](../../reports/artifact/2026-12-02-dzianisslava.md) · [history](../../history/artifact/UJ-ARTIFACT-005.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

## Step 0 ✔ Seed bucket, file, Artifact toolkit and agent (API)

- ✔ the file is in the bucket → "qa5-facts.txt"

![UJ-ARTIFACT-005-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-0.png)

## Step 1 ✔ The agent reads the stored file and quotes its Seal line

- ✔ the reply quotes this run's Seal line → "Seal: ART-12021632"

![UJ-ARTIFACT-005-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-1.png)
![UJ-ARTIFACT-005-1-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-1-reply.png)

## Step 2 ✔ Attach a file to a chat message

- ✔ the attachment chip shows the file name → "qa5-d.txt"
- ✔ the reply quotes the attached file's Seal line → "Seal: ART-12021632 attached"

![UJ-ARTIFACT-005-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-2.png)
![UJ-ARTIFACT-005-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-2-reply.png)

## Step 3 ✔ The attachment is listed in the chat-attachments bucket

- ✔ the conversation has its own folder (named by its uuid) → "5f775a0f-6d3f-4a48-8f39-9ee48a9d39d9"
- ✔ qa5-d.txt is inside it → "qa5-d.txt"

![UJ-ARTIFACT-005-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-3.png)
![UJ-ARTIFACT-005-3-attachments.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-3-attachments.png)

