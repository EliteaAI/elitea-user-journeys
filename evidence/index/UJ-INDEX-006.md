# UJ-INDEX-006 — Read the indexing summary and history: latest run

**KNOWN** · run `12141109` · published 2026-12-14 10:40 UTC · Sshchornyi · round · demo.elitea.ai 17 · journey verdict **PARTIAL (known D5, D6)** · old app **WORKS** · priority 1

Journey: [UJ-INDEX-006](../../journeys/index/UJ-INDEX-006-summary-history.md) · spec: [UJ-INDEX-006-summary-history.js](../../specs/index/journeys/UJ-INDEX-006-summary-history.js) · report: [2026-12-09-Sshchornyi.md](../../reports/index/2026-12-09-Sshchornyi.md) · [history](../../history/index/UJ-INDEX-006.md) · all files: Release [`evidence-index`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-index)

🎬 **Video of the whole run:** [UJ-INDEX-006-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-006-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D5** reproduced · **D6** reproduced

## Step 0 ✔ Seed fixtures and build the index

- ℹ upload statuses → [201, 201, 201]
- ✔ index built: 2 files indexed → "counter=\"0 / 2\""

![UJ-INDEX-006-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-006-0.png)

## Step 1 ✘ Open Run History: the runs are listed

- ℹ history text → "Toolkits & Indexes QA5-idx-tk-12141109 Configuration Indexes Save Cancel INDEXES qa5-j6-12141109 14.12.2026 0 / 2 1 qa5-j6-12141109 Schedule Reindex Delete Run Configuration History Event Date Reindexed 14-12-2026, 11:10 AM Created 14-12-2026, 11:10 AM ✅ 2 documents indexed ⚠️ 1 document not indexe
- ✔ History view lists the runs (Event + Date columns, a Created row) → "Toolkits & Indexes QA5-idx-tk-12141109 Configuration Indexes Save Cancel INDEXES qa5-j6-12141109 14.12.2026 0 / 2 1 qa5-j6-12141109 Schedule Reindex Delete Run Configuration History Event Date Reindexed 14-12-2026, 11:10 AM Created 14-12-2026, 11:10 AM ✅ 2 documents indexed ⚠️ 1 document not indexe
- ✘ first indexing run is labelled Indexed (not Reindexed) `[D6]` → "Toolkits & Indexes QA5-idx-tk-12141109 Configuration Indexes Save Cancel INDEXES qa5-j6-12141109 14.12.2026 0 / 2 1 qa5-j6-12141109 Schedule Reindex Delete Run Configuration History Event Date Reindexed 14-12-2026, 11:10 AM Created 14-12-2026, 11:10 AM ✅ 2 documents indexed ⚠️ 1 document not indexe
- ✔ history shows a duration or date column → "Toolkits & Indexes QA5-idx-tk-12141109 Configuration Indexes Save Cancel INDEXES qa5-j6-12141109 14.12.2026 0 / 2 1 qa5-j6-12141109 Schedule Reindex Delete Run Configuration History Event Date Reindexed 14-12-2026, 11:10 AM Created 14-12-2026, 11:10 AM ✅ 2 documents indexed ⚠️ 1 document not indexe

![UJ-INDEX-006-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-006-1.png)

## Step 2 ✘ Open latest entry: categorised summary, no raw JSON

- ℹ row labels → 1
- ℹ detail text → "Toolkits & Indexes QA5-idx-tk-12141109 Configuration Indexes Save Cancel INDEXES qa5-j6-12141109 14.12.2026 0 / 2 1 qa5-j6-12141109 Schedule Reindex Delete Run Configuration History Event Date Reindexed 14-12-2026, 11:10 AM Created 14-12-2026, 11:10 AM ✅ 2 documents indexed ⚠️ 1 document not indexe
- ✘ summary names the skipped file qa5-broken.bin `[D5]` → "Toolkits & Indexes QA5-idx-tk-12141109 Configuration Indexes Save Cancel INDEXES qa5-j6-12141109 14.12.2026 0 / 2 1 qa5-j6-12141109 Schedule Reindex Delete Run Configuration History Event Date Reindexed 14-12-2026, 11:10 AM Created 14-12-2026, 11:10 AM ✅ 2 documents indexed ⚠️ 1 document not indexe
- ✔ skip reason is human-readable (Unsupported format / not indexed) → "Toolkits & Indexes QA5-idx-tk-12141109 Configuration Indexes Save Cancel INDEXES qa5-j6-12141109 14.12.2026 0 / 2 1 qa5-j6-12141109 Schedule Reindex Delete Run Configuration History Event Date Reindexed 14-12-2026, 11:10 AM Created 14-12-2026, 11:10 AM ✅ 2 documents indexed ⚠️ 1 document not indexe
- ✔ indexed count is shown (2 files) → "Toolkits & Indexes QA5-idx-tk-12141109 Configuration Indexes Save Cancel INDEXES qa5-j6-12141109 14.12.2026 0 / 2 1 qa5-j6-12141109 Schedule Reindex Delete Run Configuration History Event Date Reindexed 14-12-2026, 11:10 AM Created 14-12-2026, 11:10 AM ✅ 2 documents indexed ⚠️ 1 document not indexe
- ✔ categorised text present (documents indexed / not indexed / Unsupported format) → "Toolkits & Indexes QA5-idx-tk-12141109 Configuration Indexes Save Cancel INDEXES qa5-j6-12141109 14.12.2026 0 / 2 1 qa5-j6-12141109 Schedule Reindex Delete Run Configuration History Event Date Reindexed 14-12-2026, 11:10 AM Created 14-12-2026, 11:10 AM ✅ 2 documents indexed ⚠️ 1 document not indexe
- ✘ no raw JSON and no "undefined" in the run message `[D6]` → "Toolkits & Indexes QA5-idx-tk-12141109 Configuration Indexes Save Cancel INDEXES qa5-j6-12141109 14.12.2026 0 / 2 1 qa5-j6-12141109 Schedule Reindex Delete Run Configuration History Event Date Reindexed 14-12-2026, 11:10 AM Created 14-12-2026, 11:10 AM ✅ 2 documents indexed ⚠️ 1 document not indexe
- ✘ manual run is not described as "by schedule" `[D6]` → "Toolkits & Indexes QA5-idx-tk-12141109 Configuration Indexes Save Cancel INDEXES qa5-j6-12141109 14.12.2026 0 / 2 1 qa5-j6-12141109 Schedule Reindex Delete Run Configuration History Event Date Reindexed 14-12-2026, 11:10 AM Created 14-12-2026, 11:10 AM ✅ 2 documents indexed ⚠️ 1 document not indexe

![UJ-INDEX-006-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-006-2.png)
![UJ-INDEX-006-2-detail.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-006-2-detail.png)

## Step 3 ✔ Control: reindex adds a second entry

- ✔ history gained a row → "before 1, after 2"
- ✔ new row labelled Reindexed → "Toolkits & Indexes QA5-idx-tk-12141109 Configuration Indexes Save Cancel INDEXES qa5-j6-12141109 14.12.2026 0 / 2 1 qa5-j6-12141109 Schedule Reindex Delete Run Configuration History Event Date Reindexed 14-12-2026, 11:10 AM Reindexed 14-12-2026, 11:10 AM Created 14-12-2026, 11:10 AM ✅ Up to date — 

![UJ-INDEX-006-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-006-3.png)

