# UJ-ARTIFACT-013 — An agent reads an image and big files: latest run

**KNOWN** · run `12071331` · published 2026-12-07 10:44 UTC · dzianisslava · rerun · demo.elitea.ai 35 · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-ARTIFACT-013](../../journeys/artifact/UJ-ARTIFACT-013-agent-reads-media.md) · spec: [UJ-ARTIFACT-013-agent-reads-media.js](../../specs/artifact/journeys/UJ-ARTIFACT-013-agent-reads-media.js) · report: [2026-12-07-1044-dzianisslava-rerun.md](../../reports/artifact/2026-12-07-1044-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-013.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-013-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D7** reproduced · **D8** reproduced

## Step 0 ✔ Seed a bucket with an image and two large text files, the Artifact toolkit and an agent (API)

- ✔ bucket, files, toolkit and agent exist → "200,201/201,201,201,201"

![UJ-ARTIFACT-013-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-0.png)

## Step 1 ✘ An image is uploaded through the UI and the agent tells the text drawn in it

- ✘ the PNG uploads (the server answers 2xx) `[D7]` → "403"
- ✘ the reply contains the text drawn in the image (this run's marker) `[D7]` → "I checked the available files: qa5-pic.png is not present. Only qa5-medium.txt and qa5-xlarge.txt are available, so I can’t read or transcribe the image."

![UJ-ARTIFACT-013-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-1.png)
![UJ-ARTIFACT-013-1-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-1-reply.png)
![UJ-ARTIFACT-013-1-upload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-1-upload.png)

## Step 2 ✔ A file of about 80k characters is read in full

- ✔ the reply quotes the last line of the file → "Last: ART-12071331-M"
- ✔ no size-limit error is reported for it → "Last: ART-12071331-M"

![UJ-ARTIFACT-013-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-2.png)
![UJ-ARTIFACT-013-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-2-reply.png)

## Step 3 ✔ A file of about 300k characters hits the size limit

- ✔ the reply reports a size limit → "The tool returned that qa5-xlarge.txt is too large for a full read: it has 292,465 characters/bytes, exceeding the 200,000-character limit. It contains 7,501 lines."
- ✔ the last line of the file is not returned → "The tool returned that qa5-xlarge.txt is too large for a full read: it has 292,465 characters/bytes, exceeding the 200,000-character limit. It contains 7,501 lines."

![UJ-ARTIFACT-013-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-3.png)
![UJ-ARTIFACT-013-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-3-reply.png)

## Step 4 ✘ A line range of the large file is read

- ✘ the reply quotes the first line (this run's marker) `[D8]` → "The tool again returned content_too_large and treated the request as a full-file read, so it did not return lines 1–3. I can’t quote the first line exactly."

![UJ-ARTIFACT-013-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-4.png)
![UJ-ARTIFACT-013-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-4-reply.png)

