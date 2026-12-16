# UJ-ARTIFACT-017 — Index a bucket and search it (Indexes tab, reindex, search from the index page and from a chat): latest run

**FAIL** · run `12161602` · published 2026-12-16 15:14 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **KNOWN (D19)** · old app **WORKS** · priority 2

Journey: [UJ-ARTIFACT-017](../../journeys/artifact/UJ-ARTIFACT-017-index-search.md) · spec: [UJ-ARTIFACT-017-index-search.js](../../specs/artifact/journeys/UJ-ARTIFACT-017-index-search.js) · report: [2026-12-16-1514-dzianisslava-rerun.md](../../reports/artifact/2026-12-16-1514-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-017.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

## Step 0 ✔ Seed a bucket with three files, the Artifact toolkit with an embedding model and an agent (API)

- ✔ bucket, files, toolkit and agent exist → "200,201/201/201,201,201,201"

![UJ-ARTIFACT-017-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-0.png)

## Step 1 ✘ Open the toolkit, the Indexes tab, create the index idx1: the three files are indexed

- ✔ the Indexes tab offers Add index → "Add index"
- ✘ spec ran to the end (no exception) → "locator.click: Timeout 30000ms exceeded."
- error: locator.click: Timeout 30000ms exceeded.

![UJ-ARTIFACT-017-1-error.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-1-error.png)
![UJ-ARTIFACT-017-1-indexes.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-1-indexes.png)

