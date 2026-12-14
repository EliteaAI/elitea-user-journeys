# UJ-TOOLKIT-007 — Turn a toolkit's data into an index and keep it fresh: latest run

**KNOWN** · run `12141403` · published 2026-12-14 10:17 UTC · SamvelSimonyan · round · demo.elitea.ai 16 · journey verdict **KNOWN (D4)** · old app **WORKS** · priority 1

Journey: [UJ-TOOLKIT-007](../../journeys/toolkit/UJ-TOOLKIT-007-index-reindex.md) · spec: [UJ-TOOLKIT-007-index-reindex.js](../../specs/toolkit/journeys/UJ-TOOLKIT-007-index-reindex.js) · report: [2026-12-11-SamvelSimonyan.md](../../reports/toolkit/2026-12-11-SamvelSimonyan.md) · [history](../../history/toolkit/UJ-TOOLKIT-007.md) · all files: Release [`evidence-toolkit`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-toolkit)

🎬 **Video of the whole run:** [UJ-TOOLKIT-007-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D4** reproduced

## Step 0 ✔ Seed (API): GitHub credential + toolkit with index_data, search tools, embedding model

- ℹ alpha.md reset to v1 through the agent → true
- ✔ credential and toolkit exist → "201/201"

![UJ-TOOLKIT-007-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-0.png)

## Step 1 ✔ Index 1 "qa5all12141403": branch qa5-tk-j7, whitelist qa5-tk-idx/* (all 3 files)

- ✔ the run finishes (no In Progress, no Failed) → "Toolkits & Indexes qa5-tk-j7-12141403 Configuration Indexes Save Cancel INDEXES qa5all12141403 14.12.2026 0 / 3 qa5all12141403 Schedule Reindex Delete Run Configuration History Tool Search Index Cut O"
- ✔ the card counts 3 indexed documents → "{\"total\":\"0 / 3\",\"skipped\":\"\"}"

![UJ-TOOLKIT-007-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-1.png)
![UJ-TOOLKIT-007-1-all.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-1-all.png)

## Step 2 ✔ Index 2 "qa5md12141403": whitelist *.md only (alpha.md, beta.md)

- ✔ both index cards are listed → "qa5all12141403 · qa5md12141403"
- ✔ the .md index counts 2 documents (gamma.txt excluded) → "{\"total\":\"0 / 2\",\"skipped\":\"\"}"
- ✔ the first index still counts 3 → "{\"total\":\"0 / 3\",\"skipped\":\"\"}"

![UJ-TOOLKIT-007-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-2.png)
![UJ-TOOLKIT-007-2-both.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-2-both.png)

## Step 3 ✔ The run summary is readable (categories, not raw JSON)

- ✔ a formatted indexing summary is shown → "✅ 2 documents indexed"
- ℹ summary categories → ["✅ 2 documents indexed"]

![UJ-TOOLKIT-007-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-3.png)
![UJ-TOOLKIT-007-3-summary.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-3-summary.png)

## Step 4 ✔ Change the source (alpha.md v1 to v2 on GitHub branch qa5-tk-j7) and Reindex "qa5all12141403"

- ✔ the source file now carries the v2 marker (changed by the agent with update_file) → "QA5-TK-7-12141403-v2"
- ✔ the reindex finishes (no In Progress, no Failed) → "Toolkits & Indexes qa5-tk-j7-12141403 Configuration Indexes Save Cancel INDEXES qa5md12141403 14.12.2026 0 / 2 qa5all12141403 14.12.2026 1 / 3 qa5all12141403 Schedule Reindex Delete Run Configuration "
- ✔ the card still counts 3 documents → "{\"total\":\"1 / 3\",\"skipped\":\"\"}"
- ℹ counter after reindex (reindexed / total) → "1 / 3"

![UJ-TOOLKIT-007-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-4.png)
![UJ-TOOLKIT-007-4-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-4-after.png)
![UJ-TOOLKIT-007-4-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-4-dialog.png)
![UJ-TOOLKIT-007-4-source-change.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-4-source-change.png)

## Step 5 ✘ History records the reindex run; a search finds the v2 marker

- ✔ the History tab lists more than one run → "Toolkits & Indexes qa5-tk-j7-12141403 Configuration Indexes Save Cancel INDEXES qa5md12141403 14.12.2026 0 / 2 qa5all12141403 14.12.2026 1 / 3 qa5all12141403 Schedule Reindex Delete Run Configuration History Event Date Reindexed 14-12-2026, 02:07 PM Reindexed 14-12-2026, 02:04 PM Created 14-12-2026
- ℹ History message for the manual reindex (Schedule is off) → "Assistant Successfully reindexed by schedule { \"reindexed\": 1, \"indexed\": undefined } 1 minute ago"
- ✘ the History run message has no raw "undefined" and no "by schedule" for a manual reindex `[D4]` → "Assistant Successfully reindexed by schedule { \"reindexed\": 1, \"indexed\": undefined } 1 minute ago"
- ✔ a search of "qa5all12141403" returns the v2 marker → "Assistant Tool result: [ { \"metadata\": { \"branch\": \"qa5-tk-j7\", \"chunk_id\": 1, \"chunk_type\": \"document\", \"commit_hash\": \"28751337f4e31bb15bf129f9d2f545d4064de785078ee10c0b82eddeb58cbf35\", \"file_path\": \"qa5-tk-idx/alpha.md\", \"filename\": \"qa5-tk-idx/alpha.md\", \"headers\": \"Q
- ℹ fixtures kept (test data, per the QA) → {"toolkit": "90", "credential": "124"}

![UJ-TOOLKIT-007-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-5.png)
![UJ-TOOLKIT-007-5-history.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-5-history.png)
![UJ-TOOLKIT-007-5-search.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-007-5-search.png)

