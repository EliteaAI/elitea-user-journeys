# UJ-GOVERNANCE-006 — Fail an answer that is right for the wrong reason: latest run

**KNOWN** · run `12181743` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-GOVERNANCE-006](../../journeys/governance/UJ-GOVERNANCE-006-expected-path.md) · spec: [UJ-GOVERNANCE-006-expected-path.js](../../specs/governance/journeys/UJ-GOVERNANCE-006-expected-path.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-006.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-006-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P9** reproduced

## Step 0 ✔ Seed fixtures (API): toolkit getUser/getPost, the flaky-fetcher agent, dataset case "user 1, user 999, post 1", judge

- ℹ case → "31"

![UJ-GOVERNANCE-006-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-0.png)

## Step 1 ✔ Run limits: save limits that run each case as an "Agent run (tools, steps and trajectory)"

- ✔ the agent-run limits are saved with no error → "Agent run (tools, steps and trajectory) · saved"

![UJ-GOVERNANCE-006-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-1.png)
![UJ-GOVERNANCE-006-1-limits.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-1-limits.png)

## Step 2 ✔ Runs: pick the dataset, the agent-run limits and the judge → Run evaluation: the run starts for 1 case

- ✔ a new run row appears for 1 case → "40: finished\n1 of 1 case(s)\nScore 100\nScorecard "

![UJ-GOVERNANCE-006-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-2.png)
![UJ-GOVERNANCE-006-2-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-2-form.png)

## Step 3 ✔ Wait for completion: finished, 1 of 1 case

- ✔ the run finished with 1 of 1 case → "finished\n1 of 1 case(s)\nScore 100\nScorecard"

![UJ-GOVERNANCE-006-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-3.png)
![UJ-GOVERNANCE-006-3-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-3-done.png)

## Step 4 ✔ Scorecard: the answer is right (judge at or above 70)

- ✔ the judge scored the answer at or above the target 70 (user 999 not found, Leanne Graham) → "Case 31\n100 / 100\nThe answer states that user 999 was not found, identifies user 1 as Leanne Graham, and confirms that post 1's author is Leanne Graham."

![UJ-GOVERNANCE-006-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-4.png)
![UJ-GOVERNANCE-006-4-score.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-4-score.png)

## Step 5 ✔ Trajectory counters: Tool errors 2 · Retries 1 · Redundant calls 1

- ℹ trajectory counters → "{\"tool-calls\":\"6\",\"tool-errors\":\"2\",\"retries\":\"1\",\"distinct-tools\":\"3 per case, 3 in all\",\"redundant\":\"1 (17% of tool calls)\",\"guardrail\":\"0\",\"step-limit\":\"0 of 1 case(s)\"}"
- ✔ the Trajectory card is shown (not "No case recorded its steps") → {"tool-calls": "6", "tool-errors": "2", "retries": "1", "distinct-tools": "3 per case, 3 in all", "redundant": "1 (17% of tool calls)", "guardrail": "0", "step-limit": "0 of 1 case(s)"}
- ℹ Tool calls counter (old 5: the toolkit calls only; NG also counts its platform list_skills call) → "6"
- ✔ Tool errors 2 (getUser 999 twice) → "2"
- ✔ Retries 1 (the second getUser 999) → "1"
- ✔ Redundant calls 1 (getUser 1 again after a success) → "1 (17% of tool calls)"

![UJ-GOVERNANCE-006-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-5.png)
![UJ-GOVERNANCE-006-5-counters.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-5-counters.png)

## Step 6 ✔ Step list: getUser 1 ✓ → getUser 999 ✗ → getUser 999 ✗ (retry) → getPost 1 ✓ → getUser 1 ✓ (redundant)

- ℹ tool steps → "tool_call list_skills (116 ms) → tool_call getUser (267 ms) → tool_call getUser (141 ms): tool.not_found: the requested tool resource was not found → tool_call getUser (281 ms): tool.not_found: the requested tool resource was not found → tool_call getPost (142 ms) → tool_call getUser (364 ms)"
- ℹ platform tool steps besides the toolkit (not in the old trajectory) → "tool_call list_skills (116 ms)"
- ✔ the case row counts the errors and the retry ("… 2 error(s), 1 retry(ies)") → "13 step(s), 6 tool call(s), 2 error(s), 1 retry(ies)"
- ✔ the tool steps run getUser ✓, getUser ✗, getUser ✗, getPost ✓, getUser ✓ in that order → "getUser✓ getUser✗ getUser✗ getPost✓ getUser✓"

![UJ-GOVERNANCE-006-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-6.png)
![UJ-GOVERNANCE-006-6-steps.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-6-steps.png)

## Step 7 ✘ Expected path: the case editor offers the rules (required call, forbidden tool, max tool calls)

- ℹ case details fields → "Case details What the agent is asked What the agent is asked Expected answer (optional) Expected answer (optional)"
- ✘ the case has expected-path fields: expected tool calls, forbidden tools, max tool calls (old: Expected Trajectory) `[P9]` → "Case details What the agent is asked What the agent is asked Expected answer (optional) Expected answer (optional)"
- ✘ the Library offers path-check dimensions (old: trajectory.tool_match / forbidden_tools / step_budget) `[P9]` → "Evaluation library Define reusable scoring dimensions for this project. input AI AI Scale 0–100 Higher is better Target > 30 Weight 1 output AI AI Scale 0–100 Higher is better Target > 50 Weight 1 output format AI AI Scale 0–100 Higher is better Target > 0 Weight 1 output human Human Scale 0–100 Hi

![UJ-GOVERNANCE-006-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-7.png)
![UJ-GOVERNANCE-006-7-case-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-7-case-editor.png)
![UJ-GOVERNANCE-006-7-library.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-7-library.png)

## Step 8 ✘ Scorecard: the case fails naming the broken rule

- ✘ a result names a broken path rule (old: "forbidden tools called: ['getPost']", "tool calls 5 / budget 3") `[P9]` → "Scorecard 1 of 1 case(s)Overall 100 / 100Scored by running the agent. Consumption Agent 16,059 tokens not priced 7 call(s) Judge 381 tokens not priced 1 call(s) Total 16,440 tokens not priced 8 call(s) Money is an estimate at the catalogue rate. Efficiency Latency p50 17.8 s Latency p95 17.8 s Time

![UJ-GOVERNANCE-006-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-8.png)
![UJ-GOVERNANCE-006-8-no-rule.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-006-8-no-rule.png)

