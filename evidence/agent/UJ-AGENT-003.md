# UJ-AGENT-003 — Prove quality: evaluate the agent and read the run's analytics: latest run

**Corresponds to Old app** · run `12212111` · published 2026-12-21 18:36 UTC · aliaksandr-valadzko · rerun · demo.elitea.ai · journey verdict **PASS with defects** · old app **NOT OBSERVED** · priority 1

Journey: [UJ-AGENT-003](../../journeys/agent/UJ-AGENT-003-evaluate-analytics.md) · spec: [UJ-AGENT-003-evaluate-analytics.js](../../specs/agent/journeys/UJ-AGENT-003-evaluate-analytics.js) · report: [2026-12-21-1836-aliaksandr-valadzko-rerun.md](../../reports/agent/2026-12-21-1836-aliaksandr-valadzko-rerun.md) · [history](../../history/agent/UJ-AGENT-003.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-003-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-PASS.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D5** not reproduced

## Step 0 ✔ Seed fixtures (API): agent, dataset with 3 cases, pass/fail dimension

- ℹ cases → ["107", "108", "109"]

![UJ-AGENT-003-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-0.png)

## Step 1 ✔ Open the agent → Evaluation tab → Datasets: the dataset is listed

- ✔ the dataset is listed with 3 cases → "qa5-eval-ds-12212111\n3 case(s)"

![UJ-AGENT-003-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-1.png)
![UJ-AGENT-003-1-datasets.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-1-datasets.png)

## Step 2 ✔ Runs → pick the dataset and the dimension → Run evaluation: the run appears

- ✔ the agent-only dimension is offered under "Score against" → "run-dimension-59"
- ✔ a run scored against an agent-only dimension starts `[D5]` → "no error"
- ℹ runs existing after the D5 probe → ["87"]
- ✔ "Run evaluation" is enabled with a dataset and a dimension chosen → "rrect-12181854\nqa5-evl8-correct-12181859\nqa5-evl9-correct-12181938\nqa5-evl9-correct-12181946\nqa5-marker-12211433\nqa5-marker-12212111\nqa5-marker-agentonly-12212111\nTRJ answer correctness\nRun evaluation"
- ✔ a new run row appears in Runs → "rows before 0, new 88; "
- ✔ the new run shows a status and progress → "finished\n3 of 3 case(s)\nScore 100\nScorecard"

![UJ-AGENT-003-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-2.png)
![UJ-AGENT-003-2-agentonly.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-2-agentonly.png)
![UJ-AGENT-003-2-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-2-form.png)
![UJ-AGENT-003-2-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-2-run.png)

## Step 3 ✔ Wait for completion: finished, 3 of 3 cases, a score

- ✔ the run finished → "finished\n3 of 3 case(s)\nScore 100\nScorecard"
- ✔ 3 of 3 cases done → "finished\n3 of 3 case(s)\nScore 100\nScorecard"
- ✔ the row shows a score of 100 → "finished\n3 of 3 case(s)\nScore 100\nScorecard"

![UJ-AGENT-003-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-3.png)
![UJ-AGENT-003-3-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-3-done.png)

## Step 4 ✔ Open the run: the scorecard shows "Overall … / 100" and 3 per-case results

- ✔ the scorecard headline reads "Overall 100 / 100" → "Scorecard\n3 of 3 case(s)Overall 100 / 100Scored by running the agent’s instructions as a single model turn. Tools and toolkits were not used.\nConsumption\nAgent\n159 tokens\n$0.0007\n3 call(s)\nJudge\n657 tokens\n$0.002\n3 call(s)\nTotal\n816 tokens\n$0.0027\n6 call(s)\nMoney is an estimate at th
- ✔ 3 per-case results, each 100 / 100 → "Case 107\n100 / 100\nThe agent's answer exactly matches the expected output text. | Case 108\n100 / 100\nThe agent's answer exactly matches the expected output text. | Case 109\n100 / 100\nThe agent's answer exactly matches the expected output text."

![UJ-AGENT-003-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-4.png)
![UJ-AGENT-003-4-scorecard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-4-scorecard.png)

## Step 5 ✔ Look at the insight cards: Consumption (agent vs judge) and Efficiency (latency p50/p95)

- ℹ no Analytics page with Costs/Tokens/Tools/Health tabs (parity difference, user decision) → "insight cards instead"
- ✔ the Consumption card is shown → "Consumption\nAgent\n159 tokens\n$0.0007\n3 call(s)\nJudge\n657 tokens\n$0.002\n3 call(s)\nTotal\n816 tokens\n$0.0027\n6 call(s)\nMoney is an estimate at the catalogue rate."
- ✔ Consumption shows Agent and Judge rows (not a gap message) → "Consumption\nAgent\n159 tokens\n$0.0007\n3 call(s)\nJudge\n657 tokens\n$0.002\n3 call(s)\nTotal\n816 tokens\n$0.0027\n6 call(s)\nMoney is an estimate at the catalogue rate."
- ✔ the Efficiency card is shown with Latency p50 and p95 → "Efficiency\nLatency p50\n1.4 s\nLatency p95\n1.8 s\nTimeouts\n0\nTokens per case\n272\nCost per case\n$0.0009"

![UJ-AGENT-003-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-5.png)
![UJ-AGENT-003-5-insights.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-5-insights.png)

## Step 6 ✔ The numbers are run-scoped: tokens > 0 and plausible for 3 short cases

- ℹ consumption total row → "Total\n816 tokens\n$0.0027\n6 call(s)"
- ℹ consumption agent row → "Agent\n159 tokens\n$0.0007\n3 call(s)"
- ✔ the total row has a token count above 0 → "Total\n816 tokens\n$0.0027\n6 call(s)"
- ✔ the token count fits a 3-case run (< 100,000), not a project-wide sum → "Total\n816 tokens\n$0.0027\n6 call(s)"

![UJ-AGENT-003-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-6.png)
![UJ-AGENT-003-6-consumption.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-6-consumption.png)

## Step 7 ✔ Control run: case 3 now expects EVL-NOPE-9 → run again → lower score, compared with run 1

- ℹ case 3 expectation changed (fixture data) → "HTTP 200"
- ✔ "Run evaluation" is enabled with a dataset and a dimension chosen → "rrect-12181854\nqa5-evl8-correct-12181859\nqa5-evl9-correct-12181938\nqa5-evl9-correct-12181946\nqa5-marker-12211433\nqa5-marker-12212111\nqa5-marker-agentonly-12212111\nTRJ answer correctness\nRun evaluation"
- ✔ a new run row appears in Runs → "rows before 2, new 89; "
- ✔ the control run finished 3 of 3 → "finished\n3 of 3 case(s)\nScore 66.67\nScorecard"
- ✔ the control run scores below 100 (the judge reads the reply) → "finished\n3 of 3 case(s)\nScore 66.67\nScorecard"
- ✔ 2 cases pass and 1 fails → "Case 107\n100 / 100\nThe agent's answer exactly matches the expected output text. | Case 108\n100 / 100\nThe agent's answer exactly matches the expected output text. | Case 109\n0 / 100\nThe agent's answer does not contain the exact expected output text."
- ✔ "Compared with the previous run" names run 1 → "Compared with the previous run\nAgainst run 88 (one call per case, version 238, 2026-12-21)\nOverall score\n-33.3\nLatency p50\n+35 ms\nCost per case\n+$0.00\nqa5-marker-12212111: -33.3"
- ✔ the comparison shows a negative Overall score change → "Compared with the previous run\nAgainst run 88 (one call per case, version 238, 2026-12-21)\nOverall score\n-33.3\nLatency p50\n+35 ms\nCost per case\n+$0.00\nqa5-marker-12212111: -33.3"

![UJ-AGENT-003-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-7.png)
![UJ-AGENT-003-7-comparison.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-7-comparison.png)
![UJ-AGENT-003-7-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-7-form.png)

