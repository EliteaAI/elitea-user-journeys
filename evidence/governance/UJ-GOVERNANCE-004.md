# UJ-GOVERNANCE-004 — Score with the right engine: latest run

**KNOWN** · run `12181626` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-GOVERNANCE-004](../../journeys/governance/UJ-GOVERNANCE-004-scoring-engines.md) · spec: [UJ-GOVERNANCE-004-scoring-engines.js](../../specs/governance/journeys/UJ-GOVERNANCE-004-scoring-engines.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-004.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-004-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P1** reproduced

## Step 0 ✔ Seed fixtures (API): agent, dataset with 2 cases, an AI, a Code and a Human dimension

- ℹ cases → ["25", "26"]

![UJ-GOVERNANCE-004-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-0.png)

## Step 1 ✔ Library: the 3 dimensions are listed with their engines AI / Code / Human

- ✔ the judge, code and human dimensions are listed with engine AI / Code / Human → "{\"judge\":1,\"code\":1,\"human\":1}"

![UJ-GOVERNANCE-004-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-1.png)
![UJ-GOVERNANCE-004-1-library.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-1-library.png)

## Step 2 ✘ Runs: pick the dataset; Score against offers the AI, Code and Human dimensions

- ℹ Score against offers → "{\"judge\":1,\"code\":0,\"human\":1}"
- ℹ the form names why the code dimension is missing → "no: it is silently left out (EvaluationRunsView.tsx:91-99)"
- ✔ the judge and the human dimensions are offered → "{\"judge\":1,\"code\":0,\"human\":1}"
- ✘ the code dimension is offered too (old: bound and scored in the same run) `[P1]` → "{\"judge\":1,\"code\":0,\"human\":1}"

![UJ-GOVERNANCE-004-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-2.png)
![UJ-GOVERNANCE-004-2-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-2-form.png)

## Step 3 ✔ Tick the dimensions → Run evaluation: the run starts for 2 cases

- ✔ a new run row appears for 2 cases → "35: finished\n2 of 2 case(s)\nScore 100\nScorecard "

![UJ-GOVERNANCE-004-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-3.png)
![UJ-GOVERNANCE-004-3-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-3-run.png)

## Step 4 ✔ Wait for completion: finished, 2 of 2 cases

- ✔ the run finished with 2 of 2 cases → "finished\n2 of 2 case(s)\nScore 100\nScorecard"

![UJ-GOVERNANCE-004-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-4.png)
![UJ-GOVERNANCE-004-4-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-4-done.png)

## Step 5 ✔ Scorecard: the judge scored both cases, the human results wait for a reviewer

- ℹ results → "Case 25\n100 / 100\nThe agent names Paris, which is the same capital city as the expected answer. | Case 25\nWaiting for a human score\nWaiting for a human score.\nScore\nScore\nNote\nNote\nSave score | Case 26\n100 / 100\nThe agent named Tokyo, which is the same capital city as the expected answer
- ✔ 2 judge results scored 100 / 100 → "Case 25\n100 / 100\nThe agent names Paris, which is the same capital city as the expected answer. | Case 25\nWaiting for a human score\nWaiting for a human score.\nScore\nScore\nNote\nNote\nSave score | Case 26\n100 / 100\nThe agent named Tokyo, which is the same capital city as the expected answer
- ✔ 2 human results read "Waiting for a human score" with a Save score control → "Case 25\n100 / 100\nThe agent names Paris, which is the same capital city as the expected answer. | Case 25\nWaiting for a human score\nWaiting for a human score.\nScore\nScore\nNote\nNote\nSave score | Case 26\n100 / 100\nThe agent named Tokyo, which is the same capital city as the expected answer
- ✔ the headline counts only scored results: Overall 100 / 100 → "Overall 100 / 100"

![UJ-GOVERNANCE-004-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-5.png)
![UJ-GOVERNANCE-004-5-scorecard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-5-scorecard.png)

## Step 6 ✘ The code dimension: scored, or named as not served by this release

- ✔ the scorecard names the code-engine gap ("Not served by this release:" … no code sandbox) → "Not served by this release:platform validations are code-engine bindings, and there is no code sandbox in elitea-main"
- ✘ the code dimension is scored on both cases (old: Code 100, 2/2) `[P1]` → "code dimension in the scorecard: false"

![UJ-GOVERNANCE-004-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-6.png)
![UJ-GOVERNANCE-004-6-not-served.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-6-not-served.png)

## Step 7 ✔ Human score: 10 with a note on case 1 → saved and attributed to the reviewer

- ℹ human score line → "Scored 10 by reviewer 31: Ref: EVL4-5-12181626 too terse"
- ✔ the result shows the score and the note: "Scored 10 by reviewer … : Ref: EVL4-5" → "Scored 10 by reviewer 31: Ref: EVL4-5-12181626 too terse"
- ✔ the score is attributed to a reviewer (who) → "Scored 10 by reviewer 31: Ref: EVL4-5-12181626 too terse"
- ℹ when: the UI shows no time of the score (old UI neither; API created_at) → "not shown"

![UJ-GOVERNANCE-004-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-7.png)
![UJ-GOVERNANCE-004-7-human.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-7-human.png)

## Step 8 ✔ Headline recomputed after the human score (judge 100, 100, human 10 → 70)

- ℹ headline before → after → "Overall 100 / 100 → Overall 70 / 100; mean of the shown scores 70"
- ✔ the human result now shows 10 / 100 → "Case 25\n100 / 100\nThe agent names Paris, which is the same capital city as the expected answer. | Case 25\n10 / 100\nRef: EVL4-5-12181626 too terse\nScored 10 by reviewer 31: Ref: EVL4-5-12181626 too terse\nScore\nScore\nNote\nNote\nRe-score | Case 26\n100 / 100\nThe agent named Tokyo, which is t
- ✔ the headline dropped and equals the mean of the shown scores → "Overall 100 / 100 → Overall 70 / 100 (shown mean 70)"
- ℹ old app aggregates per case first (Total 85 = mean of case 70 and case 100); NG averages results (P13 family) → "Overall 70 / 100"

![UJ-GOVERNANCE-004-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-8.png)
![UJ-GOVERNANCE-004-8-headline.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-8-headline.png)

## Step 9 ✔ Re-score 40: the newest score is in force and the headline follows

- ℹ headline → "Overall 70 / 100 → Overall 80 / 100; mean of the shown scores 80"
- ✔ the human line shows the re-score: "Scored 40 by reviewer … : Ref: EVL4-6" → "Scored 40 by reviewer 31: Ref: EVL4-6-12181626 re-scored"
- ✔ the result shows 40 / 100 and no longer 10 / 100 → "Case 25\n100 / 100\nThe agent names Paris, which is the same capital city as the expected answer. | Case 25\n40 / 100\nRef: EVL4-6-12181626 re-scored\nScored 40 by reviewer 31: Ref: EVL4-6-12181626 re-scored\nScore\nScore\nNote\nNote\nRe-score | Case 26\n100 / 100\nThe agent named Tokyo, which is t
- ✔ the headline rose and equals the mean of the shown scores → "Overall 70 / 100 → Overall 80 / 100 (shown mean 80)"

![UJ-GOVERNANCE-004-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-9.png)
![UJ-GOVERNANCE-004-9-rescore.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-004-9-rescore.png)

