# UJ-GOVERNANCE-003 — Let ELITEA draft the scoring rules from my instructions: latest run

**KNOWN** · run `12181559` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-GOVERNANCE-003](../../journeys/governance/UJ-GOVERNANCE-003-drafted-dimensions.md) · spec: [UJ-GOVERNANCE-003-drafted-dimensions.js](../../specs/governance/journeys/UJ-GOVERNANCE-003-drafted-dimensions.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-003.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-003-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P12** reproduced · **P8** reproduced

## Step 0 ✔ Seed fixtures (API): agent, a second agent, dataset with 2 cases

- ℹ cases → ["19", "20"]

![UJ-GOVERNANCE-003-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-0.png)

## Step 1 ✘ Library: let ELITEA draft dimensions from the agent instructions (Build with AI)

- ℹ "New dimension" opens the blank manual editor directly (no Select / Create manually / Build with AI menu) → "AI controls in the editor: 0"
- ✔ a "New dimension" control is offered → "add: true"
- ✘ a Build with AI (draft dimensions from the agent instructions) control is offered `[P8]` → "AI-draft controls: 0; library header: Evaluation library\n\nDefine reusable scoring dimensions for this project.\n\ninput AI\nAI\nScale 0–100\nHigher is better\nTarget > 30\nWeight 1\noutput AI\nAI\nScale 0–100"

![UJ-GOVERNANCE-003-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-1.png)
![UJ-GOVERNANCE-003-1-library.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-1-library.png)
![UJ-GOVERNANCE-003-1-new-opens-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-1-new-opens-editor.png)

## Step 2 ✔ Write dimension 1 in the Project library: rubric, weight 3, target >= 90

- ✔ the dimension is listed in the Library → "qa5-evl3-capital-12181559\nAI\nScale 0–100\nHigher is better\nTarget >= 90\nWeight 3 "
- ✔ its row shows AI, Target >= 90 and Weight 3 → "qa5-evl3-capital-12181559\nAI\nScale 0–100\nHigher is better\nTarget >= 90\nWeight 3"

![UJ-GOVERNANCE-003-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-2.png)
![UJ-GOVERNANCE-003-2-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-2-editor.png)
![UJ-GOVERNANCE-003-2-row.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-2-row.png)

## Step 3 ✔ Write dimension 2 for this agent only: rubric, weight 1, target >= 70

- ✔ the agent-only dimension is listed in this agent's Library → "qa5-evl3-marker-12181559\nAI\nScale 0–100\nHigher is better\nTarget >= 70\nWeight 1 "
- ✔ its row shows AI, Target >= 70 and Weight 1 → "qa5-evl3-marker-12181559\nAI\nScale 0–100\nHigher is better\nTarget >= 70\nWeight 1"

![UJ-GOVERNANCE-003-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-3.png)
![UJ-GOVERNANCE-003-3-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-3-editor.png)
![UJ-GOVERNANCE-003-3-library.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-3-library.png)

## Step 4 ✔ Reopen both: the scopes read "Project library" and "This agent only"

- ✔ dimension 1 scope reads "Project library" → "Project library"
- ✔ dimension 2 scope reads "This agent only" and keeps its rubric → "This agent only | 100 when the output ends with a line that is exactly Ref: EVL3-1-12181559, 0 oth"

![UJ-GOVERNANCE-003-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-4.png)
![UJ-GOVERNANCE-003-4-scope-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-4-scope-agent.png)
![UJ-GOVERNANCE-003-4-scope-project.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-4-scope-project.png)

## Step 5 ✔ Another agent's Library: the project dimension is there, the agent-only one is not

- ✔ the Project library dimension is listed for the other agent → "11 rows"
- ✔ the agent-only dimension is not listed for the other agent → "qa5-evl3-capital-12181555\nAI\nScale 0–100\nHigher is better\nTarget >= 90\nWeight 3 | qa5-evl3-capital-12181559\nAI\nScale 0–100\nHigher is better\nTarget >= 90\nWeight 3"

![UJ-GOVERNANCE-003-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-5.png)
![UJ-GOVERNANCE-003-5-other-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-5-other-agent.png)

## Step 6 ✔ Runs: pick the dataset and both dimensions → Run evaluation

- ✔ both dimensions are offered in the run form → "[1,1]"
- ✔ a new run row appears for 2 cases → "33: finished\n2 of 2 case(s)\nScore 100\nScorecard "

![UJ-GOVERNANCE-003-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-6.png)
![UJ-GOVERNANCE-003-6-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-6-form.png)
![UJ-GOVERNANCE-003-6-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-6-run.png)

## Step 7 ✔ Wait for completion: finished, 2 of 2 cases

- ✔ the run finished with 2 of 2 cases and a score → "finished\n2 of 2 case(s)\nScore 100\nScorecard"

![UJ-GOVERNANCE-003-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-7.png)
![UJ-GOVERNANCE-003-7-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-7-done.png)

## Step 8 ✘ Scorecard: both dimensions scored on every case and named

- ✔ 4 results (2 cases × 2 dimensions), each with a score → "Case 19\n100 / 100\nThe agent names Paris, which is the same capital city as the expected answer. | Case 19\n100 / 100\nThe agent's output ends with a line exactly matching \"Ref: EVL3-1-12181559\". | Case 20\n100 / 100\nThe agent names Tokyo, which matches the expected capital city. | Case 20\n100
- ℹ scores → "100 / 100, 100 / 100, 100 / 100, 100 / 100"
- ✘ the scorecard names both dimensions (a per-dimension row each) `[P12]` → "Scorecard\n2 of 2 case(s)Overall 100 / 100Scored by running the agent’s instructions as a single model turn. Tools and toolkits were not used.\nConsumption\nAgent\n212 tokens\nnot priced\n2 call(s)\nJudge\n1,043 tokens\nnot priced\n4 call(s)\nTotal\n1,255 tokens\nnot priced\n6 call(s)\nMoney is an 

![UJ-GOVERNANCE-003-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-8.png)
![UJ-GOVERNANCE-003-8-scorecard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-003-8-scorecard.png)

