# UJ-ARTIFACT-004 — Agent or pipeline produces files, user downloads them: latest run

**Corresponds to Old app** · run `12021612` · published 2026-12-02 13:28 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **PASS** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-ARTIFACT-004](../../journeys/artifact/UJ-ARTIFACT-004-toolkit-writes.md) · spec: [UJ-ARTIFACT-004-toolkit-writes.js](../../specs/artifact/journeys/UJ-ARTIFACT-004-toolkit-writes.js) · report: [2026-12-02-dzianisslava.md](../../reports/artifact/2026-12-02-dzianisslava.md) · [history](../../history/artifact/UJ-ARTIFACT-004.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

## Step 0 ✔ Seed bucket, Artifact toolkit and agent (API)

- ✔ the agent opens → "QA5-art-writer-12021612"
- ✔ its Artifact toolkit is attached → "QA5-art-tk-12021612"

![UJ-ARTIFACT-004-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-004-0.png)

## Step 1 ✔ Ask the agent to create two files

- ℹ approval prompts clicked → "0"
- ✔ the agent answers Done → "Done."

![UJ-ARTIFACT-004-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-004-1.png)
![UJ-ARTIFACT-004-1-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-004-1-reply.png)

## Step 2 ✔ Both files are in the bucket

- ✔ QA5-r1.txt is at the bucket root → "QA5-r1.txt"
- ✔ a reports folder is listed → "reports"
- ✔ reports contains QA5-r2.txt → "QA5-r2.txt"

![UJ-ARTIFACT-004-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-004-2.png)
![UJ-ARTIFACT-004-2-reports.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-004-2-reports.png)

## Step 3 ✔ The file content matches

- ✔ the preview shows the marker → "Ref: ART-12021612"

![UJ-ARTIFACT-004-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-004-3.png)

## Step 4 ✔ Download both as a ZIP

- ✔ the browser receives a .zip → "qa5-out-12021612.zip"

![UJ-ARTIFACT-004-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-004-4.png)

