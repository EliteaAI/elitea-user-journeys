# UJ-INDEX-008 — A schedule really runs, unattended, and the result is searchable: latest run

**KNOWN** · run `12211245` · published 2026-12-21 13:10 UTC · Sshchornyi · rerun · demo.elitea.ai · journey verdict **FAIL (known D8)** · old app **WORKS** · priority 1

Journey: [UJ-INDEX-008](../../journeys/index/UJ-INDEX-008-scheduled-run.md) · spec: [UJ-INDEX-008-scheduled-run.js](../../specs/index/journeys/UJ-INDEX-008-scheduled-run.js) · report: [2026-12-21-1310-Sshchornyi-rerun.md](../../reports/index/2026-12-21-1310-Sshchornyi-rerun.md) · [history](../../history/index/UJ-INDEX-008.md) · all files: Release [`evidence-index`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-index)

🎬 **Video of the whole run:** [UJ-INDEX-008-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-008-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D8** reproduced

## Step 0 ✔ Seed bucket, toolkit, index (first run completes); upload qa5-sched.txt; marker not searchable yet

- ℹ counter after first run → "0 / 1"
- ✔ first run finished: 1 file indexed → "0 / 1"
- ✔ fixtures uploaded → [201, 201]
- ℹ search before → "Assistant Tool result: [ { \"metadata\": { \"bucket\": \"qa5-sch-12211245\", \"chunk_id\": 1, \"chunk_type\": \"document\", \"headers\": \"\", \"method_name\": \"text\", \"object_key\": \"qa5-alpha.txt\", \"source\": \"qa5-alpha.txt\", \"title\": \"qa5-alpha.txt\" }, \"page_content\": \"QA5 alpha d
- ✔ marker not found before the schedule runs → ": \"qa5-sch-12211245\", \"chunk_id\": 1, \"chunk_type\": \"document\", \"headers\": \"\", \"method_name\": \"text\", \"object_key\": \"qa5-alpha.txt\", \"source\": \"qa5-alpha.txt\", \"title\": \"qa5-alpha.txt\" }, \"page_content\": \"QA5 alpha doc\\nRef: IDX-5000\\nAlpha plain text.\", \"score\": 

![UJ-INDEX-008-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-008-0.png)

## Step 1 ✔ Configuration sub-tab: Schedule switch and cog enabled; cog opens Schedule settings

- ℹ Run: switch enabled → true
- ✔ switch disabled on History → "switch"
- ✔ Schedule switch enabled on Configuration → "switch"
- ✔ modal offers Default / Advanced → "radiogroup"

![UJ-INDEX-008-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-008-1.png)

## Step 2 ✔ Advanced cron = now + 3 min

- ℹ browser tz / cron → ["Europe/Kiev", "51 12 * * *", "Mon Dec 21 2026 12:51:21 GMT+0200 (Eastern European Standard Time)"]
- ℹ typed cron → "51 12 * * *"
- ✔ Advanced cron field holds the chosen time → "51 12 * * *"

![UJ-INDEX-008-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-008-2.png)

## Step 3 ✔ Apply, then switch Schedule on: the schedule is saved and Active

- ℹ switch right after Apply (observed: off) → false
- ℹ reopened modal → "Schedule settings Default Advanced Preset Custom Preset Minute Every Specific Range Every N Values 51 Values Hour Every Specific Range Every N Values 12 Values Day of month Every Specific Range Every N Month Every Specific Range Every N Day of week Every Specific Range Every N minute – hour – day (
- ✔ reopened modal shows the saved time → "Schedule settings Default Advanced Preset Custom Preset Minute Every Specific Range Every N Values 51 Values Hour Every Specific Range Every N Values 12 Values Day of month Every Specific Range Every N Month Every Specific Range Every N Day of week Every Specific Range Every N minute – hour – day (
- ✔ Schedule switch is on (Active) → "switch"

![UJ-INDEX-008-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-008-3.png)
![UJ-INDEX-008-3-reopened.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-008-3-reopened.png)

## Step 4 ✔ Navigate away to Chat and wait past the target time

- ℹ waited until → "Mon Dec 21 2026 12:53:03 GMT+0200 (Eastern European Standard Time)"

![UJ-INDEX-008-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-008-4.png)

## Step 5 ✘ Back on the index: it has been reindexed by the schedule

- ℹ index page → "Toolkits & Indexes QA5-sch-tk-12211245 Configuration Indexes Save Discard INDEXES qa5-sch-12211245 21.12.2026 0 / 1 qa5-sch-12211245 Schedule Reindex Delete Run Configuration History Tool Search Index Cut Off (0 - 1) 0.1 Extended Search 1 [] Filter 1 {} Full Text Search 1 {} Output Fields 1 [] Quer
- ✘ counter shows 2 files `[D8]` → "0 / 1"
- ✘ schedule shows a successful last run `[D8]` → "Toolkits & Indexes QA5-sch-tk-12211245 Configuration Indexes Save Discard INDEXES qa5-sch-12211245 21.12.2026 0 / 1 qa5-sch-12211245 Schedule Reindex Delete Run Configuration History Tool Search Index Cut Off (0 - 1) 0.1 Extended Search 1 [] Filter 1 {} Full Text Search 1 {} Output Fields 1 [] Quer

![UJ-INDEX-008-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-008-5.png)

## Step 6 ✘ Run History lists a run by the schedule

- ℹ history → "Toolkits & Indexes QA5-sch-tk-12211245 Configuration Indexes Save Discard INDEXES qa5-sch-12211245 21.12.2026 0 / 1 qa5-sch-12211245 Schedule Reindex Delete Run Configuration History Event Date Reindexed 21-12-2026, 12:46 PM Created 21-12-2026, 12:46 PM ✅ 1 document indexed Assistant Successfully i
- ✘ history lists a second run (by the schedule) besides the first `[D8]` → "Toolkits & Indexes QA5-sch-tk-12211245 Configuration Indexes Save Discard INDEXES qa5-sch-12211245 21.12.2026 0 / 1 qa5-sch-12211245 Schedule Reindex Delete Run Configuration History Event Date Reindexed 21-12-2026, 12:46 PM Created 21-12-2026, 12:46 PM ✅ 1 document indexed Assistant Successfully i

![UJ-INDEX-008-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-008-6.png)

## Step 7 ✘ Search the marker: found in qa5-sched.txt

- ℹ search after → " Tool result: [ { \"metadata\": { \"bucket\": \"qa5-sch-12211245\", \"chunk_id\": 1, \"chunk_type\": \"document\", \"headers\": \"\", \"method_name\": \"text\", \"object_key\": \"qa5-alpha.txt\", \"source\": \"qa5-alpha.txt\", \"title\": \"qa5-alpha.txt\" }, \"page_content\": \"QA5 alpha doc\\nRef:
- ✘ marker found, from qa5-sched.txt `[D8]` → " Tool result: [ { \"metadata\": { \"bucket\": \"qa5-sch-12211245\", \"chunk_id\": 1, \"chunk_type\": \"document\", \"headers\": \"\", \"method_name\": \"text\", \"object_key\": \"qa5-alpha.txt\", \"source\": \"qa5-alpha.txt\", \"title\": \"qa5-alpha.txt\" }, \"page_content\": \"QA5 alpha doc\\nRef:

![UJ-INDEX-008-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-008-7.png)

