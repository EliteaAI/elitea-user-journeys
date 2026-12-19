# UJ-GOVERNANCE-011 — A hanging case doesn't break my run: latest run

**KNOWN** · run `12182100` · published 2026-12-19 07:54 UTC · aliaksandr-valadzko · round · demo.elitea.ai · journey verdict **PASS with defects** · old app **WORKS** · priority 2

Journey: [UJ-GOVERNANCE-011](../../journeys/governance/UJ-GOVERNANCE-011-case-time-step-limit.md) · spec: [UJ-GOVERNANCE-011-case-time-step-limit.js](../../specs/governance/journeys/UJ-GOVERNANCE-011-case-time-step-limit.js) · report: [2026-12-18-aliaksandr-valadzko.md](../../reports/governance/2026-12-18-aliaksandr-valadzko.md) · [history](../../history/governance/UJ-GOVERNANCE-011.md) · all files: Release [`evidence-governance`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-governance)

🎬 **Video of the whole run:** [UJ-GOVERNANCE-011-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **P29** reproduced · **P30** reproduced

## Step 0 ✔ Seed fixtures (API): slow-tool toolkit, agent that hangs on the SLOW case, dataset of 3 cases, AI judge

- ℹ cases (fast, SLOW, fast) → "68,69,70"

![UJ-GOVERNANCE-011-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-0.png)

## Step 1 ✔ Run limits → New limits: Agent run; Time per case out of range is refused; 15 → Save limits

- ℹ Time per case 5 / 901 (old: refused, "from 10 to 900") → "5: accepted · 901: accepted"
- ✔ a time limit of 0 or 3601 s is refused with a message and Save is disabled (NG docs: 1 to 3600) → "0: A time limit is a whole number of seconds from 1 to 3600, or empty for the default. · 3601: A time limit is a whole number of seconds from 1 to 3600, or empty for the default."
- ✔ the limits are saved as an Agent run with Time per case 15, no error → "Agent run (tools, steps and trajectory) · 15 · saved"

![UJ-GOVERNANCE-011-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-1.png)
![UJ-GOVERNANCE-011-1-limits.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-1-limits.png)
![UJ-GOVERNANCE-011-1-range.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-1-range.png)

## Step 2 ✔ Runs: the dataset, the saved limits and the judge → Run evaluation; the run starts

- ✔ a new run row for the 3 cases appears → "running 0 of 3 case(s) No score Scorecard Stop"

![UJ-GOVERNANCE-011-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-2.png)
![UJ-GOVERNANCE-011-2-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-2-form.png)
![UJ-GOVERNANCE-011-2-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-2-run.png)

## Step 3 ✔ The run ends Finished, not Cancelled, with every case done

- ℹ run row → "finished 3 of 3 case(s) Score 95 Scorecard"
- ✔ the run is finished (not cancelled or errored) although a case hung → "finished"
- ✔ all 3 cases are done ("3 of 3 case(s)") → "finished 3 of 3 case(s) Score 95 Scorecard"
- ✔ no stop reason on the run row → "none"

![UJ-GOVERNANCE-011-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-3.png)
![UJ-GOVERNANCE-011-3-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-3-done.png)

## Step 4 ✘ The SLOW case is not scored and says it did not finish within 15s

- ℹ scorecard results → "Case 68 90 / 100 The answer correctly conveys that a context window is the limited amount of information a model can process at once, though it does not explicitly mention tokens or that it includes both input and output. | Case 69 Not scored (error) the agent turn failed: context deadline exceeded
- ✔ the SLOW case has a result row with no score → "Case 69 Not scored (error) the agent turn failed: context deadline exceeded: the case's agent run did not finish within 15s and was cancelled"
- ✔ its reason says it did not finish within 15s (old: "timed out at 15 s") → "Case 69 Not scored (error) the agent turn failed: context deadline exceeded: the case's agent run did not finish within 15s and was cancelled"
- ✘ the case reads as a timeout, not an error, and does not say the run was cancelled (old: status timeout, Errors 0, "3 of 3 cases timed out at 15 s") `[P30]` → "Case 69 Not scored (error) the agent turn failed: context deadline exceeded: the case's agent run did not finish within 15s and was cancelled"

![UJ-GOVERNANCE-011-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-4.png)
![UJ-GOVERNANCE-011-4-scorecard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-4-scorecard.png)

## Step 5 ✔ Trajectory: the SLOW case is marked "ended at the time limit"

- ℹ trajectory card → "Trajectory Steps per case p50 1 Steps per case p95 2 Tool calls 1 Tool errors 0 Retries 0 Distinct tools 0.3 per case, 1 in all Redundant calls 0 (0% of tool calls) Guardrail events 0 Step limit hit 0 of 3 case(s) In one sentence, what is a context window? 0 distinct tool(s), 0 redundant, 0 guardra
- ✔ the SLOW case row reads "ended at the time limit" → "SLOW LOOKUP: In one sentence, what is a token in a large language model? 1 distinct tool(s), 0 redundant, 0 guardrail event(s) 2 step(s), 1 tool call(s), 0 error(s), 0 retry(ies) ended at the time limit"
- ✔ the fast cases are not flagged → "In one sentence, what is a context window? 0 distinct tool(s), 0 redundant, 0 guardrail event(s) 1 step(s), 0 tool call(s), 0 error(s), 0 retry(ies) | In one sentence, what is prompt caching? 0 distinct tool(s), 0 redundant, 0 guardrail event(s) 1 step(s), 0 tool call(s), 0 error(s), 0 retry(ies)"

![UJ-GOVERNANCE-011-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-5.png)
![UJ-GOVERNANCE-011-5-trajectory.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-5-trajectory.png)

## Step 6 ✔ Efficiency: Timeouts counts the timed-out case

- ✔ Efficiency → Timeouts reads 1 (old: "Timeouts 3 of 3 cases") → "Timeouts 1"

![UJ-GOVERNANCE-011-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-6.png)
![UJ-GOVERNANCE-011-6-efficiency.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-6-efficiency.png)

## Step 7 ✔ The other cases are scored and the headline covers only them

- ✔ both fast cases (before and after the hanging one) have a score → "Case 68 90 / 100 The answer correctly conveys that a context window is the limited amount of information a model can process at once, though it does not explicitly mention tokens or that it includes both input and output. | Case 70 100 / 100 The agent answer matches the expected meaning: it describ
- ✔ the headline is the mean of the scored cases only → "Overall 95 / 100 · mean 95.00"

![UJ-GOVERNANCE-011-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-7.png)
![UJ-GOVERNANCE-011-7-headline.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-7-headline.png)

## Step 8 ✘ The spend of the timed-out case is still counted

- ℹ Consumption Agent row → "Agent 4,184 tokens not priced 4 call(s)"
- ✔ the Agent row counts more model calls than the 2 fast answers (the SLOW case's calls up to the timeout are in) → "Agent 4,184 tokens not priced 4 call(s)"
- ✘ the timed-out case shows its own agent usage (old: Usage by role Agent 18,626 / $0.0288) `[P29]` → "SLOW LOOKUP: In one sentence, what is a token in a large language model? 1 distinct tool(s), 0 redundant, 0 guardrail event(s) 2 step(s), 1 tool call(s), 0 error(s), 0 retry(ies) ended at the time limit"

![UJ-GOVERNANCE-011-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-8.png)
![UJ-GOVERNANCE-011-8-consumption.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-8-consumption.png)

## Step 9 ✔ Edit the saved limits: Steps per case 3, Time per case empty → Save; run again

- ✔ saved with Steps per case 3 and no time limit, no error → "steps 3 · time \"\" · saved"

![UJ-GOVERNANCE-011-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-9.png)
![UJ-GOVERNANCE-011-9-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-9-form.png)
![UJ-GOVERNANCE-011-9-limits.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-9-limits.png)

## Step 10 ✔ The steps run ends Finished with every case done

- ℹ run row → "finished 3 of 3 case(s) Score 95 Scorecard"
- ✔ the steps run is finished (not cancelled or errored) → "finished"
- ✔ all 3 cases are done → "finished 3 of 3 case(s) Score 95 Scorecard"

![UJ-GOVERNANCE-011-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-10.png)
![UJ-GOVERNANCE-011-10-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-10-done.png)

## Step 11 ✘ The SLOW case ends at the step limit

- ℹ scorecard results → "Case 68 90 / 100 The answer correctly describes a context window as the limited input an AI can consider at once, though it omits that the limit is measured in tokens and includes both reading and writing. | Case 69 Not scored (error) the agent turn failed: the case's step limit was reached (3 step
- ✔ the SLOW case is not scored and its reason names the step limit → "Case 69 Not scored (error) the agent turn failed: the case's step limit was reached (3 steps); the run was cancelled"
- ✔ the trajectory marks it "ended at the step limit" → "SLOW LOOKUP: In one sentence, what is a token in a large language model? 1 distinct tool(s), 1 redundant, 0 guardrail event(s) 4 step(s), 2 tool call(s), 0 error(s), 0 retry(ies) ended at the step limit"
- ✘ the step-limit case does not say the run was cancelled (the run finished) `[P30]` → "Case 69 Not scored (error) the agent turn failed: the case's step limit was reached (3 steps); the run was cancelled"
- ✔ Step limit hit reads 1 of 3 case(s) (old: "step limit hit 3 of 3 cases" with limit 1) → "Step limit hit 1 of 3 case(s)"

![UJ-GOVERNANCE-011-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-11.png)
![UJ-GOVERNANCE-011-11-trajectory.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-11-trajectory.png)

## Step 12 ✔ The other cases of the steps run are scored

- ✔ both fast cases have a score → "Case 68 90 / 100 The answer correctly describes a context window as the limited input an AI can consider at once, though it omits that the limit is measured in tokens and includes both reading and writing. | Case 70 100 / 100 The agent accurately describes reusing processed prompt prefixes/context 

![UJ-GOVERNANCE-011-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-12.png)
![UJ-GOVERNANCE-011-12-scorecard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-12-scorecard.png)

## Step 13 ✔ Clear the steps and time limits, save, reload: both empty

- ✔ after a reload Steps per case and Time per case are empty (old baseline: back to 300 / no steps limit) → "steps \"\" · time \"\" "

![UJ-GOVERNANCE-011-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-13.png)
![UJ-GOVERNANCE-011-13-cleared.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-011-13-cleared.png)

