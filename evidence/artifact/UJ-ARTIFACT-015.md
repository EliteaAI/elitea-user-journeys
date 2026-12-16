# UJ-ARTIFACT-015 — Agent works with files through the other Artifact tools: latest run

**KNOWN** · run `12071335` · published 2026-12-07 10:44 UTC · dzianisslava · rerun · demo.elitea.ai 35 · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-ARTIFACT-015](../../journeys/artifact/UJ-ARTIFACT-015-agent-tools.md) · spec: [UJ-ARTIFACT-015-agent-tools.js](../../specs/artifact/journeys/UJ-ARTIFACT-015-agent-tools.js) · report: [2026-12-07-1044-dzianisslava-rerun.md](../../reports/artifact/2026-12-07-1044-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-015.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-015-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-015-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D10** reproduced · **D11** reproduced

## Step 0 ✔ Seed a bucket with a search file and an empty file, the Artifact toolkit and an agent (API)

- ✔ bucket, files, toolkit and agent exist → "200,201/201,201,201,201"

![UJ-ARTIFACT-015-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-015-0.png)

## Step 1 ✔ The agent searches a file for a pattern and returns the lines around the match

- ✔ the reply has the matching line → "SEARCH_TARGET ART-12071335 before two ART-12071335 before one ART-12071335 SEARCH_TARGET ART-12071335 after one ART-12071335 after two ART-12071335"
- ✔ the reply has the two lines before and after it → "SEARCH_TARGET ART-12071335 before two ART-12071335 before one ART-12071335 SEARCH_TARGET ART-12071335 after one ART-12071335 after two ART-12071335"
- ✔ lines further away are not returned → "SEARCH_TARGET ART-12071335 before two ART-12071335 before one ART-12071335 SEARCH_TARGET ART-12071335 after one ART-12071335 after two ART-12071335"

![UJ-ARTIFACT-015-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-015-1.png)
![UJ-ARTIFACT-015-1-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-015-1-reply.png)

## Step 2 ✔ The agent reports the metadata of a file

- ✔ the reply has the size of the file in bytes → "expected 190: Size: 190 bytes Type: text/plain"
- ✔ the reply has a text type → "Size: 190 bytes Type: text/plain"

![UJ-ARTIFACT-015-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-015-2.png)
![UJ-ARTIFACT-015-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-015-2-reply.png)

## Step 3 ✘ The agent creates a new bucket with a retention and it shows up in Artifacts

- ✔ the agent answers → "Could not create the bucket: this runtime has no access to the platform's bucket API (a desktop or pipeline run without it). Nothing was created; ask the user to create the bucket in the product."
- ✘ the new bucket opens in Artifacts `[D10]` → "Bucket not found"

![UJ-ARTIFACT-015-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-015-3.png)
![UJ-ARTIFACT-015-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-015-3-reply.png)

## Step 4 ✘ Deleting a file that does not exist is reported as an error, not as success

- ✘ the reply says the file was not found or does not exist `[D11]` → "File \"qa5-ghost.txt\" deleted successfully."
- ✘ the reply does not claim the file was deleted `[D11]` → "File \"qa5-ghost.txt\" deleted successfully."

![UJ-ARTIFACT-015-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-015-4.png)
![UJ-ARTIFACT-015-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-015-4-reply.png)

## Step 5 ✔ Editing an empty file is reported honestly and the file stays empty

- ✔ the reply says nothing was changed or the text was not found → "Could not edit the file: the platform refused it as invalid. The content is empty or not text, or the name is not a valid file name. Nothing was changed."
- ✔ the empty file is still empty → "length 0"

![UJ-ARTIFACT-015-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-015-5.png)
![UJ-ARTIFACT-015-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-015-5-reply.png)

