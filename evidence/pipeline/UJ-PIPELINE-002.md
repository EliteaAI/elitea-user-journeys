# UJ-PIPELINE-002 — Pass data between steps: state variables, f-strings, State Modifier and Printer nodes: latest run

**KNOWN** · run `12101235` · published 2026-12-10 15:10 UTC · bhargavipatel22 · round · demo.elitea.ai 20 · journey verdict **PARTIAL (PASS with 1 Low defect)** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-PIPELINE-002](../../journeys/pipeline/UJ-PIPELINE-002-state-data-flow.md) · spec: [UJ-PIPELINE-002-state-data-flow.js](../../specs/pipeline/journeys/UJ-PIPELINE-002-state-data-flow.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-002.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-002-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced

## Step 0 ✔ Seed the state pipeline (API)


![UJ-PIPELINE-002-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-0.png)

## Step 1 ✔ Open the pipeline: canvas shows two State modifiers, a Printer and an LLM node

- ✔ canvas has Prep, Bump, Show, Answer and End → ["End", "Prep\nState modifier\nEntrypoint", "Bump\nState modifier", "Show\nPrinter", "Answer\nLLM"]
- ✔ Prep is a State modifier and the entrypoint → "Prep State modifier Entrypoint"
- ✔ Bump is a State modifier → "Bump State modifier"
- ✔ Show is a Printer → "Show Printer"
- ✔ Answer is an LLM node → "Answer LLM"

![UJ-PIPELINE-002-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-1.png)

## Step 2 ✔ States panel lists the declared variables; add a new String variable and save

- ✔ drawer lists input, messages, topic, counter → "STATE | input | messages | tool_outcomes | last_tool_outcome | topic | counter | Context"
- ℹ system rows → {"tool_outcomes": true, "last_tool_outcome": true}
- ℹ toggle states in drawer order → [true, true, false, false]
- ✔ type menu offers String, Number, List, Json → ["String", "Number", "List", "Json"]
- ✔ new variable note_text is listed → "STATE\n\ninput\n\nmessages\n\ntool_outcomes\n\nlast_tool_outcome\n\ntopic\n\ncounter\n\nnote_text\n\nContext"
- ✔ note_text survived save + reload → "STATE\n\ninput\n\nmessages\n\ntool_outcomes\n\nlast_tool_outcome\n\ntopic\n\ncounter\n\nnote_text\n\nContext"

![UJ-PIPELINE-002-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-2.png)
![UJ-PIPELINE-002-2-drawer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-2-drawer.png)

## Step 3 ✘ Reserved, invalid and duplicate state names; system variable toggle writes to YAML

- ℹ system rows start (input, messages, tool_outcomes, last_tool_outcome, ...) → [true, true, false, false]
- ✔ tool_outcomes and last_tool_outcome are present and OFF by default (TMS 3423/3424) → [true, true, false, false]
- ✘ reserved name tool_outcomes shows a visible error (TMS 3426) `[D1]` → {"r": {"text": "STATE | input | messages | tool_outcomes | last_tool_outcome | topic | counter | note_text | Context", "sw": [true, true, true, false]}, "msg": []}
- ✘ reserved name does not silently flip the system switch `[D2]` → {"before": [true, true, false, false], "after": [true, true, true, false]}
- ✘ invalid name "1bad name" shows a visible validation message `[D1]` → {"r": {"text": "STATE | input | messages | tool_outcomes | last_tool_outcome | topic | counter | note_text | Context", "sw": [true, true, false, false]}, "msg": []}
- ✘ duplicate name "topic" shows a visible message `[D1]` → {"r": {"text": "STATE | input | messages | tool_outcomes | last_tool_outcome | topic | counter | note_text | Context", "sw": [true, true, false, false]}, "msg": []}
- ✔ toggling tool_outcomes ON writes it into the YAML state block (TMS 3425) → "state:\n  input:\n    type: str\n  messages:\n    type: list\n  topic:\n    type: str\n  counter:\n    type: number\n    value: 1\n  note_text:\n    type: str\n    value: ''\n  tool_outcomes:\n    type: dict\nentry_point: Prep\nnodes:\n  - id: Prep\n    type: state_modifier\n    input:\n      - inp

![UJ-PIPELINE-002-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-3.png)
![UJ-PIPELINE-002-3-duplicate.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-3-duplicate.png)
![UJ-PIPELINE-002-3-invalid.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-3-invalid.png)
![UJ-PIPELINE-002-3-reserved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-3-reserved.png)
![UJ-PIPELINE-002-3-yaml-toggle.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-3-yaml-toggle.png)

## Step 4 ✔ State modifier node: template, input and output are shown; edit the template

- ✔ panel type is State modifier → "type"
- ✔ panel shows Jinja Template and Variables to clean → "State modifier\nUpdates or enriches the pipeline state.\nName *\n​\nTrigger\nChat Message\nBASIC\nJinja Template\nVariables to clean\nVariables to clean\nNone\nADVANCED\nEntrypoint"
- ✔ Prep template is the seeded Jinja → "QA5 {{ input|trim|upper }}"
- ✔ Bump template now adds 2 → "{{ counter + 2 }}"

![UJ-PIPELINE-002-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-4.png)
![UJ-PIPELINE-002-4-bump.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-4-bump.png)

## Step 5 ✔ Printer node: type { to pick a state variable; the F-String value is saved

- ✔ panel type is Printer → "type"
- ✔ { opens a list with the state variables incl. the new note_text → ["input", "messages", "counter", "note_text", "topic"]
- ✔ typing "c" narrows the list to counter → ["counter"]
- ✔ {counter} inserted with both braces → "Topic={topic} Count={counter} Ref: QA5-12101235-PRINT Note={counter}"
- ✔ Printer value persisted after save + reload → "Topic={topic} Count={counter} Ref: QA5-12101235-PRINT Note={counter}"

![UJ-PIPELINE-002-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-5.png)
![UJ-PIPELINE-002-5-dropdown.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-5-dropdown.png)

## Step 6 ✔ YAML tab: the printer is an fstring with single braces; modified template persisted

- ✔ YAML has type: fstring and Note={counter} (no double braces) → "state:\n  input:\n    type: str\n  messages:\n    type: list\n  topic:\n    type: str\n  counter:\n    type: number\n    value: 1\n  note_text:\n    type: str\n    value: ''\nentry_point: Prep\nnodes:\n  - id: Prep\n    type: state_modifier\n    input:\n      - input\n    output:\n      - topic\n  
- ✔ YAML has the edited template counter + 2 → "state:\n  input:\n    type: str\n  messages:\n    type: list\n  topic:\n    type: str\n  counter:\n    type: number\n    value: 1\n  note_text:\n    type: str\n    value: ''\nentry_point: Prep\nnodes:\n  - id: Prep\n    type: state_modifier\n    input:\n      - input\n    output:\n      - topic\n  
- ✔ YAML declares note_text → "state:\n  input:\n    type: str\n  messages:\n    type: list\n  topic:\n    type: str\n  counter:\n    type: number\n    value: 1\n  note_text:\n    type: str\n    value: ''\nentry_point: Prep\nnodes:\n  - id: Prep\n    type: state_modifier\n    input:\n      - input\n    output:\n      - topic\n  

![UJ-PIPELINE-002-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-6.png)
![UJ-PIPELINE-002-6-yaml.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-6-yaml.png)

## Step 7 ✔ Chat run 1: State Modifiers fill topic and counter; the Printer shows them and pauses

- ✔ printer shows topic upper-cased and trimmed: QA5 HELLO WORLD → "Topic=QA5 HELLO WORLD Count=3 Ref: QA5-12101235-PRINT Note=3\n\nHow to proceed? To resume the pipeline - type anything..."
- ✔ counter = 1 + 2 = 3 after the edited State modifier → "Topic=QA5 HELLO WORLD Count=3 Ref: QA5-12101235-PRINT Note=3\n\nHow to proceed? To resume the pipeline - type anything..."
- ✔ printer shows the added Note={counter} resolved: Note=3 → "Topic=QA5 HELLO WORLD Count=3 Ref: QA5-12101235-PRINT Note=3\n\nHow to proceed? To resume the pipeline - type anything..."
- ✔ no literal {topic} or {counter} left → "Topic=QA5 HELLO WORLD Count=3 Ref: QA5-12101235-PRINT Note=3\n\nHow to proceed? To resume the pipeline - type anything..."
- ✔ chat says how to resume (pipeline paused for the user) → "Topic=QA5 HELLO WORLD Count=3 Ref: QA5-12101235-PRINT Note=3\n\nHow to proceed? To resume the pipeline - type anything..."

![UJ-PIPELINE-002-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-7.png)
![UJ-PIPELINE-002-7-printer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-7-printer.png)

## Step 8 ✔ Resume: the LLM node reads the same state in its f-string prompt

- ✔ LLM reply carries the LLM marker → "Ref: QA5-12101235-LLM topic=QA5 HELLO WORLD count=3"
- ✔ LLM saw topic=QA5 HELLO WORLD → "Ref: QA5-12101235-LLM topic=QA5 HELLO WORLD count=3"
- ✔ LLM saw count=3 → "Ref: QA5-12101235-LLM topic=QA5 HELLO WORLD count=3"

![UJ-PIPELINE-002-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-8.png)
![UJ-PIPELINE-002-8-llm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-8-llm.png)

## Step 9 ✔ Chat run 2: state starts fresh (counter is 3 again, not 5); topic follows the new input

- ✔ topic updated to QA5 SECOND RUN → "Topic=QA5 SECOND RUN Count=3 Ref: QA5-12101235-PRINT Note=3\n\nHow to proceed? To resume the pipeline - type anything..."
- ✔ counter reset to default 1 then +2 = 3 (not carried over) → "Topic=QA5 SECOND RUN Count=3 Ref: QA5-12101235-PRINT Note=3\n\nHow to proceed? To resume the pipeline - type anything..."
- ✔ LLM again sees the new topic and count=3 → "Ref: QA5-12101235-LLM topic=QA5 SECOND RUN count=3"

![UJ-PIPELINE-002-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-9.png)
![UJ-PIPELINE-002-9-printer2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-9-printer2.png)

