# UJ-ARTIFACT-017 — Index a bucket and search it (Indexes tab, reindex, search from the index page and from a chat): latest run

**KNOWN** · run `12081342` · published 2026-12-08 10:56 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **KNOWN (D19)** · old app **WORKS** · priority 2

Journey: [UJ-ARTIFACT-017](../../journeys/artifact/UJ-ARTIFACT-017-index-search.md) · spec: [UJ-ARTIFACT-017-index-search.js](../../specs/artifact/journeys/UJ-ARTIFACT-017-index-search.js) · report: [2026-12-02-dzianisslava.md](../../reports/artifact/2026-12-02-dzianisslava.md) · [history](../../history/artifact/UJ-ARTIFACT-017.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-017-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D19** reproduced

## Step 0 ✔ Seed a bucket with three files, the Artifact toolkit with an embedding model and an agent (API)

- ✔ bucket, files, toolkit and agent exist → "200,201/201/201,201,201,201"

![UJ-ARTIFACT-017-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-0.png)

## Step 1 ✔ Open the toolkit, the Indexes tab, create the index idx1: the three files are indexed

- ✔ the Indexes tab offers Add index → "Add index"
- ✔ the index form has Index Name → "Index Name"
- ✔ the index form has Folder → "Folder"
- ✔ the index form has Chunking Config → "Chunking Config"
- ✔ the index row says 3 files indexed (reindexed / total: 0 / 3) → "0 / 3"

![UJ-ARTIFACT-017-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-1.png)
![UJ-ARTIFACT-017-1-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-1-form.png)
![UJ-ARTIFACT-017-1-indexed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-1-indexed.png)
![UJ-ARTIFACT-017-1-indexes.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-1-indexes.png)

## Step 2 ✔ Search the index on the index page: the file with the matching text comes first

- ✔ the best hit is subfolder/file1.txt → "subfolder/file1.txt"
- ✔ the hit carries the text of the file → "[\n  {\n    \"metadata\": {\n      \"bucket\": \"qa5-idx-12081342\",\n      \"chunk_id\": 1,\n      \"chunk_type\": \"document\",\n      \"headers\": \"\",\n      \"method_name\": \"text"
- ✔ every hit is a file, none is a folder → "[\n  {\n    \"metadata\": {\n      \"bucket\": \"qa5-idx-12081342\",\n      \"chunk_id\": 1,\n      \"chunk_type\": \"document\",\n      \"headers\": \"\",\n      \"method_name\": \"text"

![UJ-ARTIFACT-017-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-2.png)
![UJ-ARTIFACT-017-2-search.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-2-search.png)

## Step 3 ✔ Upload a new file, Reindex from the Configuration view and confirm: four files in the index

- ✔ the new file uploads → "201"
- ✔ a confirmation dialog opens → "Reindex confirmation"
- ✔ the index now counts 4 files → "0 / 4"

![UJ-ARTIFACT-017-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-3.png)
![UJ-ARTIFACT-017-3-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-3-confirm.png)
![UJ-ARTIFACT-017-3-reindexed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-3-reindexed.png)

## Step 4 ✔ Ask the agent to search the index from a chat: the reply names the file and quotes the Seal

- ✔ the agent answers → "Best hit: \"subfolder/file1.txt\" Seal: IDX-12081342-A"
- ✔ the reply names file1.txt → "Best hit: \"subfolder/file1.txt\" Seal: IDX-12081342-A"
- ✔ the reply quotes the Seal of file1 → "Best hit: \"subfolder/file1.txt\" Seal: IDX-12081342-A"

![UJ-ARTIFACT-017-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-4.png)
![UJ-ARTIFACT-017-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-4-reply.png)

## Step 5 ✘ A toolkit with Index data ticked still lets the agent answer a plain question

- ✘ the agent answers with the file names `[D19]` → "Request refused by policy"
- ✘ the chat does not end with "Request refused by policy" `[D19]` → "Request refused by policy"

![UJ-ARTIFACT-017-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-5.png)
![UJ-ARTIFACT-017-5-details.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-5-details.png)
![UJ-ARTIFACT-017-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-017-5-reply.png)

