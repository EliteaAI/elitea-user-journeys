# UJ-ARTIFACT-009 — A pipeline with an Artifact node produces files: latest run

**Corresponds to Old app** · run `12181220` · published 2026-12-21 11:06 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **KNOWN (D5)** · old app **NOT OBSERVED** · priority 1

Journey: [UJ-ARTIFACT-009](../../journeys/artifact/UJ-ARTIFACT-009-pipeline-writes.md) · spec: [UJ-ARTIFACT-009-pipeline-writes.js](../../specs/artifact/journeys/UJ-ARTIFACT-009-pipeline-writes.js) · report: [2026-12-21-1106-dzianisslava-rerun.md](../../reports/artifact/2026-12-21-1106-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-009.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-009-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-009-PASS.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D5** not reproduced

## Step 0 ✔ Seed a bucket, an Artifact toolkit and a pipeline with one toolkit node (API)

- ✔ bucket, toolkit and pipeline exist → "200,201,201,201"

![UJ-ARTIFACT-009-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-009-0.png)

## Step 1 ✔ Open the pipeline: its Flow node and Tools panel both show the toolkit attached

- ✔ the WriteFile node already shows the attached toolkit → "QA5-pipe-tk-12181220 › create_file"
- ✔ the Tools panel lists the same toolkit as attached → "QA5-pipe-tk-12181220"

![UJ-ARTIFACT-009-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-009-1.png)
![UJ-ARTIFACT-009-1-attached.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-009-1-attached.png)

## Step 2 ✔ Chat: trigger the pipeline (one unattended toolkit node, no input needed)

- ✔ the pipeline finishes and replies (not a silent timeout) → "Elitea\nFinal Pipeline State JSON (4 keys)\nTree\nRaw JSON\nShow internal keys\nCopy JSON\nfilepath\nstr\n/qa5-pipe-12181220/QA5-pipe-out.txt\nfilename\nstr\nQA5-pipe-out.txt\nbucket\nstr\nqa5-pipe-12181220\nmessage\nstr\nFile 'QA5-pipe-out.txt' created successfully\nless than a minute ago"
- ✔ the pipeline writes the file instead of answering with a toolkit-attachment error `[D5]` → "Elitea\nFinal Pipeline State JSON (4 keys)\nTree\nRaw JSON\nShow internal keys\nCopy JSON\nfilepath\nstr\n/qa5-pipe-12181220/QA5-pipe-out.txt\nfilename\nstr\nQA5-pipe-out.txt\nbucket\nstr\nqa5-pipe-12181220\nmessage\nstr\nFile 'QA5-pipe-out.txt' created successfully\nless than a minute ago"

![UJ-ARTIFACT-009-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-009-2.png)
![UJ-ARTIFACT-009-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-009-2-reply.png)

## Step 3 ✔ Open the bucket: the file exists with this run's marker

- ✔ the file is in the bucket → "QA5-pipe-out.txt"
- ✔ the file content matches this run's marker → "Ref: ART-12181220"

![UJ-ARTIFACT-009-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-009-3.png)
![UJ-ARTIFACT-009-3-preview.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-009-3-preview.png)

