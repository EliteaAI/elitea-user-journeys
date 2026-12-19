# UJ-GOVERNANCE-002 — Build the dataset from what I already have: latest run

**KNOWN** · run `12181538` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-GOVERNANCE-002](../../journeys/governance/UJ-GOVERNANCE-002-dataset-sources.md) · spec: [UJ-GOVERNANCE-002-dataset-sources.js](../../specs/governance/journeys/UJ-GOVERNANCE-002-dataset-sources.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-002.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-002-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P7** reproduced

## Step 0 ✔ Seed fixtures (API): agent, an empty dataset, 1 AI dimension


![UJ-GOVERNANCE-002-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-0.png)

## Step 1 ✔ Agent → Evaluation → Datasets: open the empty dataset

- ✔ the dataset is listed with 0 cases and its case panel opens → "qa5-evl2-capitals-12181538\n0 case(s)"

![UJ-GOVERNANCE-002-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-1.png)
![UJ-GOVERNANCE-002-1-dataset.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-1-dataset.png)

## Step 2 ✘ Add-case options: type by hand, import a file, from chats and runs

- ✔ a case can be typed by hand (input + Add case) → "manual form: true"
- ✘ an Import file and a From chats and runs option are offered `[P7]` → "import controls: 0, promote controls: 0; panel: Datasets\nqa5-evl2-capitals-12181538\n0 case(s)\nCases\nDelete dataset\nNo cases yet. A run needs at least one question to ask.\nWhat the agent is asked\nWhat the agent is asked\nExpected answer (optional)\nExpected answer (optional)\nAdd case\nReleas

![UJ-GOVERNANCE-002-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-2.png)
![UJ-GOVERNANCE-002-2-add-options.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-2-add-options.png)

## Step 3 ✔ Type 4 cases by hand: France, Italy, Spain, Canada

- ✔ the 4 typed cases are listed → "What is the capital of France? | What is the capital of Italy? | What is the capital of Spain? | What is the capital of Canada? "
- ✔ the panel reads "4 active" → "4 active"

![UJ-GOVERNANCE-002-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-3.png)
![UJ-GOVERNANCE-002-3-typed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-3-typed.png)

## Step 4 ✘ Import cases from a CSV / JSON file

- ✘ an Import file control is offered for the dataset `[P7]` → "import controls: 0"

![UJ-GOVERNANCE-002-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-4.png)
![UJ-GOVERNANCE-002-4-import.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-4-import.png)

## Step 5 ✘ Promote a real chat turn into a case

- ✘ a From chats and runs (promote) control is offered for the dataset `[P7]` → "promote controls: 0"

![UJ-GOVERNANCE-002-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-5.png)
![UJ-GOVERNANCE-002-5-promote.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-5-promote.png)

## Step 6 ✔ Exclude the bad case (Spain): "3 active"

- ✔ the Spain case is unticked and the panel reads "3 active" → "checked=false chip=3 active"
- ✔ the dataset still holds 4 cases → "qa5-evl2-capitals-12181538\n4 case(s)"

![UJ-GOVERNANCE-002-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-6.png)
![UJ-GOVERNANCE-002-6-excluded.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-6-excluded.png)

## Step 7 ✔ Runs: pick the dataset and the dimension → Run evaluation: the run covers 3 cases

- ✔ a new run row appears for 3 cases (the excluded one is not counted) → "31: running\n2 of 3 case(s)\nNo score\nScorecard\nStop "

![UJ-GOVERNANCE-002-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-7.png)
![UJ-GOVERNANCE-002-7-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-7-form.png)
![UJ-GOVERNANCE-002-7-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-7-run.png)

## Step 8 ✔ Wait for completion: finished, 3 of 3 cases

- ✔ the run finished with 3 of 3 cases → "finished\n3 of 3 case(s)\nScore 100\nScorecard"

![UJ-GOVERNANCE-002-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-8.png)
![UJ-GOVERNANCE-002-8-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-8-done.png)

## Step 9 ✔ Scorecard: only the included cases are scored, the Spain case is not

- ✔ 3 results, one per included case → "Case 13\n100 / 100\nThe agent answered Paris, which is the same capital city named in the expected answer. | Case 14\n100 / 100\nThe agent named Rome, which is the same capital city as the expected answer. | Case 16\n100 / 100\nThe agent named Ottawa, which is the same capital city as the expected 
- ✔ no result for the excluded Spain case (Case 15) → "cases scored: 13, 14, 16; excluded: 15"
- ℹ scores → "100 / 100, 100 / 100, 100 / 100"

![UJ-GOVERNANCE-002-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-9.png)
![UJ-GOVERNANCE-002-9-scorecard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-002-9-scorecard.png)

