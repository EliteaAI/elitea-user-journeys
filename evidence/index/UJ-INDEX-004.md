# UJ-INDEX-004 — Reindex safely: latest run

**Corresponds to Old app** · run `12211233` · published 2026-12-21 13:10 UTC · Sshchornyi · rerun · demo.elitea.ai · journey verdict **PARTIAL (known D3)** · old app **NOT OBSERVED** · priority 1

Journey: [UJ-INDEX-004](../../journeys/index/UJ-INDEX-004-safe-reindex.md) · spec: [UJ-INDEX-004-safe-reindex.js](../../specs/index/journeys/UJ-INDEX-004-safe-reindex.js) · report: [2026-12-21-1310-Sshchornyi-rerun.md](../../reports/index/2026-12-21-1310-Sshchornyi-rerun.md) · [history](../../history/index/UJ-INDEX-004.md) · all files: Release [`evidence-index`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-index)

🎬 **Video of the whole run:** [UJ-INDEX-004-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-004-PASS.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D3** not reproduced

## Step 0 ✔ Seed fixtures, build the index, control search before reindex

- ℹ upload statuses → [201, 201, 201]
- ✔ index built: 2 files indexed → "counter=\"0 / 2\""
- ✔ control: marker IDX-1002 found before reindex → "Assistant Tool result: [ { \"metadata\": { \"bucket\": \"qa5-rei-12211233\", \"chunk_id\": 1, \"chunk_type\": \"document\", \"headers\": \"QA5 beta\", \"method_name\": \"markdown\", \"object_key\": \"qa5-beta.md\", \"source\": \"qa5-beta.md\", \"title\": \"qa5-beta.md\" }, \"page_content\": \"# QA5

![UJ-INDEX-004-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-004-0.png)

## Step 1 ✔ Reindex the existing index

- ℹ counter after reindex → "0 / 2"
- ✔ run finished, no In Progress / Failed text → "Toolkits & Indexes QA5-idx-tk-12211233 Configuration Indexes Save Discard INDEXES qa5-j4-12211233 21.12.2026 0 / 2 1 qa5-j4-12211233 Schedule Reindex Delete Run Configuration History Tool Search Index Cut Off (0 - 1) 0.1 Extended Search 1 [] Filter 1"
- ✔ index again shows 2 indexed → "counter=\"0 / 2\""
- ✔ Reindex button available again → "Reindex"

![UJ-INDEX-004-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-004-1.png)

## Step 2 ✔ Search after reindex

- ℹ chat → "ta document about vector search.\", \"score\": 0.6835834383964539 }, { \"metadata\": { \"bucket\": \"qa5-rei-12211233\", \"chunk_id\": 1, \"chunk_type\": \"document\", \"headers\": \"\", \"method_name\": \"text\", \"object_key\": \"qa5-alpha.txt\", \"source\": \"qa5-alpha.txt\", \"title\": \"qa5-al
- ✔ marker IDX-1002 still found after reindex → "Assistant Tool result: [ { \"metadata\": { \"bucket\": \"qa5-rei-12211233\", \"chunk_id\": 1, \"chunk_type\": \"document\", \"headers\": \"QA5 beta\", \"method_name\": \"markdown\", \"object_key\": \"qa5-beta.md\", \"source\": \"qa5-beta.md\", \"title\": \"qa5-beta.md\" }, \"page_content\": \"# QA5
- ✔ result names qa5-beta.md → "Assistant Tool result: [ { \"metadata\": { \"bucket\": \"qa5-rei-12211233\", \"chunk_id\": 1, \"chunk_type\": \"document\", \"headers\": \"QA5 beta\", \"method_name\": \"markdown\", \"object_key\": \"qa5-beta.md\", \"source\": \"qa5-beta.md\", \"title\": \"qa5-beta.md\" }, \"page_content\": \"# QA5

![UJ-INDEX-004-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-004-2.png)

## Step 3 ✔ Failed reindex keeps the old content searchable

- ℹ bucket delete → {"status": 204, "json": ""}
- ℹ main after failed reindex → "Toolkits & Indexes QA5-idx-tk-12211233 Configuration Indexes Save Discard INDEXES qa5-j4-12211233 21.12.2026 0 / 2 qa5-j4-12211233 Failed Schedule Reindex Delete Run Configuration History Tool Search Index Cut Off (0 - 1) 0.1 Extended Search 1 [] Filter 1 {} Full Text Search 1 {} Output Fields 1 []
- ✔ failed reindex is visible (Failed / error status) → "Toolkits & Indexes QA5-idx-tk-12211233 Configuration Indexes Save Discard INDEXES qa5-j4-12211233 21.12.2026 0 / 2 qa5-j4-12211233 Failed Schedule Reindex Delete Run Configuration History Tool Search Index Cut Off (0 - 1) 0.1 Extended Search 1 [] Filter 1 {} Full Text Search 1 {} Output Fields 1 []
- ✔ failure reason names the missing bucket → "Toolkits & Indexes QA5-idx-tk-12211233 Configuration Indexes Save Discard INDEXES qa5-j4-12211233 21.12.2026 0 / 2 qa5-j4-12211233 Failed Schedule Reindex Delete Run Configuration History Tool Search "
- ✔ Run (search) stays available after a failed reindex `[D3]` → "Run tab disabled"
- ✔ old content still searchable after failed reindex `[D3]` → "Assistant Tool result: [ { \"metadata\": { \"bucket\": \"qa5-rei-12211233\", \"chunk_id\": 1, \"chunk_type\": \"document\", \"headers\": \"QA5 beta\", \"method_name\": \"markdown\", \"object_key\": \"qa5-beta.md\", \"source\": \"qa5-beta.md\", \"title\": \"qa5-beta.md\" }, \"page_content\": \"# QA5

![UJ-INDEX-004-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-004-3.png)
![UJ-INDEX-004-3-failed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-004-3-failed.png)

