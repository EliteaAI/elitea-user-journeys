# UJ-PIPELINE-013 — Run Python inside a pipeline and read and write state: latest run

**KNOWN** · run `12181144` · published 2026-12-18 09:25 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **BLOCKED · run KNOWN** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-PIPELINE-013](../../journeys/pipeline/UJ-PIPELINE-013-code-node-run-debug-state.md) · spec: [UJ-PIPELINE-013-code-node-run-debug-state.js](../../specs/pipeline/journeys/UJ-PIPELINE-013-code-node-run-debug-state.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-013.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-013-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced · **D3** reproduced

## Step 0 ✔ Seed fixtures (API)


![UJ-PIPELINE-013-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-0.png)

## Step 1 ✘ ELITEA-1768 debug:true: run, then the code-debug bucket

- ✘ the pipeline with debug:true runs (not refused) `[D1]` → "Request refused on save: fixture pipeline QA5-J13-debug2-12181144: HTTP 422 {\"error\":\"Node \"node_a\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"
- ✘ the code-debug bucket is listed in Artifacts `[D1]` → "P\nProject:\nPrivate\nChats\nToday\nSchedule: QA5-pj12-sched-12151512\nFinished, unread\nWebhook: QA5-pj12-hookX-12181139\nFinished\nWebhook: QA5-pj12-hookX-12181139\nFinished, unread\nWebhook: QA5-pj12-hookX-12181139\nFinished, unread\nWebhook: QA5-pj12-hookX-12181139\nFinished, unread\nSchedule: 

![UJ-PIPELINE-013-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-1.png)
![UJ-PIPELINE-013-1-artifacts.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-1-artifacts.png)
![UJ-PIPELINE-013-1-debug-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-1-debug-run.png)

## Step 2 ✘ ELITEA-1769 debug:false: output correct, no code-debug artifact

- ✘ the run is not refused `[D1]` → "Request refused on save: fixture pipeline QA5-J13-dbgfalse-12181144: HTTP 422 {\"error\":\"Node \"Transform_Data\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"
- ✘ output is TRANSFORMED-3513 `[D1]` → "Request refused on save: fixture pipeline QA5-J13-dbgfalse-12181144: HTTP 422 {\"error\":\"Node \"Transform_Data\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"

![UJ-PIPELINE-013-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-2.png)
![UJ-PIPELINE-013-2-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-2-run.png)

## Step 3 ✘ ELITEA-1770 two code nodes with debug:true: a second run adds files

- ✘ the second run is not refused `[D1]` → "Request refused on save: fixture pipeline QA5-J13-debug2-12181144: HTTP 422 {\"error\":\"Node \"node_a\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"
- ✘ the chat lists both code steps node_a and node_b `[D1]` → "Request refused on save: fixture pipeline QA5-J13-debug2-12181144: HTTP 422 {\"error\":\"Node \"node_a\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"

![UJ-PIPELINE-013-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-3.png)
![UJ-PIPELINE-013-3-second-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-3-second-run.png)

## Step 4 ✘ ELITEA-5067 / 5071 run details name the code step

- ✘ the run is not refused `[D1]` → "Request refused on save: fixture pipeline QA5-J13-single-12181144: HTTP 422 {\"error\":\"Node \"Transform_Data\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"
- ✘ the chat shows TRANSFORMED-3513 `[D1]` → "Request refused on save: fixture pipeline QA5-J13-single-12181144: HTTP 422 {\"error\":\"Node \"Transform_Data\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"
- ✘ Run details open and say Completed `[D1]` → ""
- ✘ the code step is labelled Transform_Data `[D1]` → ""
- ✔ no step is labelled pyodide_sandbox `[D1]` → ""

![UJ-PIPELINE-013-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-4.png)
![UJ-PIPELINE-013-4-details.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-4-details.png)
![UJ-PIPELINE-013-4-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-4-run.png)

## Step 5 ✘ ELITEA-5068 several code nodes: each step has its own name

- ✘ the run is not refused `[D1]` → "Request refused on save: fixture pipeline QA5-J13-names-12181144: HTTP 422 {\"error\":\"Node \"Transform_Data\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"
- ✘ steps Prepare, Transform_Data, Summarize_Result are listed `[D1]` → ""
- ✘ Summarize_Result output is SUMMARY-3513 `[D1]` → "Request refused on save: fixture pipeline QA5-J13-names-12181144: HTTP 422 {\"error\":\"Node \"Transform_Data\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"

![UJ-PIPELINE-013-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-5.png)
![UJ-PIPELINE-013-5-details.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-5-details.png)
![UJ-PIPELINE-013-5-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-5-run.png)

## Step 6 ✘ ELITEA-5069 / 5072 a failing code node keeps its name and shows boom-3513

- ✘ the run is not refused `[D1]` → "Request refused on save: fixture pipeline QA5-J13-fail-12181144: HTTP 422 {\"error\":\"Node \"Transform_Data\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"
- ✘ the failing code step is labelled Transform_Data `[D1]` → ""
- ✘ the error text boom-3513 is shown in the run details `[D1]` → ""

![UJ-PIPELINE-013-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-6.png)
![UJ-PIPELINE-013-6-details.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-6-details.png)
![UJ-PIPELINE-013-6-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-6-run.png)

## Step 7 ✘ ELITEA-5070 rename the code node to "Clean Up 3513"

- ✘ the pipeline with Code nodes can be saved (rename needs it) `[D1]` → "fixture pipeline QA5-J13-names-12181144: HTTP 422 {\"error\":\"Node \"Transform_Data\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"
- ✘ the name is accepted (no "no spaces" message) `[D3]` → "Code | Runs custom code to process or transform data. | Name * | ​ | Only letters, numbers and _ - . : are allowed — no spaces. | BASIC | CODE | Type | Fixed | Value | Language | Python | Debug | Save executable Code source and selected input state in a debug snapshot. Artifact permissions control 

![UJ-PIPELINE-013-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-7.png)
![UJ-PIPELINE-013-7-rename-legacy.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-7-rename-legacy.png)

## Step 8 ✘ ELITEA-2446 reads elitea_state

- ✘ the run is not refused `[D1]` → "Request refused on save: fixture pipeline QA5-J13-s2446-12181144: HTTP 422 {\"error\":\"Node \"Code1\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"
- ✘ the output is "Processed: John Smith" `[D1]` → "Request refused on save: fixture pipeline QA5-J13-s2446-12181144: HTTP 422 {\"error\":\"Node \"Code1\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"

![UJ-PIPELINE-013-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-8.png)
![UJ-PIPELINE-013-8-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-8-run.png)

## Step 9 ✘ ELITEA-2447 returns a dict that sets several variables

- ✘ the run is not refused `[D1]` → "Request refused on save: fixture pipeline QA5-J13-s2447-12181144: HTTP 422 {\"error\":\"Node \"CODE1\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"
- ✘ the output shows the processed values `[D1]` → "Request refused on save: fixture pipeline QA5-J13-s2447-12181144: HTTP 422 {\"error\":\"Node \"CODE1\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"

![UJ-PIPELINE-013-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-9.png)
![UJ-PIPELINE-013-9-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-9-run.png)

## Step 10 ✘ ELITEA-2448 elitea_client.get_user_data()

- ✘ the run is not refused `[D1]` → "Request refused on save: fixture pipeline QA5-J13-s2448-12181144: HTTP 422 {\"error\":\"Node \"Code1\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"
- ✘ the output holds the user data `[D1]` → "Request refused on save: fixture pipeline QA5-J13-s2448-12181144: HTTP 422 {\"error\":\"Node \"Code1\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"

![UJ-PIPELINE-013-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-10.png)
![UJ-PIPELINE-013-10-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-10-run.png)

## Step 11 ✘ ELITEA-2449 input filtering

- ✘ the run is not refused `[D1]` → "Request refused on save: fixture pipeline QA5-J13-s2449-12181144: HTTP 422 {\"error\":\"Node \"Code1\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"
- ✘ the output says has_var_c: False `[D1]` → "Request refused on save: fixture pipeline QA5-J13-s2449-12181144: HTTP 422 {\"error\":\"Node \"Code1\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"
- ✘ keys are only var_a and var_b `[D1]` → "Request refused on save: fixture pipeline QA5-J13-s2449-12181144: HTTP 422 {\"error\":\"Node \"Code1\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"

![UJ-PIPELINE-013-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-11.png)
![UJ-PIPELINE-013-11-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-11-run.png)

## Step 12 ✘ ELITEA-2009 configure the Code node and keep it after reload

- ✘ the pipeline with a Code node can be saved (configure needs it) `[D1]` → "fixture pipeline QA5-J13-s2446-12181144: HTTP 422 {\"error\":\"Node \"Code1\" is a Code node, but this deployment has no code sandbox. Remove the node, or ask an administrator to add the code sandbox to this deployment.\"}"
- ✔ the panel shows CODE Type and Value, Input, Output and Structured output → "Code | Runs custom code to process or transform data. | Name * | ​ | BASIC | CODE | Type | Fixed | Value | Language | Python | Debug | Save executable Code source and selected input state in a debug snapshot. Artifact permissions control export and download. | ADVANCED | Input | Input | input | Out
- ✔ state name res_out is kept (control) → "STATE | input | messages | tool_outcomes | last_tool_outcome | res_out | result2 | code_output | Result | ​ | Name already exists | Context"
- ✘ state name "result" is kept, as in the TMS case (no reserved-name message) `[D2]` → "STATE | input | messages | tool_outcomes | last_tool_outcome | res_out | result2 | code_output | Result | ​ | This name is reserved by the pipeline runtime. Choose another. | Context"
- ✘ state name "output" is kept (no reserved-name message) `[D2]` → "STATE | input | messages | tool_outcomes | last_tool_outcome | res_out | result2 | code_output | Result | ​ | This name is reserved by the pipeline runtime. Choose another. | Context"

![UJ-PIPELINE-013-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-12.png)
![UJ-PIPELINE-013-12-panel-legacy.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-12-panel-legacy.png)
![UJ-PIPELINE-013-12-state-output.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-12-state-output.png)
![UJ-PIPELINE-013-12-state.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-013-12-state.png)

