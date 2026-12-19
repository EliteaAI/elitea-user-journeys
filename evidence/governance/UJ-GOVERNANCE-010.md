# UJ-GOVERNANCE-010 — See what the run cost and who spent it: latest run

**KNOWN** · run `12182022` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-GOVERNANCE-010](../../journeys/governance/UJ-GOVERNANCE-010-cost-split.md) · spec: [UJ-GOVERNANCE-010-cost-split.js](../../specs/governance/journeys/UJ-GOVERNANCE-010-cost-split.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-010.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-010-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P10** reproduced · **P11** reproduced · **P29** reproduced

## Step 0 ✔ Seed fixtures (API): toolkit, sub-agent with getUser, lead agent with getPost + the sub-agent, dataset with 2 cases, AI judge

- ℹ delegation grant approved → "5: HTTP 200 approved"
- ℹ cases → "63,64"

![UJ-GOVERNANCE-010-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-0.png)

## Step 1 ✘ Before the run: the run form shows an estimated cost and tokens per run (old: "Estimated $0.0955 · Range $0.0934–$0.0968")

- ℹ run form text → "Dataset qa5-evl10-12182022 Dataset Run limits Run limits How a case runs Agent run How a case runs Score against input AI output AI output format AI output human qa5-evl10-judge-12182022 qa5-evl1-correct-12181518 qa5-evl1-french-12181518 qa5-evl1-marker-12181518 qa5-evl2-correct-12181538 qa5-evl3-c
- ✘ the start form (dataset + dimension chosen) shows an estimate of the run's cost and tokens `[P11]` → "Dataset qa5-evl10-12182022 Dataset Run limits Run limits How a case runs Agent run How a case runs Score against input AI output AI output format AI output human qa5-evl10-judge-12182022 qa5-evl1-correct-12181518 qa5-evl1-french-12181518 qa5-evl1-marker-12181518 qa5-evl2-correct-12181538 qa5-evl3-c

![UJ-GOVERNANCE-010-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-1.png)
![UJ-GOVERNANCE-010-1-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-1-form.png)

## Step 2 ✘ Before the run: the remaining project budget is shown next to the estimate (old: "Remaining project budget: $298.62")

- ℹ saved limits panel text → "Limits are checked between model calls from the usage already recorded for the run, so a run can pass a limit by the call that crosses it. Tokens are prompt plus completion tokens; costs are estimates from the price list. Saved limits Saved limits Name Name How a case runs One model call (instructi
- ✘ the run form or the run limits show the remaining project budget `[P11]` → "form: Dataset qa5-evl10-12182022 Dataset Run limits Run limits How a case runs Agent run How a case runs Score against input AI output AI output format AI output huma · limits: Limits are checked between model calls from the usage already recorded for the run, so a run can pass a limit by the call 

![UJ-GOVERNANCE-010-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-2.png)
![UJ-GOVERNANCE-010-2-limits.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-2-limits.png)

## Step 3 ✔ Run evaluation (Agent run): the run finishes and both cases are scored

- ℹ run row → "finished 2 of 2 case(s) Score 100 Scorecard"
- ✔ the run finished with 2 of 2 case(s) → "finished 2 of 2 case(s) Score 100 Scorecard"

![UJ-GOVERNANCE-010-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-3.png)
![UJ-GOVERNANCE-010-3-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-3-done.png)

## Step 4 ✔ Consumption card: separate Agent and Judge rows, each with tokens and cost (old: Role · Input · Output · Total · Cost)

- ℹ Consumption card → "Consumption Agent 13,526 tokens not priced 10 call(s) Judge 611 tokens not priced 2 call(s) Total 14,137 tokens not priced 12 call(s) Money is an estimate at the catalogue rate."
- ✔ the card has an Agent row and a Judge row, each with a token figure → "Agent 13,526 tokens not priced 10 call(s) | Judge 611 tokens not priced 2 call(s)"

![UJ-GOVERNANCE-010-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-4.png)
![UJ-GOVERNANCE-010-4-consumption.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-4-consumption.png)

## Step 5 ✔ The rows add up: Agent + Judge = Total

- ℹ Agent / Judge / Total tokens → "13526 + 611 = 14137 vs Total 14137"
- ℹ old: no combined row (SMOKE-CNS-01 step 3 "no combined total"); NG adds a Total row → "NG Total row shown: true"
- ✔ Agent tokens + Judge tokens equals the Total row → "13526 + 611 vs 14137"

![UJ-GOVERNANCE-010-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-5.png)

## Step 6 ✘ Per case: each case shows its own Agent and Judge usage, and the cases add up to the card (old: case → Trajectory → "Usage by role")

- ℹ case row → "Who wrote JSONPlaceholder post 3? 3 distinct tool(s), 0 redundant, 0 guardrail event(s) 8 step(s), 3 tool call(s), 0 error(s), 0 retry(ies) model_call global.openai.gpt-5.6-terra (0 ms) tool_call getPost (228 ms) { \"userId\": 1, \"id\": 3, \"title\": \"ea molestias quasi exercitationem repellat qu
- ✘ the case shows an Agent usage row and a Judge usage row (tokens) `[P29]` → "Who wrote JSONPlaceholder post 3? 3 distinct tool(s), 0 redundant, 0 guardrail event(s) 8 step(s), 3 tool call(s), 0 error(s), 0 retry(ies) model_call global.openai.gpt-5.6-terra (0 ms) tool_call getPost (228 ms) { \"userId\": 1, \"id\": 3, \"title\": \"ea molestias quasi exercitationem repellat qu

![UJ-GOVERNANCE-010-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-6.png)
![UJ-GOVERNANCE-010-6-case.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-6-case.png)

## Step 7 ✘ Sub-agent spend is counted under Agent: the case names the sub-agent with its own tokens inside the Agent figure (old: BY AGENT Agent under test 17,419 + CNS3aPostFinder 8,389 + CNS3bDocsScout 3,820 = Agent 29,628)

- ℹ case steps → "model_call global.openai.gpt-5.6-terra (0 ms) tool_call getPost (228 ms) { \"userId\": 1, \"id\": 3, \"title\": \"ea molestias quasi exercitationem repellat qui ipsa sit aut\", \"body\": \"et iusto sed quo iure\\nvoluptatem occaecati omnis eligendi aut ad\\nvoluptatem doloribus vel accusantium quis
- ℹ the lead delegated to the sub-agent in this case (trajectory shows the call) → "yes"
- ✔ the sub-agent is not a role of its own and not under Judge on the Consumption card → "Consumption Agent 13,526 tokens not priced 10 call(s) Judge 611 tokens not priced 2 call(s) Total 14,137 tokens not priced 12 call(s) Money is an estimate at the catalogue rate."
- ✘ a per-agent split names the sub-agent with its tokens, summing to the case's Agent figure `[P29]` → "delegated true; per-agent split false"

![UJ-GOVERNANCE-010-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-7.png)
![UJ-GOVERNANCE-010-7-subagent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-7-subagent.png)

## Step 8 ✘ The cost side: Agent and Judge each show a cost, Judge cost > 0 (old: Agent $0.0587 · Judge $0.0249)

- ✘ both rows carry a dollar cost (not "not priced") `[P10]` → "Agent 13,526 tokens not priced 10 call(s) | Judge 611 tokens not priced 2 call(s)"

![UJ-GOVERNANCE-010-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-8.png)
![UJ-GOVERNANCE-010-8-cost.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-8-cost.png)

## Step 9 ✘ After the run: the remaining project budget went down by about the run's cost (old: $298.62 → $298.52 → $298.43)

- ✘ the run form shows a remaining project budget lower than before the run `[P11]` → "Dataset qa5-evl10-12182022 Dataset Run limits Run limits How a case runs Agent run How a case runs Score against input AI output AI output format AI output human qa5-evl10-judge-12182022 qa5-evl1-correct-12181518 qa5-evl1-french-12181518 qa5-evl1-marker-12181518 qa5-evl2-correct-12181538 qa5-evl3-c

![UJ-GOVERNANCE-010-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-9.png)
![UJ-GOVERNANCE-010-9-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-010-9-after.png)

