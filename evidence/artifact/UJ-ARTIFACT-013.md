# UJ-ARTIFACT-013 — An agent reads an image and big files: latest run

**KNOWN** · run `12210837` · published 2026-12-21 11:06 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-ARTIFACT-013](../../journeys/artifact/UJ-ARTIFACT-013-agent-reads-media.md) · spec: [UJ-ARTIFACT-013-agent-reads-media.js](../../specs/artifact/journeys/UJ-ARTIFACT-013-agent-reads-media.js) · report: [2026-12-21-1106-dzianisslava-rerun.md](../../reports/artifact/2026-12-21-1106-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-013.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-013-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D7** reproduced · **D8** not reproduced

## Step 0 ✔ Seed a bucket with an image and two large text files, the Artifact toolkit and an agent (API)

- ✔ bucket, files, toolkit and agent exist → "200,201/201,201,201,201"

![UJ-ARTIFACT-013-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-0.png)

## Step 1 ✘ An image is uploaded through the UI and the agent tells the text drawn in it

- ✔ the PNG uploads (the server answers 2xx) `[D7]` → "201"
- ✘ the reply contains the text drawn in the image (this run's marker) `[D7]` → "The specified read_file tool again refused qa5-pic.png as non-text/invalid, including when requested as an image capture. It returned no image content, so I cannot state any text visible in it."

![UJ-ARTIFACT-013-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-1.png)
![UJ-ARTIFACT-013-1-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-1-reply.png)
![UJ-ARTIFACT-013-1-upload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-1-upload.png)

## Step 2 ✔ A file of about 80k characters is read in full

- ✔ the reply quotes the last line of the file → "Last: ART-12210837-M"
- ✔ no size-limit error is reported for it → "Last: ART-12210837-M"

![UJ-ARTIFACT-013-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-2.png)
![UJ-ARTIFACT-013-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-2-reply.png)

## Step 3 ✔ A file of about 300k characters hits the size limit

- ✔ the reply reports a size limit → "The tool returned a size-limit result: qa5-xlarge.txt is 292,465 characters/bytes across 7,500 lines, exceeding the 200,000-character output limit. Full-file reading was refused."
- ✔ the last line of the file is not returned → "The tool returned a size-limit result: qa5-xlarge.txt is 292,465 characters/bytes across 7,500 lines, exceeding the 200,000-character output limit. Full-file reading was refused."

![UJ-ARTIFACT-013-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-3.png)
![UJ-ARTIFACT-013-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-3-reply.png)

## Step 4 ✔ A line range of the large file is read

- ✔ the reply quotes the first line (this run's marker) `[D8]` → "First: ART-12210837-F"

![UJ-ARTIFACT-013-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-4.png)
![UJ-ARTIFACT-013-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-4-reply.png)

