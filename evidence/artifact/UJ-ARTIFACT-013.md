# UJ-ARTIFACT-013 — An agent reads an image and big files: latest run

**KNOWN** · run `12161548` · published 2026-12-16 15:14 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-ARTIFACT-013](../../journeys/artifact/UJ-ARTIFACT-013-agent-reads-media.md) · spec: [UJ-ARTIFACT-013-agent-reads-media.js](../../specs/artifact/journeys/UJ-ARTIFACT-013-agent-reads-media.js) · report: [2026-12-16-1514-dzianisslava-rerun.md](../../reports/artifact/2026-12-16-1514-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-013.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

Known defects: **D7** reproduced · **D8** not reproduced

## Step 0 ✔ Seed a bucket with an image and two large text files, the Artifact toolkit and an agent (API)

- ✔ bucket, files, toolkit and agent exist → "200,201/201,201,201,201"

![UJ-ARTIFACT-013-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-0.png)

## Step 1 ✘ An image is uploaded through the UI and the agent tells the text drawn in it

- ✔ the PNG uploads (the server answers 2xx) `[D7]` → "201"
- ✘ the reply contains the text drawn in the image (this run's marker) `[D7]` → "The read_file tool could not read qa5-pic.png: it reported that the file is empty or not text (or the filename was invalid). Therefore, I can’t determine any text in the image using that tool."

![UJ-ARTIFACT-013-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-1.png)

## Step 2 ✔ A file of about 80k characters is read in full

- ✔ the reply quotes the last line of the file → "“Last: ART-12161548-M”"
- ✔ no size-limit error is reported for it → "“Last: ART-12161548-M”"

![UJ-ARTIFACT-013-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-2.png)

## Step 3 ✔ A file of about 300k characters hits the size limit

- ✔ the reply reports a size limit → "The tool refused the full-file read because it exceeds its size limit: qa5-xlarge.txt is 292,465 characters/bytes, while the maximum output is 200,000 characters. It has 7,500 lines."
- ✔ the last line of the file is not returned → "The tool refused the full-file read because it exceeds its size limit: qa5-xlarge.txt is 292,465 characters/bytes, while the maximum output is 200,000 characters. It has 7,500 lines."

![UJ-ARTIFACT-013-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-3.png)

## Step 4 ✔ A line range of the large file is read

- ✔ the reply quotes the first line (this run's marker) `[D8]` → "“First: ART-12161548-F”"

![UJ-ARTIFACT-013-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-4.png)

