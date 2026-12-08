# UJ-ARTIFACT-004 — Agent or pipeline produces files, user downloads them: latest run

**Corresponds to Old app** · run `12071330` · published 2026-12-07 10:44 UTC · dzianisslava · rerun · demo.elitea.ai 35 · journey verdict **PASS** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-ARTIFACT-004](../../journeys/artifact/UJ-ARTIFACT-004-toolkit-writes.md) · spec: [UJ-ARTIFACT-004-toolkit-writes.js](../../specs/artifact/journeys/UJ-ARTIFACT-004-toolkit-writes.js) · report: [2026-12-07-1044-dzianisslava-rerun.md](../../reports/artifact/2026-12-07-1044-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-004.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-004-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-004-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed bucket, Artifact toolkit and agent (API)

- ✔ the agent opens → "QA5-art-writer-12071330"
- ✔ its Artifact toolkit is attached → "QA5-art-tk-12071330"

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

- ✔ the preview shows the marker → "Ref: ART-12071330"

![UJ-ARTIFACT-004-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-004-3.png)

