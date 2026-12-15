# UJ-PIPELINE-001 — Build, save and run a pipeline with an LLM node: latest run

**Corresponds to Old app** · run `12101111` · published 2026-12-10 15:10 UTC · bhargavipatel22 · round · demo.elitea.ai 20 · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-PIPELINE-001](../../journeys/pipeline/UJ-PIPELINE-001-llm-node.md) · spec: [UJ-PIPELINE-001-llm-node.js](../../specs/pipeline/journeys/UJ-PIPELINE-001-llm-node.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-001.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-001-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Open Pipelines and start a new pipeline (no fixtures needed)

- ℹ project → "20"

![UJ-PIPELINE-001-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-0.png)

## Step 1 ✔ New pipeline form: name, description, default LLM node YAML, model

- ✔ form is titled New Pipeline → "heading"
- ✔ Save is disabled while name/description are empty → "save button"
- ✔ default YAML holds one LLM node with a system and a task → "state:\n  input:\n    type: str\n  messages:\n    type: list\nentry_point: LLM_1\nnodes:\n  - id: LLM_1\n    type: llm\n    input:\n      - input\n    input_mapping:\n      system:\n        type: fstring\n        value: You are a helpful assistant.\n      task:\n        type: variable\n        valu

![UJ-PIPELINE-001-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-1.png)

## Step 2 ✔ Save: the pipeline is created and opens in the editor (Flow + node)

- ✔ breadcrumb shows the new pipeline name → "QA5-pj1-llm-12101111"
- ✔ canvas shows the LLM node and the End node → ["End", "LLM_1\nLLM\nEntrypoint\ninput\nInput\nOutput"]
- ℹ pipeline id

![UJ-PIPELINE-001-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-2.png)

## Step 3 ✔ Open the LLM node: System, Task, Chat history and Output are editable

- ✔ panel type is LLM → "type"
- ✔ System field is present → "System"
- ✔ Task field is present → "Task"
- ✔ Chat history field is present → "Chat history"
- ✔ Output contract control is present (None by default) → "llm-node-output-contract"

![UJ-PIPELINE-001-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-3.png)

## Step 4 ✔ Set System (fixed + marker), Task (f-string {input}), Chat history []

- ✔ System value shows the marker → "Reply with exactly one line and nothing else: Ref: QA5-12101111-SYS"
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
- ✔ YAML carries the marker, the {input} task and output messages → "Pipelines\nQA5-pj1-llm-12101111\nbase\nSave As Version\nChat\nSave\nCancel\nGENERAL\nName *\nDescription *\nEnable MCP access\nTags\nWELCOME MESSAGE\nCHAT STARTERS\n+ Starter\nADVANCED\nModel\n\nClaude Haiku 5.5\n\nStep limit\nTOOLS\nToolkit\nMCP\nAgent\nPipeline\nINTERNAL TOOLS\nAttachments\nTRIGG

![UJ-PIPELINE-001-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-6.png)

## Step 7 ✔ Save, reload: the edits are still there (persisted)

- ✔ System marker survived save + reload → "Reply with exactly one line and nothing else: Ref: QA5-12101111-SYS"
- ✔ model survived reload → "Claude Haiku 5.5"

![UJ-PIPELINE-001-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-7.png)

## Step 8 ✔ Chat with the pipeline: the reply carries the System marker

- ✔ reply carries the System marker → "Ref: QA5-12101111-SYS"

![UJ-PIPELINE-001-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-8.png)
![UJ-PIPELINE-001-8-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-8-reply.png)

## Step 9 ✔ The run is shown as finished in the chat (no error)

- ✔ no error text in the reply → "Elitea\nGoal: Respond to the greeting.\nThought for less than a second\n\nRef: QA5-12101111-SYS\n\nless than a minute ago"

![UJ-PIPELINE-001-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-001-9.png)

