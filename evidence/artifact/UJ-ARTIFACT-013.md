# UJ-ARTIFACT-013 — An agent reads an image and big files: latest run

**FAIL** · run `12041430` · published 2026-12-07 06:01 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-ARTIFACT-013](../../journeys/artifact/UJ-ARTIFACT-013-agent-reads-media.md) · spec: [UJ-ARTIFACT-013-agent-reads-media.js](../../specs/artifact/journeys/UJ-ARTIFACT-013-agent-reads-media.js) · report: [2026-12-02-dzianisslava.md](../../reports/artifact/2026-12-02-dzianisslava.md) · [history](../../history/artifact/UJ-ARTIFACT-013.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-013-FAIL.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-FAIL.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed a bucket with an image and two large text files, the Artifact toolkit and an agent (API)

- ✔ bucket, files, toolkit and agent exist → "200,201/201,201,201,201"

![UJ-ARTIFACT-013-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-0.png)

## Step 1 ✘ An image is uploaded through the UI and the agent tells the text drawn in it

- ✘ the PNG uploads (the server answers 2xx) → "403"
- ✘ the reply contains the text drawn in the image (this run's marker) → "The toolkit returned: “Could not read the file: no such file or bucket. Check the name with list_files.”"

![UJ-ARTIFACT-013-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-1.png)
![UJ-ARTIFACT-013-1-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-1-reply.png)
![UJ-ARTIFACT-013-1-upload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-1-upload.png)

## Step 2 ✔ A file of about 80k characters is read in full

- ✔ the reply quotes the last line of the file → "“Last: ART-12041430-M”"
- ✔ no size-limit error is reported for it → "“Last: ART-12041430-M”"

![UJ-ARTIFACT-013-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-2.png)
![UJ-ARTIFACT-013-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-2-reply.png)

## Step 3 ✔ A file of about 300k characters hits the size limit

- ✔ the reply reports a size limit → "The tool returned that qa5-xlarge.txt is too large for a full read: 292,465 bytes/characters, exceeding the 200,000-character limit. It has 7,501 lines."
- ✔ the last line of the file is not returned → "The tool returned that qa5-xlarge.txt is too large for a full read: 292,465 bytes/characters, exceeding the 200,000-character limit. It has 7,501 lines."

![UJ-ARTIFACT-013-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-3.png)
![UJ-ARTIFACT-013-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-3-reply.png)

## Step 4 ✘ A line range of the large file is read

- ✘ the reply quotes the first line (this run's marker) → "The tool again returned only a size-limit error and did not provide lines 1–3, so I can’t quote the first line exactly."

![UJ-ARTIFACT-013-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-4.png)
![UJ-ARTIFACT-013-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-4-reply.png)

