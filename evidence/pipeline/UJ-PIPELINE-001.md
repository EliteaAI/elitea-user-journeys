# UJ-PIPELINE-001 — Build, save and run a pipeline with an LLM node: latest run

**FAIL** · run `12180050` · published 2026-12-18 09:25 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL · run FAIL (steps 0-15 pass, step 16 spec fail, 17-18 not run)** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-PIPELINE-001](../../journeys/pipeline/UJ-PIPELINE-001-llm-node.md) · spec: [UJ-PIPELINE-001-llm-node.js](../../specs/pipeline/journeys/UJ-PIPELINE-001-llm-node.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-001.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-001-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D4** not reproduced · **D7** reproduced

## Step 0 ✔ Open Pipelines and start a new pipeline (no fixtures needed)

- ℹ project → "20"

![UJ-PIPELINE-001-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-0.png)

## Step 1 ✘ New pipeline form: name, description, default LLM node YAML, model

- ✔ form is titled New Pipeline → "heading"
- ✔ Save is disabled while name/description are empty → "save button"
- ✔ default YAML holds one LLM node with a system and a task → "state:\n  input:\n    type: str\n  messages:\n    type: list\nentry_point: LLM_1\nnodes:\n  - id: LLM_1\n    type: llm\n    input:\n      - input\n    input_mapping:\n      system:\n        type: fstring\n        value: You are a helpful assistant.\n      task:\n        type: variable\n        valu
- ✘ 0915 D7: Save stays disabled when Name holds only spaces, as on dev `[D7]` → "spaces"
- ✔ 0915 D4: Save is enabled with a Name and no Description, as on dev `[D4]` → "name only"

![UJ-PIPELINE-001-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-1.png)

## Step 2 ✔ Save: the pipeline is created and opens in the editor (Flow + node)

- ✔ the toolbar/breadcrumb shows the new pipeline name → "base\nSave As Version\nSave\nDiscard\nChat"
- ✔ canvas shows the LLM node and the End node → ["End", "LLM_1\nLLM\nEntrypoint\ninput\nInput\nOutput"]
- ℹ url after save → "https://demo.elitea.ai/app/pipelines/latest/822?name=QA5-pj1-llm-12180050"
- ✔ 0917 D3: the editor has an Editor notes section, as on dev → "EDITOR NOTES"
- ℹ pipeline id

![UJ-PIPELINE-001-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-2.png)

## Step 3 ✔ Open the LLM node: System, Task, Chat history and Output are editable

- ℹ url at step 3 → "https://demo.elitea.ai/app/pipelines/latest/822?name=QA5-pj1-llm-12180050"
- ✔ panel type is LLM → "type"
- ✔ System field is present → "System"
- ✔ Task field is present → "Task"
- ✔ Chat history field is present → "Chat history"
- ✔ Output contract control is present (None by default) → "llm-node-output-contract"

![UJ-PIPELINE-001-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-3.png)

## Step 4 ✔ Set System (fixed + marker), Task (f-string {input}), Chat history []

- ✔ System value shows the marker → "Reply with exactly one line and nothing else: Ref: QA5-12180050-SYS"
- ✔ Task value is {input} → "{input}"

![UJ-PIPELINE-001-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-4.png)

## Step 5 ✔ Output: state variable and output type

- ✔ Output variable is messages → "messages"
- ℹ output contract options → ["None", "JSON Schema", "Regular expression", "Format"]
- ✔ Output contract offers None, JSON Schema, Regular expression, Format → ["None", "JSON Schema", "Regular expression", "Format"]
- ✔ Structured output switch exists and is off by default → "switch"

![UJ-PIPELINE-001-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-5.png)

## Step 6 ✔ Pick the model; the YAML tab shows the same node

- ✔ model selector shows Claude Haiku 5.5 → "Claude Haiku 5.5"
- ✔ YAML carries the marker, the {input} task and output messages → "Pipelines\nQA5-pj1-llm-12180050\nbase\nSave As Version\nSave\nDiscard\nChat\nGENERAL\nName *\nDescription\nEnable MCP access\nTags\nTOOLS\nTools you select in nodes will appear here.\nINTERNAL TOOLS\nAttachments\nWELCOME MESSAGE\nCHAT STARTERS\n+ Starter\nTRIGGERS & SCHEDULES\nAn external system ca

![UJ-PIPELINE-001-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-6.png)

## Step 7 ✔ Save, reload: the edits are still there (persisted)

- ✔ System marker survived save + reload → "Reply with exactly one line and nothing else: Ref: QA5-12180050-SYS"
- ✔ model survived reload → "Claude Haiku 5.5"

![UJ-PIPELINE-001-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-7.png)

## Step 8 ✔ Chat with the pipeline: the reply carries the System marker

- ✔ reply carries the System marker → "Ref: QA5-12180050-SYS"

![UJ-PIPELINE-001-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-8.png)
![UJ-PIPELINE-001-8-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-8-reply.png)

## Step 9 ✔ The run is shown as finished in the chat (no error)

- ✔ no error text in the reply → "Elitea\nWorked for <1s\n\nRef: QA5-12180050-SYS\n\nFinal state (1 keys)\nless than a minute ago"

![UJ-PIPELINE-001-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-9.png)

## Step 10 ✔ Seed the re-run fixtures (API): Claude, GPT, two-node and toolkit pipelines

- ✔ all re-run fixtures exist → ["QA5-J1-R-0785-12180050", "QA5-J1-R-0786-12180050", "QA5-J1-R-0787-12180050", "QA5-J1-R-0784-12180050", "QA5-J1-R-tk-12180050", "QA5-J1-R-art-12180050", "QA5-J1-R-artb-12180050"]

![UJ-PIPELINE-001-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-10.png)

## Step 11 ✔ 0829/0830: run chip after a run, "Run 2 details" after a second run, history icon

- ✔ 0829: no run chip before the first run → []
- ✔ 0829: chip "Run 1 details" after the first run → ["Run 1 details"]
- ✔ 0830: chip "Run 2 details" after the second run, no refresh → ["Run 2 details"]
- ✔ 0829: the history icon is there → "pipeline-history-tab"

![UJ-PIPELINE-001-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-11.png)

## Step 12 ✔ 0785: empty System, Claude: the pipeline runs without error

- ✔ 0785: empty System, Claude: run finished with a reply → "\nless than a minute ago\nQA5-J1-R-0785-12180050\nWorked for <1s\n\nHello! I'm the AI assistant running this Elitea pipeline node. I don't have any task instructions beyond this message yet, so please tell"
- ✔ 0785: empty System, Claude: no error text → "\nless than a minute ago\nQA5-J1-R-0785-12180050\nWorked for <1s\n\nHello! I'm the AI assistant running this Elitea pipeline node. I don't have any task instructions beyond this message yet, so please tell"

![UJ-PIPELINE-001-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-12.png)

## Step 13 ✔ 0786: non-empty System, Claude (UPPERCASE): the pipeline runs without error

- ✔ 0786: non-empty System, Claude (UPPERCASE): run finished with a reply → "\nless than a minute ago\nQA5-J1-R-0786-12180050\nWorked for 1s\n\nHELLO! HOW CAN I HELP YOU TODAY?\n\nFinal state (1 keys)\nless than a minute ago\nRuns (1)\n\nClaude Haiku 5.5"
- ✔ 0786: non-empty System, Claude (UPPERCASE): no error text → "\nless than a minute ago\nQA5-J1-R-0786-12180050\nWorked for 1s\n\nHELLO! HOW CAN I HELP YOU TODAY?\n\nFinal state (1 keys)\nless than a minute ago\nRuns (1)\n\nClaude Haiku 5.5"

![UJ-PIPELINE-001-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-13.png)

## Step 14 ✔ 0787: empty System, GPT: the pipeline runs without error

- ✔ 0787: empty System, GPT: run finished with a reply → "\nless than a minute ago\nQA5-J1-R-0787-12180050\nWorked for <1s\n\nHello! How can I help?\n\nFinal state (1 keys)\nless than a minute ago\nRuns (1)\n\nGPT-6-Luna"
- ✔ 0787: empty System, GPT: no error text → "\nless than a minute ago\nQA5-J1-R-0787-12180050\nWorked for <1s\n\nHello! How can I help?\n\nFinal state (1 keys)\nless than a minute ago\nRuns (1)\n\nGPT-6-Luna"

![UJ-PIPELINE-001-14.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-14.png)

## Step 15 ✔ 0784: two LLM nodes (one empty System): the pipeline runs without error

- ✔ 0784: two LLM nodes (one empty System): run finished with a reply → "\nless than a minute ago\nQA5-J1-R-0784-12180050\nWorked for 1s\n\nHello! I'm running as a single node in an Elitea pipeline, so I'm ready to handle the task assigned to this step. What would you like me t"
- ✔ 0784: two LLM nodes (one empty System): no error text → "\nless than a minute ago\nQA5-J1-R-0784-12180050\nWorked for 1s\n\nHello! I'm running as a single node in an Elitea pipeline, so I'm ready to handle the task assigned to this step. What would you like me t"

![UJ-PIPELINE-001-15.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-15.png)

## Step 16 ✘ 0795/0797/0798/0788: toolkits on the LLM node (pick, two toolkits, remove one, YAML)

- ✘ spec ran to the end (no exception) → "locator.fill: Timeout 30000ms exceeded."
- error: locator.fill: Timeout 30000ms exceeded.

![UJ-PIPELINE-001-16-error.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-16-error.png)

