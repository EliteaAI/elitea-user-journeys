# UJ-ARTIFACT-009 — A pipeline with an Artifact node produces files: latest run

**KNOWN** · run `12041429` · published 2026-12-07 06:01 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **KNOWN (D5)** · old app **NOT OBSERVED** · priority 1

Journey: [UJ-ARTIFACT-009](../../journeys/artifact/UJ-ARTIFACT-009-pipeline-writes.md) · spec: [UJ-ARTIFACT-009-pipeline-writes.js](../../specs/artifact/journeys/UJ-ARTIFACT-009-pipeline-writes.js) · report: [2026-12-02-dzianisslava.md](../../reports/artifact/2026-12-02-dzianisslava.md) · [history](../../history/artifact/UJ-ARTIFACT-009.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-009-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-009-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D5** reproduced

## Step 0 ✔ Seed a bucket, an Artifact toolkit and a pipeline with one toolkit node (API)

- ✔ bucket, toolkit and pipeline exist → "200,201,201,201"

![UJ-ARTIFACT-009-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-009-0.png)

## Step 1 ✔ Open the pipeline: its Flow node and Tools panel both show the toolkit attached

- ✔ the WriteFile node already shows the attached toolkit → "QA5-pipe-tk-12041429 › create_file"
- ✔ the Tools panel lists the same toolkit as attached → "QA5-pipe-tk-12041429"

![UJ-ARTIFACT-009-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-009-1.png)
![UJ-ARTIFACT-009-1-attached.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-009-1-attached.png)

## Step 2 ✘ Chat: trigger the pipeline (one unattended toolkit node, no input needed)

- ✔ the pipeline finishes and replies (not a silent timeout) → "Elitea\n\nNode \"WriteFile\" uses the \"QA5-pipe-tk-12041429\" toolkit, which is not attached to this pipeline. Attach \"QA5-pipe-tk-12041429\" under Tools → Toolkit, then run the pipeline again.\n\nDetails for support\nless than a minute ago"
- ✘ the pipeline writes the file instead of answering with a toolkit-attachment error `[D5]` → "Elitea\n\nNode \"WriteFile\" uses the \"QA5-pipe-tk-12041429\" toolkit, which is not attached to this pipeline. Attach \"QA5-pipe-tk-12041429\" under Tools → Toolkit, then run the pipeline again.\n\nDetails for support\nless than a minute ago"
- ℹ step 3 skipped → "no file was written (D5)"

![UJ-ARTIFACT-009-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-009-2.png)
![UJ-ARTIFACT-009-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-009-2-reply.png)

## Step 3 ✔ Open the bucket: the file exists with this run's marker

- ℹ skipped → "no file was written (D5)"

![UJ-ARTIFACT-009-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-009-3.png)

