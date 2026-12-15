# UJ-INDEX-003 — Search an index: latest run

**Corresponds to Old app** · run `12101116` · published 2026-12-10 10:19 UTC · Sshchornyi · round · demo.elitea.ai 17 · journey verdict **PASS** · old app **WORKS** · priority 1

Journey: [UJ-INDEX-003](../../journeys/index/UJ-INDEX-003-search-index.md) · spec: [UJ-INDEX-003-search-index.js](../../specs/index/journeys/UJ-INDEX-003-search-index.js) · report: [2026-12-09-Sshchornyi.md](../../reports/index/2026-12-09-Sshchornyi.md) · [history](../../history/index/UJ-INDEX-003.md) · all files: Release [`evidence-index`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-index)

🎬 **Video of the whole run:** [UJ-INDEX-003-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-003-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed fixtures and build the index

- ℹ upload statuses → [201, 201, 201]
- ✔ index built: 2 files indexed → "counter=\"0 / 2\""

![UJ-INDEX-003-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-003-0.png)

## Step 1 ✔ Open index → Search

- ✔ Run tab with a Query field is shown → "Query"
- ✔ search chat pane is shown → "Assistant Welcome! Configure search parameters and start searching the index less than a minute ago"

![UJ-INDEX-003-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-003-1.png)

## Step 2 ✔ Pick Search Index, enter the query

- ℹ tool input value → "search_index"
- ✔ tool Search Index is selected → "Toolkits & Indexes QA5-idx-tk-12101116 Configuration Indexes Save Cancel INDEXES qa5-j3-12101116 10.12.2026 0 / 2 1 qa5-j3-12101116 Schedule Reindex Delete Run "
- ✔ Cut Off 0.1 present → "Cut Off"
- ✔ Search Top 10 present → "Search Top"
- ✔ Filter parameter present → "Filter"
- ℹ stepback labels visible → 0

![UJ-INDEX-003-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-003-2.png)

## Step 3 ✔ Run the search

- ℹ chat → "Assistant Tool result: [ { \"metadata\": { \"bucket\": \"qa5-srch-12101116\", \"chunk_id\": 1, \"chunk_type\": \"document\", \"headers\": \"QA5 beta\", \"method_name\": \"markdown\", \"object_key\": \"qa5-beta.md\", \"source\": \"qa5-beta.md\", \"title\": \"qa5-beta.md\" }, \"page_content\": \"# QA
- ✔ result contains Ref: IDX-1002 → "Assistant Tool result: [ { \"metadata\": { \"bucket\": \"qa5-srch-12101116\", \"chunk_id\": 1, \"chunk_type\": \"document\", \"headers\": \"QA5 beta\", \"method_name\": \"markdown\", \"object_key\": \"qa5-beta.md\", \"source\": \"qa5-beta.md\", \"title\": \"qa5-beta.md\" }, \"page_content\": \"# QA
- ✔ result names qa5-beta.md → "Assistant Tool result: [ { \"metadata\": { \"bucket\": \"qa5-srch-12101116\", \"chunk_id\": 1, \"chunk_type\": \"document\", \"headers\": \"QA5 beta\", \"method_name\": \"markdown\", \"object_key\": \"qa5-beta.md\", \"source\": \"qa5-beta.md\", \"title\": \"qa5-beta.md\" }, \"page_content\": \"# QA

![UJ-INDEX-003-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-003-3.png)

## Step 4 ✔ Control: marker of a never-indexed file

- ℹ chat → "id\": 1, \"chunk_type\": \"document\", \"headers\": \"QA5 beta\", \"method_name\": \"markdown\", \"object_key\": \"qa5-beta.md\", \"source\": \"qa5-beta.md\", \"title\": \"qa5-beta.md\" }, \"page_content\": \"# QA5 beta\\nRef: IDX-1002\\nBeta document about vector search.\", \"score\": 0.3005992770
- ✔ no hit for the file that was skipped (Ref: IDX-1003) → "Assistant Tool result: [ { \"metadata\": { \"bucket\": \"qa5-srch-12101116\", \"chunk_id\": 1, \"chunk_type\": \"document\", \"headers\": \"QA5 beta\", \"method_name\": \"markdown\", \"object_key\": \"qa5-beta.md\", \"source\": \"qa5-beta.md\", \"title\": \"qa5-beta.md\" }, \"page_content\": \"# QA

![UJ-INDEX-003-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-003-4.png)

