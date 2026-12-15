# UJ-INDEX-002 — Watch progress and stop a run: latest run

**KNOWN** · run `12101042` · published 2026-12-10 10:19 UTC · Sshchornyi · round · demo.elitea.ai 17 · journey verdict **FAIL (known D1, D2)** · old app **WORKS** · priority 1

Journey: [UJ-INDEX-002](../../journeys/index/UJ-INDEX-002-stop-run.md) · spec: [UJ-INDEX-002-stop-run.js](../../specs/index/journeys/UJ-INDEX-002-stop-run.js) · report: [2026-12-09-Sshchornyi.md](../../reports/index/2026-12-09-Sshchornyi.md) · [history](../../history/index/UJ-INDEX-002.md) · all files: Release [`evidence-index`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-index)

🎬 **Video of the whole run:** [UJ-INDEX-002-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-002-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced

## Step 0 ✔ Seed 240 files (API)

- ℹ uploaded → 240
- ✔ 240 files uploaded → "240"

![UJ-INDEX-002-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-002-0.png)

## Step 1 ✔ Start index

- ℹ body → "Toolkits & Indexes QA5-idx-tk-12101042 Configuration Indexes Save Cancel INDEXES qa5-j2b-12101042 10.12.2026 – qa5-j2b-12101042 In Progress Stop Chunking Config 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 { \".asm\": { \"max_tokens\": 
- ✔ in-progress status shown → "Toolkits & Indexes QA5-idx-tk-12101042 Configuration Indexes Save Cancel INDEXES qa5-j2b-12101042 10.12.2026 – qa5-j2b-12101042 In Progress Stop Chunking Config 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 { \".asm\": { \"max_tokens\": 
- ✔ Stop control visible while running → "Stop button"

![UJ-INDEX-002-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-002-1.png)

## Step 2 ✘ Click Stop

- ✔ stop confirmation shown → "dialog"
- ✘ dialog has an affirmative button (Stop/Yes/Confirm) `[D2]` → "buttons:  | Cancel | Discard"
- ✘ status Stopped shown, In Progress gone `[D1]` → "Toolkits & Indexes QA5-idx-tk-12101042 Configuration Indexes Save Cancel INDEXES qa5-j2b-12101042 10.12.2026 0 / 0 qa5-j2b-12101042 In Progress Stop Run Configuration History Chunking Config 1 2 3 4 5"
- ✘ Reindex available `[D1]` → "Toolkits & Indexes QA5-idx-tk-12101042 Configuration Indexes Save Cancel INDEXES qa5-j2b-12101042 10.12.2026 0 / 0 qa5-j2b-12101042 In Progress Stop Run Configuration History Chunking Config 1 2 3 4 5"
- ✔ index card present after reload → "Toolkits & Indexes QA5-idx-tk-12101042 Configuration Indexes Save Cancel INDEXES qa5-j2b-12101042 10.12.2026 0 / 0 qa5-j2b-12101042 In Progress Stop Run Configuration History Chunking Config 1 2 3 4 5"
- ✘ after reload the run is not still In Progress `[D1]` → "Toolkits & Indexes QA5-idx-tk-12101042 Configuration Indexes Save Cancel INDEXES qa5-j2b-12101042 10.12.2026 0 / 0 qa5-j2b-12101042 In Progress Stop Run Configuration History Chunking Config 1 2 3 4 5"

![UJ-INDEX-002-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-002-2.png)
![UJ-INDEX-002-2-after-discard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-002-2-after-discard.png)
![UJ-INDEX-002-2-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-002-2-dialog.png)

