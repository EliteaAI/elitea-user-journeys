# UJ-ARTIFACT-006 — Run an HTML mini-app from a bucket safely: latest run

**KNOWN** · run `12141200` · published 2026-12-15 06:11 UTC · dzianisslava · rerun · demo.elitea.ai 35 · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-ARTIFACT-006](../../journeys/artifact/UJ-ARTIFACT-006-html-sandbox.md) · spec: [UJ-ARTIFACT-006-html-sandbox.js](../../specs/artifact/journeys/UJ-ARTIFACT-006-html-sandbox.js) · report: [2026-12-15-0611-dzianisslava-rerun.md](../../reports/artifact/2026-12-15-0611-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-006.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-006-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** not reproduced

## Step 0 ✔ Seed a bucket, the Artifact toolkit and an agent (API)

- ✔ bucket, toolkit and agent exist → "200,201,201,201"


## Step 1 ✔ Ask the agent to build the HTML mini-app

- ✔ the agent answers Done → "Done"
- ✔ qa5-app.html is in the bucket → "qa5-app.html"


## Step 2 ✘ Open the file: the page renders and its JavaScript runs

- ℹ mode buttons offered for the HTML file → "(none: code editor only)"
- ✘ the preview offers a rendered mode for HTML (the old app had Preview/Raw) `[D1]` → "code editor only"
- ℹ steps 3-4 skipped → "no rendered page to interact with (D1)"

![UJ-ARTIFACT-006-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-2.png)
![UJ-ARTIFACT-006-2-preview.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-2-preview.png)

## Step 3 ✔ Interact with the page inside the preview

- ℹ skipped → "no rendered mode (D1)"

![UJ-ARTIFACT-006-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-3.png)

## Step 4 ✔ The sandbox holds: no network, no parent access, no navigation

- ℹ skipped → "no rendered mode (D1)"

![UJ-ARTIFACT-006-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-4.png)

## Step 5 ✔ Edit the HTML and save: the new script runs

- ✔ Raw/Code shows the script source → "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"v"
- ✔ Save becomes enabled → "Save"
- ℹ save outcome → "saved"
- ✔ saving the HTML either succeeds or explains that a proxy blocked it `[D2]` → "saved: "
- ✔ the stored file still contains the script and the edit → "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf"

![UJ-ARTIFACT-006-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-5.png)
![UJ-ARTIFACT-006-5-edited.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-5-edited.png)

