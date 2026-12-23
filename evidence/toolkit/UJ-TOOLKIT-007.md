# UJ-TOOLKIT-007 — Turn a toolkit's data into an index and keep it fresh: latest run

**Corresponds to Old app** · run `12181630` · published 2026-12-22 12:35 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **KNOWN (D4)** · old app **WORKS** · priority 1

Journey: [UJ-TOOLKIT-007](../../journeys/toolkit/UJ-TOOLKIT-007-index-reindex.md) · spec: [UJ-TOOLKIT-007-index-reindex.js](../../specs/toolkit/journeys/UJ-TOOLKIT-007-index-reindex.js) · report: [2026-12-22-1235-dzianisslava-rerun.md](../../reports/toolkit/2026-12-22-1235-dzianisslava-rerun.md) · [history](../../history/toolkit/UJ-TOOLKIT-007.md) · all files: Release [`evidence-toolkit`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-toolkit)

🎬 **Video of the whole run:** [UJ-TOOLKIT-007-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-PASS.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D4** not reproduced

## Step 0 ✔ Seed (API): GitHub credential + toolkit with index_data, search tools, embedding model

- ℹ alpha.md reset to v1 through the agent → true
- ✔ credential and toolkit exist → "201/201"

![UJ-TOOLKIT-007-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-0.png)

## Step 1 ✔ Index 1 "qa5all12181630": branch qa5-tk-j7, whitelist qa5-tk-idx/* (all 3 files)

- ✔ the run finishes (no In Progress, no Failed) → "Toolkits & Indexes qa5-tk-j7-12181630 Configuration Indexes Save Discard INDEXES qa5all12181630 18.12.2026 0 / 3 qa5all12181630 Schedule Reindex Delete Run Configuration History Tool Search Index Cut "
- ✔ the card counts 3 indexed documents → "{\"total\":\"0 / 3\",\"skipped\":\"\"}"

![UJ-TOOLKIT-007-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-1.png)
![UJ-TOOLKIT-007-1-all.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-1-all.png)

## Step 2 ✔ Index 2 "qa5md12181630": whitelist *.md only (alpha.md, beta.md)

- ✔ both index cards are listed → "qa5all12181630 · qa5md12181630"
- ✔ the .md index counts 2 documents (gamma.txt excluded) → "{\"total\":\"0 / 2\",\"skipped\":\"\"}"
- ✔ the first index still counts 3 → "{\"total\":\"0 / 3\",\"skipped\":\"\"}"

![UJ-TOOLKIT-007-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-2.png)
![UJ-TOOLKIT-007-2-both.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-2-both.png)

## Step 3 ✔ The run summary is readable (categories, not raw JSON)

- ✔ a formatted indexing summary is shown → "✅ 2 documents indexed"
- ℹ summary categories → ["✅ 2 documents indexed"]

![UJ-TOOLKIT-007-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-3.png)
![UJ-TOOLKIT-007-3-summary.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-3-summary.png)

## Step 4 ✔ Change the source (alpha.md v1 to v2 on GitHub branch qa5-tk-j7) and Reindex "qa5all12181630"

- ✔ the source file now carries the v2 marker (changed by the agent with update_file) → "QA5-TK-7-12181630-v2"
- ✔ the reindex finishes (no In Progress, no Failed) → "Toolkits & Indexes qa5-tk-j7-12181630 Configuration Indexes Save Discard INDEXES qa5md12181630 18.12.2026 0 / 2 qa5all12181630 18.12.2026 1 / 3 qa5all12181630 Schedule Reindex Delete Run Configuration"
- ✔ the card still counts 3 documents → "{\"total\":\"1 / 3\",\"skipped\":\"\"}"
- ℹ counter after reindex (reindexed / total) → "1 / 3"

![UJ-TOOLKIT-007-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-4.png)
![UJ-TOOLKIT-007-4-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-4-after.png)
![UJ-TOOLKIT-007-4-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-4-dialog.png)
![UJ-TOOLKIT-007-4-source-change.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-4-source-change.png)

## Step 5 ✔ History records the reindex run; a search finds the v2 marker

- ✔ the History tab lists more than one run → "Toolkits & Indexes qa5-tk-j7-12181630 Configuration Indexes Save Discard INDEXES qa5md12181630 18.12.2026 0 / 2 qa5all12181630 18.12.2026 1 / 3 qa5all12181630 Schedule Reindex Delete Run Configuration History Event Date Reindexed 18-12-2026, 04:34 PM Reindexed 18-12-2026, 04:31 PM Created 18-12-202
- ℹ History message for the manual reindex (Schedule is off) → "Assistant Successfully reindexed { \"indexed\": 1, \"total\": 3 } 1 minute ago"
- ✔ the History run message has no raw "undefined" and no "by schedule" for a manual reindex `[D4]` → "Assistant Successfully reindexed { \"indexed\": 1, \"total\": 3 } 1 minute ago"
- ✔ a search of "qa5all12181630" returns the v2 marker → "Assistant Tool result: [ { \"metadata\": { \"branch\": \"qa5-tk-j7\", \"chunk_id\": 1, \"chunk_type\": \"document\", \"commit_hash\": \"43647a72d914fe5aac27737917796d097791b6a4df14eed8dd44867b81947092\", \"file_path\": \"qa5-tk-idx/alpha.md\", \"filename\": \"qa5-tk-idx/alpha.md\", \"headers\": \"A
- ℹ fixtures kept (test data, per the QA) → {"toolkit": "245", "credential": "21"}

![UJ-TOOLKIT-007-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-5.png)
![UJ-TOOLKIT-007-5-history.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-5-history.png)
![UJ-TOOLKIT-007-5-search.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-5-search.png)

