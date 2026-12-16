# UJ-PIPELINE-009 — Edit a pipeline in YAML and keep the Flow view in sync: latest run

**KNOWN** · run `12151608` · published 2026-12-15 12:45 UTC · bhargavipatel22 · round · demo.elitea.ai 20 · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-PIPELINE-009](../../journeys/pipeline/UJ-PIPELINE-009-yaml-view-sync.md) · spec: [UJ-PIPELINE-009-yaml-view-sync.js](../../specs/pipeline/journeys/UJ-PIPELINE-009-yaml-view-sync.js) · report: [2026-12-14-bhargavipatel22.md](../../reports/pipeline/2026-12-14-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-009.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-009-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced · **D3** reproduced · **D4** reproduced · **D5** reproduced · **D6** reproduced · **D7** reproduced · **D8** reproduced

## Step 0 ✔ Seed fixtures (API)


![UJ-PIPELINE-009-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-0.png)

## Step 1 ✘ ELITEA-2026 YAML editor view: line numbers, keywords, copy button

- ✔ Flow view is the default and shows the nodes → 3
- ✘ Save is disabled on a clean pipeline `[D7]` → "save button"
- ✔ the YAML editor shows line numbers → "cm-lineNumbers"
- ✔ YAML shows state, entry_point and nodes → "state:\n  input:\n    type: str\n  messages:\n    type: list\n  out2:\n    type: str\nentry_point: Step1\nnodes:\n  - id: Step1\n    type: llm\n    input:\n      - input\n    input_mapping:\n      system:\n        t"
- ✔ a copy button is visible → "copy button"
- ✔ the clipboard holds the YAML → "state:\n  input:\n    type: str\n  messages:\n    type: list\n  out2:\n    type: str\nentry_point: Step1\nnodes:\n  - id: Step1\n "
- ✘ a "copied" notice appears `[D6]` → ""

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
- ✘ the footer has a Discard button `[D3]` → ["", "", "", "P\nProject:\nPrivate", "Chats", "", "", "", "", "", "Today", "Schedule: QA5-pj12-sched-12151512\nFinished, unread", "Schedule: QA5-pj12-sched-12151512\nFinished, unread", "Schedule: QA5-pj12-sched-12151512\nFinished, unread", "Schedule: QA5-pj12-sched-12151512\nFinished, unread", "Sche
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

- ✔ the edge after Code_1 is labelled "interrupt" → "edge label"
- ✘ the run pauses after Code_1 `[D1]` → "Elitea\nRequest refused\n\nConfiguration type is not supported.\n\nDetails for support\n1 minute ago"
- ✘ the run is not refused `[D1]` → "Elitea\nRequest refused\n\nConfiguration type is not supported.\n\nDetails for support\n2 minutes ago"
- ✔ the run pauses at the interrupt → "Pipeline paused. Type a message to continue."
- ✘ Continue runs the Printer `[D2]` → "Elitea\nGoal: Comenzar.\nRequest refused\n\nConfiguration type is not supported.\n\nDetails for support\n1 minute ago"

![UJ-PIPELINE-009-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-8.png)
![UJ-PIPELINE-009-8-code-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-8-code-run.png)
![UJ-PIPELINE-009-8-resume.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-8-resume.png)

## Step 9 ✘ ELITEA-0825 run chip and History icon in Flow and YAML

- ✔ a canvas History icon is visible in Flow `[D4]` → "pipeline-history-tab"
- ✘ a "Run N details" chip is visible in Flow `[D4]` → "run chip"
- ✘ the editor has an in-page test panel button `[D4]` → ["", "", "", "P\nProject:\nPrivate", "Chats", "", "", "", "", "", "Today", "Schedule: QA5-pj12-sched-12151512\nFinished, unread", "QA5-J9-int2-12151608\nFinished", "Schedule: QA5-pj12-sched-12151512\nFinished, unread", "Schedule: QA5-pj12-sched-12151512\nFinished, unread", "QA5-J9-int-12151608\nFini

![UJ-PIPELINE-009-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-9.png)
![UJ-PIPELINE-009-9-flow.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-9-flow.png)

## Step 10 ✔ ELITEA-4716 node YAML view: scope and two-way sync

- ✔ the panel header offers Flow view and YAML view → "toggle"
- ✔ the node YAML holds only LLM_1 (no state, entry_point, other nodes) → "id: LLM_1\ntype: llm\ninput:\n  - input\ninput_mapping:\n  system:\n    type: fixed\n    value: Reply with one short line.\n  task:\n    type: fstring\n    value: '{input}'\n  chat_history:\n    type: fixed\n    value: []\noutput:\n  - messages\ntransition: Printer_1\n\n"
- ✔ Flow shows the new task value → "LLM_1 | chat_message | fixed | Reply with one short line. | fstring | Summarize the input | fixed | [] | x | input | messages | none | on | on | on"
- ✔ the System edit shows in the node YAML → "id: LLM_1\ntype: llm\ninput:\n  - input\ninput_mapping:\n  system:\n    type: fixed\n    value: Be terse QA5\n  task:\n    type: fstring\n    value: Summarize the input\n  chat_history:\n    type: fixed\n    value: []\noutput:\n  - messages\ntransition: Code_1\n\n"
- ✔ the page YAML has the edits: task, transition Code_1, custom_note → "state:\n  input:\n    type: str\n  messages:\n    type: list\nentry_point: LLM_1\nnodes:\n  - id: LLM_1\n    type: llm\n    custom_note: keep_me\n    input:\n      - input\n    input_mapping:\n      system:\n        type: fixed\n        value: Be terse QA5\n      task:\n        type: fstring\n     
- ✔ custom_note and the edits persist after save and reload → "id: LLM_1\ntype: llm\ncustom_note: keep_me\ninput:\n  - input\ninput_mapping:\n  system:\n    type: fixed\n    value: Be terse QA5\n  task:\n    type: fstring\n    value: Summarize the input\n  chat_history:\n    type: fixed\n    value: []\noutput:\n  - messages\ntransition: Code_1\n\n"

![UJ-PIPELINE-009-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-10.png)

## Step 11 ✘ ELITEA-4717 node YAML view: validation and invalid YAML

- ✔ a duplicate id shows "The name has been used by other nodes" → "The name has been used by other nodes, please input a new name!"
- ✘ an empty id shows "Name is required" `[D5]` → "The node YAML must include a valid id."
- ✘ changing the type shows "Node type can't be changed in the node YAML." `[D5]` → "Changing the node type in YAML view is not supported."
- ✘ broken syntax shows an inline "Invalid YAML:" error `[D5]` → "bad indentation of a mapping entry (2:10) 1 | id: LLM_1 2 | type: llm: : [] --------------^ 3 | custom_note: keep_me 4 | input:"
- ✘ Save is disabled while the node YAML is invalid `[D5]` → "save button"
- ✘ clicking Flow while invalid opens the "Invalid node YAML" dialog (Fix / Discard YAML Changes) `[D5]` → []
- ✔ Ctrl+F opens find in the node YAML → "cm-search"
- ✘ Ctrl+H opens replace in the node YAML `[D5]` → "cm-search replace"
- ✘ Copy shows a "Copied" notice `[D6]` → "toast"

![UJ-PIPELINE-009-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-11.png)
![UJ-PIPELINE-009-11-invalid.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-009-11-invalid.png)

