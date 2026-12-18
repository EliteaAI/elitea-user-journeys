# UJ-PIPELINE-009 — Edit a pipeline in YAML and keep the Flow view in sync: latest run

**FAIL** · run `12181105` · published 2026-12-18 09:25 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL · run FAIL (5 of 5, all failed checks D-tagged except one locator; 0825, 4717 MANUAL)** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-PIPELINE-009](../../journeys/pipeline/UJ-PIPELINE-009-yaml-view-sync.md) · spec: [UJ-PIPELINE-009-yaml-view-sync.js](../../specs/pipeline/journeys/UJ-PIPELINE-009-yaml-view-sync.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-009.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-009-FAIL.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-FAIL.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced · **D3** reproduced · **D4** reproduced · **D5** not reproduced · **D6** not reproduced · **D7** reproduced · **D8** reproduced · **D9** reproduced

## Step 0 ✘ Seed fixtures (API)

- ✘ a pipeline with a Code node can be created (dev: yes, Python sandbox) `[D1]` → "refused: no code sandbox on this deployment"
- ✔ a pipeline whose node ids contain a space ("Prep 1") can be created `[D9]` → "created"

![UJ-PIPELINE-009-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-0.png)

## Step 1 ✘ ELITEA-2026 YAML editor view: line numbers, keywords, copy button

- ✔ Flow view is the default and shows the nodes → 3
- ✘ Save is disabled on a clean pipeline `[D7]` → "save button"
- ✔ the YAML editor shows line numbers → "cm-lineNumbers"
- ✔ YAML shows state, entry_point and nodes → "state:\n  input:\n    type: str\n  messages:\n    type: list\n  out2:\n    type: str\nentry_point: Step1\nnodes:\n  - id: Step1\n    type: llm\n    input:\n      - input\n    input_mapping:\n      system:\n        t"
- ✔ a copy button is visible → "copy button"
- ✔ the clipboard holds the YAML → "state:\n  input:\n    type: str\n  messages:\n    type: list\n  out2:\n    type: str\nentry_point: Step1\nnodes:\n  - id: Step1\n "
- ✔ a "copied" notice appears `[D6]` → ""

![UJ-PIPELINE-009-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-1.png)
![UJ-PIPELINE-009-1-yaml.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-1-yaml.png)

## Step 2 ✘ ELITEA-2027 node configuration via YAML

- ✔ the LLM node has system and task → "state:\n  input:\n    type: str\n  messages:\n    type: list\n  out2:\n    type: str\nentry_point: Step1\nnodes:\n  - id: Step1\n    type: llm\n    input:\n      - input\n    input_mapping:\n      system:\n        type: fixed\n        value: 'Reply with one short line.'\n      task:\n        type: 
- ✔ chat_history is fixed [] → "state:\n  input:\n    type: str\n  messages:\n    type: list\n  out2:\n    type: str\nentry_point: Step1\nnodes:\n  - id: Step1\n    type: llm\n    input:\n      - input\n    input_mapping:\n      system:\n        type: fixed\n        value: 'Reply with one short line.'\n      task:\n        type: 
- ✔ the output is listed → "state:\n  input:\n    type: str\n  messages:\n    type: list\n  out2:\n    type: str\nentry_point: Step1\nnodes:\n  - id: Step1\n    type: llm\n    input:\n      - input\n    input_mapping:\n      system:\n        type: fixed\n        value: 'Reply with one short line.'\n      task:\n        type: 
- ✘ the node carries structured_output: false `[D8]` → "state:\n  input:\n    type: str\n  messages:\n    type: list\n  out2:\n    type: str\nentry_point: Step1\nnodes:\n  - id: Step1\n    type: llm\n    input:\n      - input\n    input_mapping:\n      system:\n        type: fixed\n        value: 'Reply with one short line.'\n      task:\n        type: 

![UJ-PIPELINE-009-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-2.png)

## Step 3 ✔ ELITEA-2028 YAML to Flow sync

- ✔ Flow still shows both nodes → 3
- ✔ Step1 now transitions to END after the round trip → "state:\n  input:\n    type: str\n  messages:\n    type: list\n  out2:\n    type: str\nentry_point: Step1\nnodes:\n  - id: Step1\n    type: llm\n    input:\n      - input\n    input_mapping:\n      system:\n        type: fixed\n        value: 'Reply with one short line.'\n      task:\n        type: 
- ✔ Save is enabled after the edit → "save button"

![UJ-PIPELINE-009-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-3.png)

## Step 4 ✔ ELITEA-2029 Flow to YAML sync

- ✔ a new node appears on the canvas → 4
- ✔ the new LLM node is in the YAML → 3
- ✔ the node is still on the canvas after switching back → 4

![UJ-PIPELINE-009-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-4.png)

## Step 5 ✘ ELITEA-0860 YAML view round-trip, rename, Discard

- ✔ two round trips keep the node count → 3
- ✔ the footer has a Discard button `[D3]` → ["", "", "", "P\nProject:\nPrivate", "Chats", "", "", "", "", "", "Today", "Schedule: QA5-pj12-sched-12151512\nFinished, unread", "QA5-J9-int2-12181058\nFinished", "Schedule: QA5-pj12-sched-12151512\nFinished, unread", "QA5-J9-int2-12181052\nFinished", "Schedule: QA5-pj12-sched-12151512\nFinished, u
- ✔ a dialog asks to confirm the discard → "Warning\nAre you sure you want to discard changes?\nCancel\nDiscard"
- ✘ the editor stays open after Discard `[D3]` → "https://demo.elitea.ai/app/pipelines/all"
- ✘ the name is back to the saved value `[D3]` → "(editor closed)"

![UJ-PIPELINE-009-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-5.png)

## Step 6 ✘ ELITEA-2067 YAML edit and save

- ✔ Flow still shows both nodes after the YAML edit → 3
- ✔ the YAML keeps the edited output name → "yaml"
- ✔ the edit persists after reload → "yaml after reload"
- ✘ Save is disabled after saving `[D7]` → "save button"

![UJ-PIPELINE-009-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-6.png)

## Step 7 ✔ ELITEA-2068 YAML invalid syntax

- ✔ an error about the YAML is shown → "This pipeline cannot be saved\nThe runtime would refuse this graph, so saving is blocked until it is fixed.\nThe YAML does not parse, so the runtime cannot read a graph out of it. | This pipeline cannot be saved\nThe runtime would refuse this graph, so saving is blocked until it is fixed.\nThe YAML
- ✔ Flow still shows the two nodes → 3

![UJ-PIPELINE-009-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-7.png)
![UJ-PIPELINE-009-7-flow.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-7-flow.png)

## Step 8 ✘ ELITEA-2047 interrupt before/after in YAML

- ✔ the run pauses at the interrupt → "Pipeline paused. Type a message to continue."
- ✔ Continue runs the Printer `[D2]` → "Pipeline paused. Type a message to continue.printer ran\n\nHow to proceed? To resume the pipeline - type anything..."
- ✔ the run pauses before Printer_1 → "Pipeline paused. Type a message to continue."
- ✔ Printer_1 has not run yet → "Pipeline paused. Type a message to continue."
- ✘ Continue runs Printer_1 `[D2]` → "Elitea\nRequest refused\n\nThis run stopped at a point where it cannot be safely continued. Nothing was repeated. Start it again, and share the support reference with your administrator if it happens aga"
- ✔ interrupt_before persists after reload → "yaml after reload"
- ✘ node ids with a space are accepted (no "cannot be saved" banner) `[D9]` → "refusal banner shown"

![UJ-PIPELINE-009-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-8.png)
![UJ-PIPELINE-009-8-before-resume.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-8-before-resume.png)
![UJ-PIPELINE-009-8-resume.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-8-resume.png)
![UJ-PIPELINE-009-8-space-ids.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-8-space-ids.png)

## Step 9 ✘ ELITEA-0825 run chip and History icon in Flow and YAML

- ✘ a canvas History icon is visible in Flow `[D4]` → "pipeline-history-tab"
- ✘ a "Run N details" chip is visible in Flow `[D4]` → "run chip"
- ✔ the editor has an in-page test panel button `[D4]` → ["", "", "", "P\nProject:\nPrivate", "Chats", "", "", "", "", "", "Today", "QA5-J9-int2-12181105\nFinished", "QA5-J9-int2-12181105\nFinished", "Schedule: QA5-pj12-sched-12151512\nFinished, unread", "Schedule: QA5-pj12-sched-12151512\nFinished, unread", "QA5-J9-int2-12181058\nFinished", "Schedule: QA

![UJ-PIPELINE-009-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-9.png)
![UJ-PIPELINE-009-9-flow.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-9-flow.png)

## Step 10 ✔ ELITEA-4716 node YAML view: scope and two-way sync

- ✔ the panel header offers Flow view and YAML view → "toggle"
- ✔ the node YAML holds only LLM_1 (no state, entry_point, other nodes) → "id: LLM_1\ntype: llm\ninput:\n  - input\ninput_mapping:\n  system:\n    type: fixed\n    value: Reply with one short line.\n  task:\n    type: fstring\n    value: '{input}'\n  chat_history:\n    type: fixed\n    value: []\noutput:\n  - messages\ntransition: Printer_1\n\n"
- ✔ Flow shows the new task value → "LLM_1 | chat_message | fixed | Reply with one short line. | fstring | Summarize the input | input | messages | fixed | [] | x | none | on | on | on"
- ✔ the System edit shows in the node YAML → "id: LLM_1\ntype: llm\ninput:\n  - input\ninput_mapping:\n  system:\n    type: fixed\n    value: Be terse QA5\n  task:\n    type: fstring\n    value: Summarize the input\n  chat_history:\n    type: fixed\n    value: []\noutput:\n  - messages\ntransition: Printer_2\n\n"
- ✔ the page YAML has the edits: task, transition Printer_2, custom_note → "state:\n  input:\n    type: str\n  messages:\n    type: list\nentry_point: LLM_1\nnodes:\n  - id: LLM_1\n    type: llm\n    custom_note: keep_me\n    input:\n      - input\n    input_mapping:\n      system:\n        type: fixed\n        value: Be terse QA5\n      task:\n        type: fstring\n     
- ✔ custom_note and the edits persist after save and reload → "id: LLM_1\ntype: llm\ncustom_note: keep_me\ninput:\n  - input\ninput_mapping:\n  system:\n    type: fixed\n    value: Be terse QA5\n  task:\n    type: fstring\n    value: Summarize the input\n  chat_history:\n    type: fixed\n    value: []\noutput:\n  - messages\ntransition: Printer_2\n\n"

![UJ-PIPELINE-009-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-10.png)

## Step 11 ✘ ELITEA-4717 node YAML view: validation and invalid YAML

- ✔ a duplicate id shows "The name has been used by other nodes" → "The name has been used by other nodes, please input a new name!"
- ✔ an empty id shows "Name is required" `[D5]` → "Name is required"
- ✔ changing the type shows "Node type can't be changed in the node YAML." `[D5]` → "Node type can't be changed in the node YAML."
- ✔ broken syntax shows an inline "Invalid YAML:" error `[D5]` → "Invalid YAML: bad indentation of a mapping entry"
- ✔ Save is disabled while the node YAML is invalid `[D5]` → "save button"
- ✔ clicking Flow while invalid opens the "Invalid node YAML" dialog (Fix / Discard YAML Changes) `[D5]` → ["Invalid node YAML\nThe YAML of this node has errors and has not been applied. Keep editing to fix it, or discard the YAML changes.\nKeep editing\nDiscard YAML changes"]
- ✘ spec ran to the end (no exception) → "locator.click: Timeout 30000ms exceeded."
- error: locator.click: Timeout 30000ms exceeded.

![UJ-PIPELINE-009-11-error.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-11-error.png)

