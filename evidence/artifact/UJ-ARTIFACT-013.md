# UJ-ARTIFACT-013 — An agent reads an image and big files: latest run

**KNOWN** · run `12111736` · published 2026-12-11 14:42 UTC · dzianisslava · rerun · demo.elitea.ai 35 · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-ARTIFACT-013](../../journeys/artifact/UJ-ARTIFACT-013-agent-reads-media.md) · spec: [UJ-ARTIFACT-013-agent-reads-media.js](../../specs/artifact/journeys/UJ-ARTIFACT-013-agent-reads-media.js) · report: [2026-12-11-1442-dzianisslava-rerun.md](../../reports/artifact/2026-12-11-1442-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-013.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-013-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D7** reproduced · **D8** reproduced

## Step 0 ✔ Seed a bucket with an image and two large text files, the Artifact toolkit and an agent (API)

- ✔ bucket, files, toolkit and agent exist → "200,201/201,201,201,201"


## Step 1 ✘ An image is uploaded through the UI and the agent tells the text drawn in it

- ✔ the PNG uploads (the server answers 2xx) `[D7]` → "201"
- ✘ the reply contains the text drawn in the image (this run's marker) `[D7]` → "I can’t transcribe it: read_file cannot read this PNG image and returned no image content or text to inspect."

![UJ-ARTIFACT-013-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-1.png)
![UJ-ARTIFACT-013-1-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-1-reply.png)
![UJ-ARTIFACT-013-1-upload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-1-upload.png)

## Step 2 ✔ A file of about 80k characters is read in full

- ✔ the reply quotes the last line of the file → "Last: ART-12111736-M"
- ✔ no size-limit error is reported for it → "Last: ART-12111736-M"

![UJ-ARTIFACT-013-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-2.png)
![UJ-ARTIFACT-013-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-2-reply.png)

## Step 3 ✔ A file of about 300k characters hits the size limit

- ✔ the reply reports a size limit → "The tool reported that the full file read was refused because it exceeds the 200,000-character limit: qa5-xlarge.txt is 292,465 bytes/characters and has 7,501 lines."
- ✔ the last line of the file is not returned → "The tool reported that the full file read was refused because it exceeds the 200,000-character limit: qa5-xlarge.txt is 292,465 bytes/characters and has 7,501 lines."

![UJ-ARTIFACT-013-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-3.png)
![UJ-ARTIFACT-013-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-3-reply.png)

## Step 4 ✘ A line range of the large file is read

- ✘ the reply quotes the first line (this run's marker) `[D8]` → "I used read_file with start_line: 1 and end_line: 3, but the tool returned only its size-limit response and did not provide any file lines. Therefore I can’t quote the first line exactly."

![UJ-ARTIFACT-013-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-4.png)
![UJ-ARTIFACT-013-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-4-reply.png)

