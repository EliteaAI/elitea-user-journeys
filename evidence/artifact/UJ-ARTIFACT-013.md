# UJ-ARTIFACT-013 — An agent reads an image and big files: latest run

**FAIL** · run `12031357` · 2026-12-02 · dzianisslava · demo.elitea.ai 35 · journey verdict **PARTIAL** · old app **DIFFERS** · priority 2

Journey: [UJ-ARTIFACT-013](../../journeys/artifact/UJ-ARTIFACT-013-agent-reads-media.md) · spec: [UJ-ARTIFACT-013-agent-reads-media.js](../../specs/artifact/journeys/UJ-ARTIFACT-013-agent-reads-media.js) · report: [2026-12-02-dzianisslava.md](../../reports/artifact/2026-12-02-dzianisslava.md) · [history](../../history/artifact.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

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

- ✔ the reply quotes the last line of the file → "“Last: ART-12031357-M”"
- ✔ no size-limit error is reported for it → "“Last: ART-12031357-M”"

![UJ-ARTIFACT-013-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-2.png)
![UJ-ARTIFACT-013-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-2-reply.png)

## Step 3 ✔ A file of about 300k characters hits the size limit

- ✔ the reply reports a size limit → "The tool returned that the file is too large to read in full: content_too_large — qa5-xlarge.txt is 292,465 characters/bytes, exceeding the 200,000-character limit. It has 7,501 lines."
- ✔ the last line of the file is not returned → "The tool returned that the file is too large to read in full: content_too_large — qa5-xlarge.txt is 292,465 characters/bytes, exceeding the 200,000-character limit. It has 7,501 lines."

![UJ-ARTIFACT-013-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-3.png)
![UJ-ARTIFACT-013-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-3-reply.png)

## Step 4 ✘ A line range of the large file is read

- ✘ the reply quotes the first line (this run's marker) → "The tool did not return the requested lines. It returned: content_too_large — the full file is 292,465 characters/bytes, above the 200,000-character limit. So I can’t quote its first line from that result."

![UJ-ARTIFACT-013-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-4.png)
![UJ-ARTIFACT-013-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-4-reply.png)

