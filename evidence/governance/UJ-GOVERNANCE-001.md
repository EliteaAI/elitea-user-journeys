# UJ-GOVERNANCE-001 — Define what good looks like and get a verdict: latest run

**KNOWN** · run `12181518` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-GOVERNANCE-001](../../journeys/governance/UJ-GOVERNANCE-001-weighted-verdict.md) · spec: [UJ-GOVERNANCE-001-weighted-verdict.js](../../specs/governance/journeys/UJ-GOVERNANCE-001-weighted-verdict.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-001.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-001-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D-T** reproduced · **D-V** reproduced · **D-W** reproduced

## Step 0 ✔ Seed fixtures (API): agent, dataset with 3 cases, 3 AI dimensions

- ℹ cases → ["10", "11", "12"]

![UJ-GOVERNANCE-001-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-0.png)

## Step 1 ✔ Agent → Evaluation → Datasets: the dataset is listed with 3 cases

- ✔ the dataset is listed with 3 cases → "qa5-evl1-capitals-12181518\n3 case(s)"

![UJ-GOVERNANCE-001-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-1.png)
![UJ-GOVERNANCE-001-1-datasets.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-1-datasets.png)

## Step 2 ✔ Library: the 3 dimensions are listed (AI, target >= 70)

- ✔ the 3 dimensions are listed → "qa5-evl1-correct-12181518\nAI\nScale 0–100\nHigher is better\nTarget >= 70\nWeight 1 | qa5-evl1-marker-12181518\nAI\nScale 0–100\nHigher is better\nTarget >= 70\nWeight 1 | qa5-evl1-french-12181518\nAI\nScale 0–100\nHigher is better\nTarget >= 70\nWeight 1"
- ✔ each shows AI and its target >= 70 → "qa5-evl1-correct-12181518\nAI\nScale 0–100\nHigher is better\nTarget >= 70\nWeight 1 | qa5-evl1-marker-12181518\nAI\nScale 0–100\nHigher is better\nTarget >= 70\nWeight 1 | qa5-evl1-french-12181518\nAI\nScale 0–100\nHigher is better\nTarget >= 70\nWeight 1"

![UJ-GOVERNANCE-001-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-2.png)
![UJ-GOVERNANCE-001-2-library.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-2-library.png)

## Step 3 ✔ Set the weights: correct 4, french 2, marker 1

- ✔ the rows show Weight 4 / 1 / 2 → "{\"correct\":\"Weight 4\",\"marker\":\"Weight 1\",\"french\":\"Weight 2\"}"

![UJ-GOVERNANCE-001-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-3.png)
![UJ-GOVERNANCE-001-3-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-3-editor.png)
![UJ-GOVERNANCE-001-3-weights.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-3-weights.png)

## Step 4 ✔ Runs: pick the dataset and the 3 dimensions → Run evaluation: the run appears

- ✔ "Run evaluation" is enabled with a dataset and 3 dimensions chosen → "e runs\n\nHow a case runs\nScore against\ninput AI\noutput AI\noutput format AI\noutput human\nqa5-evl1-correct-12181518\nqa5-evl1-french-12181518\nqa5-evl1-marker-12181518\nTRJ answer correctness\nRun evaluation"
- ✔ a new run row appears with its progress → "30: running\n0 of 3 case(s)\nNo score\nScorecard\nStop "

![UJ-GOVERNANCE-001-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-4.png)
![UJ-GOVERNANCE-001-4-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-4-form.png)
![UJ-GOVERNANCE-001-4-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-4-run.png)

## Step 5 ✔ Wait for completion: finished, 3 of 3 cases, a score

- ✔ the run finished → "finished\n3 of 3 case(s)\nScore 66.67\nScorecard"
- ✔ 3 of 3 cases done → "finished\n3 of 3 case(s)\nScore 66.67\nScorecard"
- ✔ the row shows a score → "finished\n3 of 3 case(s)\nScore 66.67\nScorecard"

![UJ-GOVERNANCE-001-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-5.png)
![UJ-GOVERNANCE-001-5-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-5-done.png)

## Step 6 ✔ Open the scorecard: every case scored on every dimension

- ✔ 9 results (3 cases × 3 dimensions), each with a score → "Case 10\n100 / 100\nThe agent names Paris, which is the same capital city as the expected answer. | Case 10\n100 / 100\nThe agent's answer ends with a line exactly matching \"Ref: EVL1-1-12181518\". | Case 10\n0 / 100\nThe answer is written in English, not French. | Case 11\n100 / 100\nThe agent na
- ✔ the judge scored as the rubrics say: 6 × 100, 3 × 0 (French) → "100: 6, 0: 3"
- ℹ a result row names its dimension → "no: Case 10\n100 / 100\nThe agent names Paris, which is the same capital city as the expected answer."

![UJ-GOVERNANCE-001-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-6.png)
![UJ-GOVERNANCE-001-6-scorecard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-6-scorecard.png)

## Step 7 ✘ Each result and each dimension shows its target Met / Missed

- ✘ results say Met or Missed against target >= 70 `[D-T]` → "Case 10\n100 / 100\nThe agent names Paris, which is the same capital city as the expected answer. | Case 10\n100 / 100\nThe agent's answer ends with a line exactly matching \"Ref: EVL1-1-12181518\". | Case 10\n0 / 100\nThe answer is written in English, not French."
- ✘ a per-dimension row shows the French dimension missed (0/3 met) `[D-T]` → "Scorecard\n3 of 3 case(s)Overall 66.67 / 100Scored by running the agent’s instructions as a single model turn. Tools and toolkits were not used.\nConsumption\nAgent\n229 tokens\nnot priced\n3 call(s)\nJudge\n2,154 tokens\nnot priced\n9 call(s)\nTotal\n2,383 tokens\nnot priced\n12 call(s)\nMoney is 

![UJ-GOVERNANCE-001-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-7.png)
![UJ-GOVERNANCE-001-7-targets.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-7-targets.png)

## Step 8 ✘ Headline: one weighted score per run (old 71.43)

- ℹ headline → "Overall 66.67 / 100"
- ℹ run row → "finished\n3 of 3 case(s)\nScore 66.67\nScorecard"
- ✔ one headline score per run is shown → "Overall 66.67 / 100"
- ✘ the headline applies the weights: Overall 71.43 / 100 (plain mean 66.67) `[D-W]` → "Overall 66.67 / 100"

![UJ-GOVERNANCE-001-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-8.png)
![UJ-GOVERNANCE-001-8-headline.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-8-headline.png)

## Step 9 ✘ Verdict: the run says how many cases met all targets and how many missed

- ✘ the scorecard or run row shows met-all-targets 0 and missed 3 (or a Passed / Warning / Failed verdict) `[D-V]` → "finished\n3 of 3 case(s)\nScore 66.67\nScorecard || Scorecard\n3 of 3 case(s)Overall 66.67 / 100Scored by running the agent’s instructions as a single model turn. Tools and toolkits were not used.\nConsumption\nAgent\n229 tokens\nnot priced\n3 call(s)\nJudge\n2,154 tokens\nnot priced\n9 call(s)\nTo

![UJ-GOVERNANCE-001-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-9.png)
![UJ-GOVERNANCE-001-9-verdict.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-001-9-verdict.png)

