# UJ-ARTIFACT-006 — Run an HTML mini-app from a bucket safely: latest run

**Corresponds to Old app** · run `12161535` · published 2026-12-16 15:14 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-ARTIFACT-006](../../journeys/artifact/UJ-ARTIFACT-006-html-sandbox.md) · spec: [UJ-ARTIFACT-006-html-sandbox.js](../../specs/artifact/journeys/UJ-ARTIFACT-006-html-sandbox.js) · report: [2026-12-16-1514-dzianisslava-rerun.md](../../reports/artifact/2026-12-16-1514-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-006.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

Known defects: **D1** not reproduced · **D2** not reproduced

## Step 0 ✔ Seed a bucket, the Artifact toolkit and an agent (API)

- ✔ bucket, toolkit and agent exist → "200,201,201,201"

![UJ-ARTIFACT-006-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-0.png)

## Step 1 ✔ Ask the agent to build the HTML mini-app

- ✔ the agent answers Done → "Done"
- ✔ qa5-app.html is in the bucket → "qa5-app.html"

![UJ-ARTIFACT-006-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-1.png)

## Step 2 ✔ Open the file: the page renders and its JavaScript runs

- ℹ mode buttons offered for the HTML file → "Code, Rendered"
- ✔ the preview offers a rendered mode for HTML (the old app had Preview/Raw) `[D1]` → "Code, Rendered"
- ✔ the script wrote this run's marker into the page → "JS-OK Ref: ART-12161535"
- ✔ a timer fired → "TICK"
- ℹ iframe sandbox attribute → "allow-scripts"
- ✔ the frame is sandboxed without allow-same-origin → "allow-scripts"

![UJ-ARTIFACT-006-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-2.png)
![UJ-ARTIFACT-006-2-preview.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-2-preview.png)

## Step 3 ✔ Interact with the page inside the preview

- ✔ two clicks counted by the page's own handler → "2"
- ✔ typed text is echoed by the page's own handler → "echo:hello"

![UJ-ARTIFACT-006-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-3.png)
![UJ-ARTIFACT-006-3-interact.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-3-interact.png)

## Step 4 ✔ The sandbox holds: no network, no parent access, no navigation

- ✔ fetch to an external site is blocked → "FETCH-BLOCKED"
- ✔ the page cannot read the platform window (parent) → "PARENT-BLOCKED"
- ✔ an external script does not load → "EXT-BLOCKED"
- ✔ submitting the form does not navigate the preview away (page state kept) → "c=2 fs=FORM-IDLE"
- ✔ the app URL did not change → "https://demo.elitea.ai/app/artifacts?bucket=qa5-app-12161535&file=qa5-app.html"
- ℹ form probe → "FORM-IDLE"

![UJ-ARTIFACT-006-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-4.png)

## Step 5 ✔ Edit the HTML and save: the new script runs

- ✔ Raw/Code shows the script source → "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"v"
- ✔ Save becomes enabled → "Save"
- ℹ save outcome → "saved"
- ✔ saving the HTML either succeeds or explains that a proxy blocked it `[D2]` → "saved: "
- ✔ the preview runs the edited script → "JS-V2 Ref: ART-12161535"
- ✔ the stored file still contains the script and the edit → "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf"

![UJ-ARTIFACT-006-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-5.png)
![UJ-ARTIFACT-006-5-edited.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-5-edited.png)

