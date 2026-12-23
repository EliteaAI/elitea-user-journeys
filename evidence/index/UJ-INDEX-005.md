# UJ-INDEX-005 — Save vs Save & Reindex: latest run

**Corresponds to Old app** · run `12211238` · published 2026-12-21 13:10 UTC · Sshchornyi · rerun · demo.elitea.ai · journey verdict **not run** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-INDEX-005](../../journeys/index/UJ-INDEX-005-save-reindex.md) · spec: [UJ-INDEX-005-save-reindex.js](../../specs/index/journeys/UJ-INDEX-005-save-reindex.js) · report: [2026-12-21-1310-Sshchornyi-rerun.md](../../reports/index/2026-12-21-1310-Sshchornyi-rerun.md) · [history](../../history/index/UJ-INDEX-005.md) · all files: Release [`evidence-index`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-index)

🎬 **Video of the whole run:** [UJ-INDEX-005-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-005-PASS.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D4** not reproduced

## Step 0 ✔ Seed fixtures and build the index

- ℹ upload statuses → [201, 201, 201]
- ✔ index built: 2 files indexed → "counter=\"0 / 2\""

![UJ-INDEX-005-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-005-0.png)

## Step 1 ✔ Configuration tab, form clean: only Reindex

- ✔ Reindex button visible → "Reindex"
- ✔ Save not shown while form is clean → "Save"
- ✔ Save & Reindex not shown while form is clean → "Save & Reindex"

![UJ-INDEX-005-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-005-1.png)

## Step 2 ✔ Change Progress Step 10 → 20: Save and Save & Reindex appear

- ℹ history before → "Toolkits & Indexes QA5-idx-tk-12211238 Configuration Indexes Save Discard INDEXES qa5-j5-12211238 21.12.2026 0 / 2 1 qa5-j5-12211238 Schedule Reindex Delete Run Configuration History Event Date Reindexed 21-12-2026, 12:38 PM Created 21-12-2026, 12:38 PM ✅ 2 documents indexed ⚠️ 1 document not index
- ℹ progress step initial → "10"
- ✔ Save appears → "Save"
- ✔ Save & Reindex appears → "Save & Reindex"

![UJ-INDEX-005-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-005-2.png)

## Step 3 ✔ Click Save: saved, no run started

- ✔ no run started (no In Progress) → "Toolkits & Indexes QA5-idx-tk-12211238 Configuration Indexes Save Discard INDEXES qa5-j5-12211238 21.12.2026 0 / 2 1 qa5-j5-12211238 Schedule Reindex Delete Run Configuration History Chunking Config 1"
- ✔ Save buttons gone once saved → "Save"
- ℹ history after save → "Toolkits & Indexes QA5-idx-tk-12211238 Configuration Indexes Save Discard INDEXES qa5-j5-12211238 21.12.2026 0 / 2 1 qa5-j5-12211238 Schedule Reindex Delete Run Configuration History Event Date Reindexed 21-12-2026, 12:38 PM Created 21-12-2026, 12:38 PM ✅ 2 documents indexed ⚠️ 1 document not index
- ✔ history unchanged (no new run) → "before 1, after 1"
- ✔ control: Progress Step is 20 after reload → "value=20"

![UJ-INDEX-005-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-005-3.png)
![UJ-INDEX-005-3-after-save.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-005-3-after-save.png)

## Step 4 ✔ Change to 30, Save & Reindex, confirm

- ✔ confirmation dialog shown (old app has one) `[D4]` → "Reindex confirmation Are you sure to reindex the qa5-j5-12211238 index? This will replace all current index data and can't be undone once started. Cancel Save & Reindex"
- ✔ run finished without Failed → "Toolkits & Indexes QA5-idx-tk-12211238 Configuration Indexes Save Discard INDEXES qa5-j5-12211238 21.12.2026 0 / 2 1 qa5-j5-12211238 Schedule Reindex Delete Run Configuration History Tool Search Index Cut Off (0 - 1) 0.1 Extended Search 1 [] Filter 1"
- ✔ index shows 2 indexed again → "counter=\"0 / 2\""
- ℹ history after save&reindex → "Toolkits & Indexes QA5-idx-tk-12211238 Configuration Indexes Save Discard INDEXES qa5-j5-12211238 21.12.2026 0 / 2 1 qa5-j5-12211238 Schedule Reindex Delete Run Configuration History Event Date Reindexed 21-12-2026, 12:39 PM Reindexed 21-12-2026, 12:38 PM Created 21-12-2026, 12:38 PM ✅ Up to date —
- ✔ history gained a run → "before 1, after 2"
- ✔ Progress Step 30 persisted → "value=30"

![UJ-INDEX-005-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-005-4.png)
![UJ-INDEX-005-4-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-005-4-dialog.png)

