# UJ-ARTIFACT-014 — Chat output becomes an artifact: latest run

**KNOWN** · run `12181801` · published 2026-12-21 11:06 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-ARTIFACT-014](../../journeys/artifact/UJ-ARTIFACT-014-chat-output.md) · spec: [UJ-ARTIFACT-014-chat-output.js](../../specs/artifact/journeys/UJ-ARTIFACT-014-chat-output.js) · report: [2026-12-21-1106-dzianisslava-rerun.md](../../reports/artifact/2026-12-21-1106-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-014.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-014-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D9** reproduced

## Step 0 ✔ Seed an empty bucket, the Artifact toolkit and an agent (API)

- ✔ bucket, toolkit and agent exist → "200,201,201,201"

![UJ-ARTIFACT-014-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-0.png)

## Step 1 ✔ The agent creates a markdown file in chat

- ✔ the reply names the file → "qa5-note.md"
- ✔ the file is in the bucket with the requested content → "# QA5 note\nRef: ART-12181801"

![UJ-ARTIFACT-014-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-1.png)
![UJ-ARTIFACT-014-1-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-1-reply.png)

## Step 2 ✘ The chat shows the created file as a file item with the file name

- ✘ a file item with the file name is shown under the reply `[D9]` → "file items: 0; dom: P[]<DIV[]<DIV[]<DIV[answer-text-item]<DIV[]<DIV[skill-test-last-response]"

![UJ-ARTIFACT-014-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-2.png)
![UJ-ARTIFACT-014-2-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-2-chat.png)

## Step 3 ✘ View/Edit on the file item opens the file in the canvas

- ✘ the file item has a View/Edit action `[D9]` → "no file item, so no action"

![UJ-ARTIFACT-014-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-3.png)

