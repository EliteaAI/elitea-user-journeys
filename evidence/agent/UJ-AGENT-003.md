# UJ-AGENT-003 — Prove quality: evaluate the agent and read the run's analytics: latest run

**KNOWN** · run `12092219` · published 2026-12-09 20:40 UTC · AksanaBakovets · round · demo.elitea.ai 18 · journey verdict **PASS with defects** · old app **NOT OBSERVED** · priority 1

Journey: [UJ-AGENT-003](../../journeys/agent/UJ-AGENT-003-evaluate-analytics.md) · spec: [UJ-AGENT-003-evaluate-analytics.js](../../specs/agent/journeys/UJ-AGENT-003-evaluate-analytics.js) · report: [2026-12-09-AksanaBakovets.md](../../reports/agent/2026-12-09-AksanaBakovets.md) · [history](../../history/agent/UJ-AGENT-003.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-003-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D5** reproduced

## Step 0 ✔ Seed fixtures (API): agent, dataset with 3 cases, pass/fail dimension

- ℹ cases → ["20", "21", "22"]

![UJ-AGENT-003-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-0.png)

## Step 1 ✔ Open the agent → Evaluation tab → Datasets: the dataset is listed

- ✔ the dataset is listed with 3 cases → "qa5-eval-ds-12092219\n3 case(s)"

![UJ-AGENT-003-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-1.png)
![UJ-AGENT-003-1-datasets.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-1-datasets.png)

## Step 2 ✘ Runs → pick the dataset and the dimension → Run evaluation: the run appears

- ✔ the agent-only dimension is offered under "Score against" → "run-dimension-14"
- ✘ a run scored against an agent-only dimension starts `[D5]` → "dimension 14 is not in this project's library"
- ✔ "Run evaluation" is enabled with a dataset and a dimension chosen → "runs\n\nHow a case runs\nScore against\nqa5-marker-12091528\nqa5-marker-12091535\nqa5-marker-12091828\nqa5-marker-12091914\nqa5-marker-12091927\nqa5-marker-12092219\nqa5-marker-agentonly-12092219\nRun evaluation"
- ✔ a new run row appears in Runs → "rows before 0, new 9; "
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

- ✔ the scorecard headline reads "Overall 100 / 100" → "Scorecard\n3 of 3 case(s)Overall 100 / 100Scored by running the agent’s instructions as a single model turn. Tools and toolkits were not used.\nConsumption\nAgent\n170 tokens\nnot priced\n3 call(s)\nJudge\n657 tokens\nnot priced\n3 call(s)\nTotal\n827 tokens\nnot priced\n6 call(s)\nMoney is an esti
- ✔ 3 per-case results, each 100 / 100 → "Case 20\n100 / 100\nThe agent's answer exactly matches the expected output text. | Case 21\n100 / 100\nThe agent's answer exactly matches the expected output text. | Case 22\n100 / 100\nThe agent's answer exactly matches the expected output text."

![UJ-AGENT-003-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-4.png)
![UJ-AGENT-003-4-scorecard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-4-scorecard.png)

## Step 5 ✔ Look at the insight cards: Consumption (agent vs judge) and Efficiency (latency p50/p95)

- ℹ no Analytics page with Costs/Tokens/Tools/Health tabs (parity difference, user decision) → "insight cards instead"
- ✔ the Consumption card is shown → "Consumption\nAgent\n170 tokens\nnot priced\n3 call(s)\nJudge\n657 tokens\nnot priced\n3 call(s)\nTotal\n827 tokens\nnot priced\n6 call(s)\nMoney is an estimate at the catalogue rate."
- ✔ Consumption shows Agent and Judge rows (not a gap message) → "Consumption\nAgent\n170 tokens\nnot priced\n3 call(s)\nJudge\n657 tokens\nnot priced\n3 call(s)\nTotal\n827 tokens\nnot priced\n6 call(s)\nMoney is an estimate at the catalogue rate."
- ✔ the Efficiency card is shown with Latency p50 and p95 → "Efficiency\nLatency p50\n1.4 s\nLatency p95\n1.7 s\nTimeouts\n0\nTokens per case\n276\nCost per case\nnot priced"

![UJ-AGENT-003-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-5.png)
![UJ-AGENT-003-5-insights.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-5-insights.png)

## Step 6 ✔ The numbers are run-scoped: tokens > 0 and plausible for 3 short cases

- ℹ consumption total row → "Total\n827 tokens\nnot priced\n6 call(s)"
- ℹ consumption agent row → "Agent\n170 tokens\nnot priced\n3 call(s)"
- ✔ the total row has a token count above 0 → "Total\n827 tokens\nnot priced\n6 call(s)"
- ✔ the token count fits a 3-case run (< 100,000), not a project-wide sum → "Total\n827 tokens\nnot priced\n6 call(s)"

![UJ-AGENT-003-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-6.png)
![UJ-AGENT-003-6-consumption.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-6-consumption.png)

## Step 7 ✔ Control run: case 3 now expects EVL-NOPE-9 → run again → lower score, compared with run 1

- ℹ case 3 expectation changed (fixture data) → "HTTP 200"
- ✔ "Run evaluation" is enabled with a dataset and a dimension chosen → "runs\n\nHow a case runs\nScore against\nqa5-marker-12091528\nqa5-marker-12091535\nqa5-marker-12091828\nqa5-marker-12091914\nqa5-marker-12091927\nqa5-marker-12092219\nqa5-marker-agentonly-12092219\nRun evaluation"
- ✔ a new run row appears in Runs → "rows before 1, new 10; "
- ✔ the control run finished 3 of 3 → "finished\n3 of 3 case(s)\nScore 66.67\nScorecard"
- ✔ the control run scores below 100 (the judge reads the reply) → "finished\n3 of 3 case(s)\nScore 66.67\nScorecard"
- ✔ 2 cases pass and 1 fails → "Case 20\n100 / 100\nThe agent's answer exactly matches the expected output text. | Case 21\n100 / 100\nThe agent's answer exactly matches the expected output text. | Case 22\n0 / 100\nThe agent's answer does not exactly match the expected output text."
- ✔ "Compared with the previous run" names run 1 → "Compared with the previous run\nAgainst run 9 (one call per case, version 200, 2026-12-09)\nOverall score\n-33.3\nLatency p50\n-243 ms\nCost per case\nn/a\nqa5-marker-12092219: -33.3"
- ✔ the comparison shows a negative Overall score change → "Compared with the previous run\nAgainst run 9 (one call per case, version 200, 2026-12-09)\nOverall score\n-33.3\nLatency p50\n-243 ms\nCost per case\nn/a\nqa5-marker-12092219: -33.3"

![UJ-AGENT-003-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-7.png)
![UJ-AGENT-003-7-comparison.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-7-comparison.png)
![UJ-AGENT-003-7-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-003-7-form.png)

