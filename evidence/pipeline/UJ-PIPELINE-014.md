# UJ-PIPELINE-014 — See what each run did and look up earlier runs: latest run

**FAIL** · run `12181326` · published 2026-12-18 09:25 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL · run FAIL (5 of 5; 1 check manual)** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-PIPELINE-014](../../journeys/pipeline/UJ-PIPELINE-014-run-details-history.md) · spec: [UJ-PIPELINE-014-run-details-history.js](../../specs/pipeline/journeys/UJ-PIPELINE-014-run-details-history.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-014.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-014-FAIL.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-FAIL.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced · **D3** not reproduced · **D4** reproduced · **D5** reproduced · **D6** reproduced

## Step 0 ✔ Seed the pipelines (API)


![UJ-PIPELINE-014-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-0.png)

## Step 2011 ✘ Run history: view executions (three runs, open the history, click a run)

- ✔ the chat panel is open and empty before the first message → "panel expanded"
- ✔ the run chip counts three runs → ["Run 3 details"]
- ✔ the Run history panel opens → "0.149Z · 3s · TERMINAL\n\nSUCCEEDED\n\nSecond message · 2026-12-18T07:58:13.859Z · 4s · TERMINAL\n\nSUCCEEDED\n\nHello · 2026-12-18T07:56:37.653Z · 2s · TERMINAL\n\nSelect a run to see its trace.\n\nPrevious\nNext"
- ✔ the history lists an entry per run (at least 3) → 3
- ✘ the Run history has filters (status / date) `[D5]` → "P\nProject:\nPrivate\nChats\nToday\n1 needs you\nQA5-pj5-o823a-12181241\nFinished\nSchedule: QA5-pj12-sched-12151512\nFinished, unread\nQA5-pj5-nest-parent-12181241\nFinished\nSchedule: QA5-pj12-sched-12181121\nFi"
- ✔ the selected run shows its input message `[D2]` → "Run history\nQA5-j14-R-run-12181326\n\nSaved version 1360\n\nPrevious\nNext\nRestore Test\nSUCCEEDED\n\nThird message · 2026-12-18T07:59:50.149Z · 3s · TERMINAL\n\nSUCCEEDED\n\nSecond message · 2026-12-18T07:58:13.859Z · 4s · TERMINAL\n\nSUCCEEDED\n\nHello · 2026-12-18T07:56:37.653Z · 2s · TERMINAL

![UJ-PIPELINE-014-2011.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2011.png)
![UJ-PIPELINE-014-2011-history.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2011-history.png)
![UJ-PIPELINE-014-2011-selected.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2011-selected.png)

## Step 2070 ✘ Run history panel: timestamps, details, close

- ✔ entries carry a timestamp → "Run history\nQA5-j14-R-run-12181326\n\nSaved version 1360\n\nPrevious\nNext\nRestore Test\nSUCCEEDED\n\nThird message · 2026-12-18T07:59:50.149Z · 3s · TERMINAL\n\nSUCCEEDED\n\nSecond message · 2026-12-18T07:58:13.859Z · 4s · TERMINAL\n\nSUCCEEDED\n\nHello · 2026-12-18T07:56:37.653Z · 2s · TERMINAL
- ✔ the run details show a status → "Run history\nQA5-j14-R-run-12181326\n\nSaved version 1360\n\nPrevious\nNext\nRestore Test\nSUCCEEDED\n\nThird message · 2026-12-18T07:59:50.149Z · 3s · TERMINAL\n\nSUCCEEDED\n\nSecond message · 2026-12-18T07:58:13.859Z · 4s · TERMINAL\n\nSUCCEEDED\n\nHello · 2026-12-18T07:56:37.653Z · 2s · TERMINAL
- ✘ the run details show the input and the response `[D2]` → "Run history\nQA5-j14-R-run-12181326\n\nSaved version 1360\n\nPrevious\nNext\nRestore Test\nSUCCEEDED\n\nThird message · 2026-12-18T07:59:50.149Z · 3s · TERMINAL\n\nSUCCEEDED\n\nSecond message · 2026-12-18T07:58:13.859Z · 4s · TERMINAL\n\nSUCCEEDED\n\nHello · 2026-12-18T07:56:37.653Z · 2s · TERMINAL
- ✔ the history panel closes → 0

![UJ-PIPELINE-014-2070.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2070.png)

## Step 2450 ✔ Run details: open the panel after a run

- ✔ header reads "Run 1 details" → "Run 1 details | Completed | TIMELINE STEP: | Answer | Answer | 13:32:04 | STATES"
- ✔ a Completed badge is shown → "Run 1 details | Completed | TIMELINE STEP: | Answer | Answer | 13:32:04 | STATES"
- ✔ a delete (trash) button is shown → 1
- ✔ TIMELINE STEP and STATES sections exist → "Run 1 details | Completed | TIMELINE STEP: | Answer | Answer | 13:32:04 | STATES | INPUT | Before | \"\" | Final state | MESSAGES"

![UJ-PIPELINE-014-2450.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2450.png)
![UJ-PIPELINE-014-2450-details.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2450-details.png)

## Step 2451 ✔ Run details: timeline steps (3 nodes, order, time)

- ✔ the timeline lists Prep, Bump and Answer, in execution order (top to bottom = first to last) → ["Prep", "Bump", "Answer"]
- ✔ each step shows a HH:MM:SS time → ["13:34:00", "13:34:00", "13:34:01"]
- ✔ the timeline has one dot per executed node (3) → 3

![UJ-PIPELINE-014-2451.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2451.png)
![UJ-PIPELINE-014-2451-timeline.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2451-timeline.png)

## Step 2452 ✘ Run details: state Before/After per node

- ✔ every state variable has a row (input, messages, topic, counter) → "Run 1 details | Completed | TIMELINE STEP: | Bump | Prep | 13:34:00 | Bump | 13:34:00 | Answer | 13:34:01 | STATES | INPUT | Before | \"second multi\" | After | \"second multi\" | MESSAGES | The conversation messages are not recorded in the run state, so a step shows no value for them. | TOPIC | Be
- ✔ the Prep step shows the topic Before and After → "Run 1 details | Completed | TIMELINE STEP: | Prep | Prep | 13:34:00 | Bump | 13:34:00 | Answer | 13:34:01 | STATES | INPUT | Before | \"\" | After | \"second multi\" | MESSAGES | Before | \"\" | After | TOPIC | Before | \"\" | After | \"QA5 SECOND MULTI\" | COUNTER"
- ✘ the Bump step changes counter from 1 to 2 → "COUNTER"
- ✔ the last column is named "After" `[D1]` → "Run 1 details | Completed | TIMELINE STEP: | Bump | Prep | 13:34:00 | Bump | 13:34:00 | Answer | 13:34:01 | STATES | INPUT | Before | \"second multi\" | After | \"second multi\" | MESSAGES | The conversation messages are not recorded in the run state, so a step shows no value for them. | TOPIC | Be
- ✘ after the Answer step the messages hold the reply `[D1]` → "Run 1 details | Completed | TIMELINE STEP: | Answer | Prep | 13:34:00 | Bump | 13:34:00 | Answer | 13:34:01 | STATES | INPUT | Before | \"second multi\" | Final state | \"second multi\" | MESSAGES | The conversation messages are not recorded in the run state, so a step shows no value for them. | TO

![UJ-PIPELINE-014-2452.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2452.png)
![UJ-PIPELINE-014-2452-answer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2452-answer.png)
![UJ-PIPELINE-014-2452-bump.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2452-bump.png)

## Step 2453 ✘ Run details: several state variable types

- ✔ all variables are listed upper case (input, messages, custom_text, custom_num, custom_list) → "Run 1 details | Completed | TIMELINE STEP: | Fill | Fill | 13:36:25 | STATES | INPUT | Before | \"\" | Final state | MESSAGES | Before | \"\" | Final state | CUSTOM_TEXT | Before | \"\" | Final state | CUSTOM_NUM | Before | \"\" | Final state | CUSTOM_LIST"
- ✘ CUSTOM_TEXT shows a string value `[D1]` → "CUSTOM_TEXT | Before | \"\" | Final state | CUSTOM_NUM | Before | \"\" | Final state | CUSTOM_LIST"
- ✘ CUSTOM_NUM shows 7 `[D1]` → "CUSTOM_NUM | Before | \"\" | Final state | CUSTOM_LIST"
- ✘ CUSTOM_LIST shows a list `[D1]` → "CUSTOM_LIST"
- ✔ a pipeline with a json state variable can be saved and run `[D3]` → "P\nProject:\nPrivate\nChats\nToday\n1 needs you\nSchedule: QA5-pj12-sched-12181121\nFinished, unread\nSchedule: QA5-pj12-sched-12181131\nFinished, unread\nSchedule: QA5-pj12-sched-12151512\nFinished, unread\nSchedule: QA5-pj12-sched-12181121\nFinished, unread\nSchedule: QA5-pj12-sched-12181131\nFin
- ✘ an LLM node with 3 outputs and no Structured output is accepted `[D4]` → "P\nProject:\nPrivate\nChats\nToday\n1 needs you\nSchedule: QA5-pj12-sched-12181121\nFinished, unread\nSchedule: QA5-pj12-sched-12181131\nFinished, unread\nSchedule: QA5-pj12-sched-12151512\nFinished, unread\nSchedule: QA5-pj12-sched-12181121\nFinished, unread\nSchedule: QA5-pj12-sched-12181131\nFin

![UJ-PIPELINE-014-2453.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2453.png)
![UJ-PIPELINE-014-2453-3out.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2453-3out.png)
![UJ-PIPELINE-014-2453-json.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2453-json.png)
![UJ-PIPELINE-014-2453-types.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2453-types.png)

## Step 2454 ✔ Run details: delete a run from the history

- ✔ two runs exist, the chip shows Run 2 → ["Run 2 details"]
- ✔ Run 2 is gone and Run 1 remains → ["Run 1 details"]
- ✔ the Run details dialog is closed → 0

![UJ-PIPELINE-014-2454.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2454.png)
![UJ-PIPELINE-014-2454-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-2454-after.png)

## Step 0856 ✔ Message flow and history: five messages, leave the page, return and send again

- ✔ the embedded chat starts without messages → "Clear Test\n\nHello, Thota!\n\nWhat can I do for you today?\n\nClaude Haiku 5.5"
- ✔ the first user message is visible in the list → "Clear Test\nThota Bhargavi Patel\nHello\n8 minutes ago\nQA5-j14-R-run-12181326\nWorked for <1s\n\nHello! How can I help you today?\n\nFinal state (1 keys)\n8 minutes ago\nThota Bhargavi Patel\nSecond message\n6 mi"
- ✔ five messages were answered (Run 5 chip) → ["Run 5 details"]
- ✔ the pipeline re-runs after returning, no "unexpected error" → ["Run 1 details"]

![UJ-PIPELINE-014-0856.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-0856.png)
![UJ-PIPELINE-014-0856-five.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-0856-five.png)

## Step 0830 ✘ Run chipset: spinner, green check, stop, no stale state (steps 1-7)

- ✔ run 1: a Stop control is available while it runs (spinner state) → {"stop": 1, "spinning": true}
- ✔ run 1: the chip shows "Run 1" while the run is in progress → ["Run 1 details"]
- ✔ run 1 ends: the Stop control is gone and the chip stays "Run 1" → {"stop": 0, "chips": ["Run 1 details"]}
- ℹ chip markup after run 1 (icon check is read from the screenshot j14-0830-run1-done.png) → "<div class=\"MuiBox-root css-1qs9dvy\" aria-label=\"Run is completed\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M11.0733 6.00365C11.1233 6.05366 11.1631 6.11305 11.1901 6.17842C11.2172 6.24378 11.2312 6.31385 11.2312 6.38461C
- ✔ run 2: the chip starts a new run (Run 2), not the check of run 1 → ["Run 2 details"]
- ✔ run 2 stopped: the Stop control is gone → 0
- ✔ run 3: the chip starts a new run and does not keep the stop state of run 2 → ["Run 3 details"]
- ✔ run 3 ends with a completed chip → ["Run 3 details"]
- ✘ step 8: a pipeline with a Code node can be created (dev accepts it) `[D6]` → "{\"error\":\"Node \\\"Boom\\\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"
- ℹ 0830 step 8 cannot run on NG: {"error":"Node \"Boom\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment."} → "BLOCKED by D6"

![UJ-PIPELINE-014-0830.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-0830.png)
![UJ-PIPELINE-014-0830-run1-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-0830-run1-done.png)
![UJ-PIPELINE-014-0830-run1-running.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-0830-run1-running.png)
![UJ-PIPELINE-014-0830-run2-running.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-0830-run2-running.png)
![UJ-PIPELINE-014-0830-run2-stopped.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-0830-run2-stopped.png)
![UJ-PIPELINE-014-0830-run3-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-0830-run3-done.png)
![UJ-PIPELINE-014-0830-run3-running.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-014-0830-run3-running.png)

