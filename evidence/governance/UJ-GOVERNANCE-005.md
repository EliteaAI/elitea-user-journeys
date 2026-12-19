# UJ-GOVERNANCE-005 — See how the agent got its answer: latest run

**KNOWN** · run `12181718` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-GOVERNANCE-005](../../journeys/governance/UJ-GOVERNANCE-005-trajectory-recorded.md) · spec: [UJ-GOVERNANCE-005-trajectory-recorded.js](../../specs/governance/journeys/UJ-GOVERNANCE-005-trajectory-recorded.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-005.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-005-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P18** reproduced · **P19** reproduced · **P20** reproduced

## Step 0 ✔ Seed fixtures (API): toolkit, sub-agent with getUser, lead agent with getPost + the sub-agent, dataset case with a fake token, judge

- ℹ delegation grant approved → "4: HTTP 200 approved"
- ℹ case → "29"

![UJ-GOVERNANCE-005-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-0.png)

## Step 1 ✔ Run limits: save limits that run each case as an "Agent run (tools, steps and trajectory)"

- ✔ the agent-run mode is chosen and explained ("runs the pinned agent version on the worker with its tools") → "Agent run (tools, steps and trajectory) · Each case runs the pinned agent version on the worker with its tools, under the same controls as a chat. A run is unattended: a step that needs a person’s approval fails the case."
- ✔ the limits are saved with no error → "saved"

![UJ-GOVERNANCE-005-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-1.png)
![UJ-GOVERNANCE-005-1-limits.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-1-limits.png)

## Step 2 ✔ Runs: pick the dataset, the agent-run limits and the judge → Run evaluation: the run starts for 1 case

- ✔ the start form shows the agent-run limits chosen → "Dataset\nqa5-evl5-12181718\nDataset\nRun limits\nqa5-evl5-agent-run-12181718\nRun limits\nHow a case runs\n\nHow a case runs\nScore against\ninput AI\noutput AI\noutput format AI\noutput human\nqa5-evl1-correct-12181518\nqa5-evl1-french-12181518\nqa5-evl1-marker-12181518\nqa5-evl2-correct-12181538\
- ✔ a new run row appears for 1 case → "38: finished\n1 of 1 case(s)\nScore 100\nScorecard "

![UJ-GOVERNANCE-005-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-2.png)
![UJ-GOVERNANCE-005-2-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-2-form.png)

## Step 3 ✔ Wait for completion: finished, 1 of 1 case

- ✔ the run finished with 1 of 1 case → "finished\n1 of 1 case(s)\nScore 100\nScorecard"

![UJ-GOVERNANCE-005-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-3.png)
![UJ-GOVERNANCE-005-3-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-3-done.png)

## Step 4 ✔ Scorecard: the answer is scored and the Trajectory card shows the run's steps and tool counters

- ℹ trajectory counters → "{\"p50\":\"8\",\"tool-calls\":\"3\",\"tool-errors\":\"0\",\"retries\":\"0\",\"distinct-tools\":\"3 per case, 3 in all\",\"redundant\":\"0 (0% of tool calls)\",\"guardrail\":\"0\",\"step-limit\":\"0 of 1 case(s)\"}"
- ℹ no "LLM calls" counter on the card (old strip: LLM calls 3 · Tool calls 2 …); model calls only appear as steps → "not shown"
- ✔ the judge scored the answer at or above the target 70 → "Case 29\n100 / 100\nThe agent correctly identifies Leanne Graham (Sincere@april.biz) as the author of JSONPlaceholder post 3."
- ✔ the Trajectory card is shown (not "No case recorded its steps") → {"p50": "8", "tool-calls": "3", "tool-errors": "0", "retries": "0", "distinct-tools": "3 per case, 3 in all", "redundant": "0 (0% of tool calls)", "guardrail": "0", "step-limit": "0 of 1 case(s)"}
- ✔ tool calls counted: getPost, getUser and the sub-agent (>= 3), 0 tool errors, 0 retries → {"p50": "8", "tool-calls": "3", "tool-errors": "0", "retries": "0", "distinct-tools": "3 per case, 3 in all", "redundant": "0 (0% of tool calls)", "guardrail": "0", "step-limit": "0 of 1 case(s)"}

![UJ-GOVERNANCE-005-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-4.png)
![UJ-GOVERNANCE-005-4-trajectory.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-4-trajectory.png)

## Step 5 ✘ Step list: every model and tool call in order, each tool step with its arguments and output

- ℹ steps → "model_call global.openai.gpt-5.6-terra (791 ms) → tool_call getPost (218 ms) → model_call global.openai.gpt-5.6-terra (0 ms) → model_call global.openai.gpt-5.6-terra (0 ms) → tool_call getUser (106 ms) → model_call global.openai.gpt-5.6-terra (0 ms) → delegation QA5-evl5-sub-12181718 (6.6 s) → mode
- ℹ model-call durations → "model_call global.openai.gpt-5.6-terra (791 ms) | model_call global.openai.gpt-5.6-terra (0 ms) | model_call global.openai.gpt-5.6-terra (0 ms) | model_call global.openai.gpt-5.6-terra (0 ms) | model_call global.openai.gpt-5.6-terra (297 ms)"
- ✔ the case row counts its steps and tool calls ("N step(s), M tool call(s), 0 error(s)") → "8 step(s), 3 tool call(s), 0 error(s), 0 retry(ies)"
- ✔ model calls are listed as steps (old: #1 LLM · calls getPost …) → "5 model call step(s)"
- ✔ getPost comes before the sub-agent call, the final output last → {"iPost": 1, "iDel": 6, "iOut": 8}
- ✔ each tool step shows its output (getPost returns post 3 with userId 1) → "tool_call getPost (218 ms) { \"userId\": 1, \"id\": 3, \"title\": \"ea molestias quasi exercitationem repellat qui ipsa sit aut\", \"body\": \"et iusto sed quo iure\\nvoluptatem occaecati omnis eligendi aut ad\\nv"
- ✘ each tool step shows its arguments (old: Input { "id": 3 }) `[P20]` → "tool_call getPost (218 ms)"

![UJ-GOVERNANCE-005-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-5.png)
![UJ-GOVERNANCE-005-5-steps.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-5-steps.png)

## Step 6 ✘ Sub-agent: its model and tool calls are nested under the parent's call to it

- ℹ where getUser sits → "getUser #5, the sub-agent call #7; nested lists 0"
- ✔ the sub-agent's getUser is recorded → "model_call global.openai.gpt-5.6-terra (791 ms) → tool_call getPost (218 ms) → model_call global.openai.gpt-5.6-terra (0 ms) → model_call global.openai.gpt-5.6-terra (0 ms) → tool_call getUser (106 ms) → model_call global.openai.gpt-5.6-terra (0 ms) → delegation QA5-evl5-sub-12181718 (6.6 s) → mode
- ✘ the sub-agent's steps are grouped under it or labelled with it (old: indented, "in TRJ2SingleToolkit") `[P18]` → "nested lists 0; tool_call getUser (106 ms)"

![UJ-GOVERNANCE-005-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-6.png)
![UJ-GOVERNANCE-005-6-subagent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-6-subagent.png)

## Step 7 ✘ Secrets: the fake token from the case input is masked in the stored trajectory

- ℹ case input in the row header (the dataset input as typed; old Content tab shows it too) → "raw token shown in the header"
- ℹ a mask placeholder is shown in the steps → "no"
- ✔ the token reached the trajectory (the sub-agent echoes it), so masking is tested → "delegation QA5-evl5-sub-12181718 (6.6 s) {\"response\":\"Leanne Graham, Sincere@april.biz\\n<FAKE_TOKEN>\"}"
- ✘ no step of the stored trajectory shows the raw token `[P19]` → "1 raw occurrence(s); delegation QA5-evl5-sub-12181718 (6.6 s) {\"response\":\"Leanne Graham, Sincere@april.biz\\n<FAKE_TOKEN>\"}"

![UJ-GOVERNANCE-005-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-7.png)
![UJ-GOVERNANCE-005-7-masking.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-005-7-masking.png)

