# UJ-GOVERNANCE-007 — Know if the new version is slower or costlier, without noise: latest run

**KNOWN** · run `12181816` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-GOVERNANCE-007](../../journeys/governance/UJ-GOVERNANCE-007-performance-compare.md) · spec: [UJ-GOVERNANCE-007-performance-compare.js](../../specs/governance/journeys/UJ-GOVERNANCE-007-performance-compare.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-007.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-007-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P21** reproduced · **P22** reproduced · **P23** reproduced · **P24** reproduced · **P25** reproduced

## Step 0 ✔ Seed fixtures (API): toolkits getPost/getUser and waitSeconds, agent with versions base and slow, dataset of 3 cases, judge

- ℹ cases → "35,36,37"

![UJ-GOVERNANCE-007-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-0.png)

## Step 1 ✔ Run limits: save limits that run each case as an "Agent run (tools, steps and trajectory)"

- ✔ the agent-run limits are saved with no error → "Agent run (tools, steps and trajectory) · saved"

![UJ-GOVERNANCE-007-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-1.png)
![UJ-GOVERNANCE-007-1-limits.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-1-limits.png)

## Step 2 ✔ Version base → Runs: run the dataset with the agent-run limits and the judge: finished, 3 of 3 cases

- ✔ the editor runs the base version → "base"
- ✔ the base run finished with 3 of 3 cases → "finished\n3 of 3 case(s)\nScore 100\nScorecard"

![UJ-GOVERNANCE-007-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-2.png)
![UJ-GOVERNANCE-007-2-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-2-done.png)
![UJ-GOVERNANCE-007-2-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-2-form.png)

## Step 3 ✔ Base run scorecard: Efficiency shows latency p50/p95; the first run on the dataset has no comparison

- ℹ base run efficiency → "{\"p50\":\"13.8 s\",\"p95\":\"17.7 s\",\"tokens\":\"6,205\",\"cost\":\"not priced\",\"tool-calls\":\"3\"}"
- ✔ Efficiency shows a recorded Latency p50 and p95 for the base run → "13.8 s / 17.7 s"
- ✔ no comparison for the first run on this dataset (old: no Performance panel) → "Compared with the previous run No earlier scored run of this suite in the same mode."

![UJ-GOVERNANCE-007-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-3.png)
![UJ-GOVERNANCE-007-3-comparison.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-3-comparison.png)
![UJ-GOVERNANCE-007-3-efficiency.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-3-efficiency.png)

## Step 4 ✔ Version slow → run the same dataset with the same limits and judge: finished, 3 of 3 cases

- ✔ the editor runs the slow version → "slow – 18.12.2026"
- ✔ the slow run finished with 3 of 3 cases → "finished\n3 of 3 case(s)\nScore 100\nScorecard"

![UJ-GOVERNANCE-007-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-4.png)
![UJ-GOVERNANCE-007-4-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-4-done.png)
![UJ-GOVERNANCE-007-4-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-4-form.png)

## Step 5 ✘ Slow run scorecard: the comparison names the base run as its reference, compared on 3 of 3 cases

- ℹ comparison card → "Compared with the previous run Against run 43 (agent run, version 70, 2026-12-18) Overall score 0.0 Latency p50 +8.3 s Cost per case n/a qa5-evl7-judge-12181816: 0.0"
- ✔ the comparison is against the base run (old: "Performance vs Run #124 (previous run on this dataset)") → "Compared with the previous run Against run 43 (agent run, version 70, 2026-12-18) Overall score 0.0 Latency p50 +8.3 s Cost per case n/a qa5-evl7-judge-12181816: 0.0"
- ✘ the card says how many cases were matched with the reference ("Compared on 3 of 3 cases") `[P25]` → "Compared with the previous run Against run 43 (agent run, version 70, 2026-12-18) Overall score 0.0 Latency p50 +8.3 s Cost per case n/a qa5-evl7-judge-12181816: 0.0"

![UJ-GOVERNANCE-007-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-5.png)
![UJ-GOVERNANCE-007-5-comparison.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-5-comparison.png)

## Step 6 ✘ Latency p50 and p95: both read Worse (the slow tool adds 10 s per case)

- ℹ efficiency p50 / p95: base → slow → "13.8 s → 22.1 s / 17.7 s → 41.8 s"
- ✔ the Latency p50 change is an increase of more than 2 s → "+8.3 s"
- ✘ Latency p50 carries a verdict "Worse" (old: "+210% · Worse") `[P21]` → "Compared with the previous run Against run 43 (agent run, version 70, 2026-12-18) Overall score 0.0 Latency p50 +8.3 s Cost per case n/a qa5-evl7-judge-12181816: 0.0"
- ✘ the comparison has a Latency p95 row (old: 5.9 s → 16.7 s, "+183% · Worse") `[P22]` → "Compared with the previous run Against run 43 (agent run, version 70, 2026-12-18) Overall score 0.0 Latency p50 +8.3 s Cost per case n/a qa5-evl7-judge-12181816: 0.0"

![UJ-GOVERNANCE-007-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-6.png)
![UJ-GOVERNANCE-007-6-latency.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-6-latency.png)

## Step 7 ✘ Final answer p50: Within noise, because only the tool is slow

- ✘ the comparison has a Final answer p50 row that reads Within noise (old: 1.2 s → 1.3 s, "+10% · Within noise") `[P23]` → "Compared with the previous run Against run 43 (agent run, version 70, 2026-12-18) Overall score 0.0 Latency p50 +8.3 s Cost per case n/a qa5-evl7-judge-12181816: 0.0"
- ℹ a final-answer time anywhere in the run insights → "not shown"

![UJ-GOVERNANCE-007-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-7.png)
![UJ-GOVERNANCE-007-7-final-answer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-7-final-answer.png)

## Step 8 ✘ Tokens, cost and tool calls: Better/Worse with no noise band; the noise note covers latency only

- ℹ efficiency per case: base → slow → "tokens 6,205 → 5,184 · cost not priced → not priced · tool calls 3 → 3"
- ℹ Cost per case change (comparison card) → "n/a"
- ✘ the comparison has an Agent tokens row that reads Worse (old: 97,506 → 145,946, "+50% · Worse") `[P22]` → "Compared with the previous run Against run 43 (agent run, version 70, 2026-12-18) Overall score 0.0 Latency p50 +8.3 s Cost per case n/a qa5-evl7-judge-12181816: 0.0"
- ✘ the comparison has a Tool calls row that reads Worse (old: 18 → 24, "+33% · Worse") `[P22]` → "Compared with the previous run Against run 43 (agent run, version 70, 2026-12-18) Overall score 0.0 Latency p50 +8.3 s Cost per case n/a qa5-evl7-judge-12181816: 0.0"
- ✘ the footer states the noise rule "Latency changes within ±15% or 2 s count as noise." `[P21]` → "Compared with the previous run Against run 43 (agent run, version 70, 2026-12-18) Overall score 0.0 Latency p50 +8.3 s Cost per case n/a qa5-evl7-judge-12181816: 0.0"

![UJ-GOVERNANCE-007-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-8.png)
![UJ-GOVERNANCE-007-8-comparison.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-8-comparison.png)
![UJ-GOVERNANCE-007-8-efficiency.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-8-efficiency.png)

## Step 9 ✘ The "Slower than reference" badge is on

- ✘ the run shows a "Slower than reference" badge (old: next to the panel title) `[P24]` → "Scorecard 3 of 3 case(s)Overall 100 / 100Scored by running the agent. Consumption Agent 14,672 tokens not priced 12 call(s) Judge 880 tokens not priced 3 call(s) Total 15,552 tokens not priced 15 call"

![UJ-GOVERNANCE-007-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-9.png)
![UJ-GOVERNANCE-007-9-badge.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-9-badge.png)

## Step 10 ✔ The quality score is reported separately from speed

- ✔ the slow run has its own score headline (judge) → "Overall 100 / 100"
- ✔ the comparison keeps the score change apart from the latency change → "score 0.0 · latency +8.3 s"

![UJ-GOVERNANCE-007-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-10.png)
![UJ-GOVERNANCE-007-10-score.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-10-score.png)

## Step 11 ✔ Slow case trajectory: waitSeconds takes about 10 s, after the lookups

- ℹ step list → "model_call global.openai.gpt-5.6-terra (0 ms) → tool_call getPost (227 ms) → model_call global.openai.gpt-5.6-terra (0 ms) → tool_call getUser (304 ms) → model_call global.openai.gpt-5.6-terra (0 ms) → tool_call waitSeconds (10.5 s) → model_call global.openai.gpt-5.6-terra (254 ms) → output output 
- ✔ a waitSeconds tool step of about 10 s (≥ 9 s) → "tool_call waitSeconds (10.5 s)"
- ✔ waitSeconds comes after the getUser lookup → "getUser #4, waitSeconds #6"
- ℹ steps after waitSeconds (old: a short final LLM step) → "model_call global.openai.gpt-5.6-terra (254 ms) → output output (0 ms)"

![UJ-GOVERNANCE-007-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-11.png)
![UJ-GOVERNANCE-007-11-trajectory.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-007-11-trajectory.png)

