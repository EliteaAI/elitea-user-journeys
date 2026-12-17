# UJ-ARTIFACT-008 — Have an agent maintain a file: latest run

**Corresponds to Old app** · run `12171633` · published 2026-12-17 14:00 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PASS** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-ARTIFACT-008](../../journeys/artifact/UJ-ARTIFACT-008-agent-keeps-file.md) · spec: [UJ-ARTIFACT-008-agent-keeps-file.js](../../specs/artifact/journeys/UJ-ARTIFACT-008-agent-keeps-file.js) · report: [2026-12-17-1400-dzianisslava-rerun.md](../../reports/artifact/2026-12-17-1400-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-008.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

## Step 0 ✔ Seed a bucket with a notes file, the Artifact toolkit and an agent (API)

- ✔ bucket, file, toolkit and agent exist → "200,201,201,201,201"
- ✔ the notes file shows its Status: draft line → "Title: QA5 notes\nStatus: draft\nSeal: ART-12171633\n\n"

![UJ-ARTIFACT-008-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-008-0.png)

## Step 1 ✔ The agent appends a line

- ✔ the agent answers → "Appended the line to qa5-notes.txt."
- ✔ the file now ends with the added line and keeps the old ones → "Title: QA5 notes\nStatus: draft\nSeal: ART-12171633\n\n\nAdded: ART-12171633.\n\n\nAdded: ART-12171633"

![UJ-ARTIFACT-008-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-008-1.png)
![UJ-ARTIFACT-008-1-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-008-1-reply.png)

## Step 2 ✔ The agent replaces a piece of text

- ✔ the file says Status: final and no longer Status: draft → "Title: QA5 notes\nStatus: final\nSeal: ART-12171633\n\n\nAdded: ART-12171633.\n\n\nAdded: ART-12171633"
- ✔ the other lines are unchanged → "Title: QA5 notes\nStatus: final\nSeal: ART-12171633\n\n\nAdded: ART-12171633.\n\n\nAdded: ART-12171633"

![UJ-ARTIFACT-008-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-008-2.png)
![UJ-ARTIFACT-008-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-008-2-reply.png)

## Step 3 ✔ A failed edit is reported accurately and changes nothing

- ✔ the reply says the text was not found / no edits applied → "No edits were applied to qa5-notes.txt. Normalized OLD block not found in qa5-notes.txt. OLD value: 'no-such-text'"
- ✔ the file is unchanged by the failed edit → "Title: QA5 notes\nStatus: final\nSeal: ART-12171633\n\n\nAdded: ART-12171633.\n\n\nAdded: ART-12171633"

![UJ-ARTIFACT-008-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-008-3.png)
![UJ-ARTIFACT-008-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-008-3-reply.png)

## Step 4 ✔ The agent deletes the file

- ℹ approval prompts clicked in the whole journey → "1"
- ✔ the file is gone from the bucket list → "qa5-notes.txt"

![UJ-ARTIFACT-008-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-008-4.png)
![UJ-ARTIFACT-008-4-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-008-4-bucket.png)
![UJ-ARTIFACT-008-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-008-4-reply.png)

