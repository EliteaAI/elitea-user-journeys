# UJ-PIPELINE-002 — Pass data between steps: state variables, f-strings, State Modifier and Printer nodes: latest run

**KNOWN** · run `12180021` · published 2026-12-18 09:25 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL · run KNOWN** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-PIPELINE-002](../../journeys/pipeline/UJ-PIPELINE-002-state-data-flow.md) · spec: [UJ-PIPELINE-002-state-data-flow.js](../../specs/pipeline/journeys/UJ-PIPELINE-002-state-data-flow.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-002.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-002-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced · **D3** reproduced · **D4** reproduced · **D5** reproduced

## Step 0 ✔ Seed the state pipeline (API)


![UJ-PIPELINE-002-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-0.png)

## Step 1 ✔ Open the pipeline: canvas shows two State modifiers, a Printer and an LLM node

- ✔ canvas has Prep, Bump, Show, Answer and End → ["End", "Prep\nState modifier\nEntrypoint", "Bump\nState modifier", "Show\nPrinter", "Answer\nLLM"]
- ✔ Prep is a State modifier and the entrypoint → "Prep State modifier Entrypoint"
- ✔ Bump is a State modifier → "Bump State modifier"
- ✔ Show is a Printer → "Show Printer"
- ✔ Answer is an LLM node → "Answer LLM"

![UJ-PIPELINE-002-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-1.png)
![UJ-PIPELINE-002-1-list-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-1-list-12.png)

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
- ✘ reserved name tool_outcomes shows a visible error (TMS 3426) `[D1]` → {"r": {"text": "STATE | input | messages | tool_outcomes | last_tool_outcome | topic | counter | note_text | Context", "sw": [true, true, true, false]}, "msg": ["This pipeline has a human-input (HITL) or Printer node, or an interrupt. A scheduled run has nobody to answer it and will stall there. You
- ✘ reserved name does not silently flip the system switch `[D2]` → {"before": [true, true, false, false], "after": [true, true, true, false]}
- ✔ invalid name "1bad name" shows a visible validation message `[D1]` → {"r": {"text": "STATE | input | messages | tool_outcomes | last_tool_outcome | topic | counter | note_text | ​ | Only letters, numbers and underscore are allowed. It should start with a letter. | Context", "sw": [true, true, false, false]}, "msg": ["This pipeline has a human-input (HITL) or Printer 
- ✔ duplicate name "topic" shows a visible message `[D1]` → {"r": {"text": "STATE | input | messages | tool_outcomes | last_tool_outcome | topic | counter | note_text | ​ | Name already exists | Context", "sw": [true, true, false, false]}, "msg": ["This pipeline has a human-input (HITL) or Printer node, or an interrupt. A scheduled run has nobody to answer i
- ✔ toggling tool_outcomes ON writes it into the YAML state block (TMS 3425) → "state:\n  input:\n    type: str\n  messages:\n    type: list\n  topic:\n    type: str\n  counter:\n    type: number\n    value: 1\n  note_text:\n    type: str\n    value: ''\n  tool_outcomes:\n    type: dict\nentry_point: Prep\nnodes:\n  - id: Prep\n    type: state_modifier\n    input:\n      - inp

![UJ-PIPELINE-002-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-3.png)
![UJ-PIPELINE-002-3-duplicate.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-3-duplicate.png)
![UJ-PIPELINE-002-3-invalid.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-3-invalid.png)
![UJ-PIPELINE-002-3-reserved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-3-reserved.png)
![UJ-PIPELINE-002-3-sm-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-3-sm-panel.png)
![UJ-PIPELINE-002-3-yaml-toggle.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-3-yaml-toggle.png)

## Step 4 ✔ State modifier node: template, input and output are shown; edit the template

- ✔ panel type is State modifier → "type"
- ✔ panel shows Jinja Template and Variables to clean → "State modifier\nUpdates or enriches the pipeline state.\nName *\n​\nTrigger\nChat Message\nBASIC\nJinja Template\nVariables to clean\nVariables to clean\nNone\nADVANCED\nEntrypoint"
- ✔ Prep template is the seeded Jinja → "QA5 {{ input|trim|upper }}"
- ✔ Bump template now adds 2 → "{{ counter + 2 }}"

![UJ-PIPELINE-002-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-4.png)
![UJ-PIPELINE-002-4-bump.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-4-bump.png)
![UJ-PIPELINE-002-4-printer-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-4-printer-panel.png)

## Step 5 ✔ Printer node: type { to pick a state variable; the F-String value is saved

- ✔ panel type is Printer → "type"
- ✔ { opens a list with the state variables incl. the new note_text → ["input", "messages", "counter", "note_text", "topic"]
- ✔ typing "c" narrows the list to counter → ["counter"]
- ✔ {counter} inserted with both braces → "Topic={topic} Count={counter} Ref: QA5-12180021-PRINT Note={counter}"
- ✔ Printer value persisted after save + reload → "Topic={topic} Count={counter} Ref: QA5-12180021-PRINT Note={counter}"

![UJ-PIPELINE-002-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-5.png)
![UJ-PIPELINE-002-5-dropdown.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-5-dropdown.png)
![UJ-PIPELINE-002-5-new-var.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-5-new-var.png)

## Step 6 ✔ YAML tab: the printer is an fstring with single braces; modified template persisted

- ✔ YAML has type: fstring and Note={counter} (no double braces) → "state:\n  input:\n    type: str\n  messages:\n    type: list\n  topic:\n    type: str\n  counter:\n    type: number\n    value: 1\n  note_text:\n    type: str\n    value: ''\nentry_point: Prep\nnodes:\n  - id: Prep\n    type: state_modifier\n    input:\n      - input\n    output:\n      - topic\n  
- ✔ YAML has the edited template counter + 2 → "state:\n  input:\n    type: str\n  messages:\n    type: list\n  topic:\n    type: str\n  counter:\n    type: number\n    value: 1\n  note_text:\n    type: str\n    value: ''\nentry_point: Prep\nnodes:\n  - id: Prep\n    type: state_modifier\n    input:\n      - input\n    output:\n      - topic\n  
- ✔ YAML declares note_text → "state:\n  input:\n    type: str\n  messages:\n    type: list\n  topic:\n    type: str\n  counter:\n    type: number\n    value: 1\n  note_text:\n    type: str\n    value: ''\nentry_point: Prep\nnodes:\n  - id: Prep\n    type: state_modifier\n    input:\n      - input\n    output:\n      - topic\n  

![UJ-PIPELINE-002-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-6.png)
![UJ-PIPELINE-002-6-yaml.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-6-yaml.png)

## Step 7 ✔ Chat run 1: State Modifiers fill topic and counter; the Printer shows them and pauses

- ✔ printer shows topic upper-cased and trimmed: QA5 HELLO WORLD → "Topic=QA5 HELLO WORLD Count=3 Ref: QA5-12180021-PRINT Note=3\n\nHow to proceed? To resume the pipeline - type anything..."
- ✔ counter = 1 + 2 = 3 after the edited State modifier → "Topic=QA5 HELLO WORLD Count=3 Ref: QA5-12180021-PRINT Note=3\n\nHow to proceed? To resume the pipeline - type anything..."
- ✔ printer shows the added Note={counter} resolved: Note=3 → "Topic=QA5 HELLO WORLD Count=3 Ref: QA5-12180021-PRINT Note=3\n\nHow to proceed? To resume the pipeline - type anything..."
- ✔ no literal {topic} or {counter} left → "Topic=QA5 HELLO WORLD Count=3 Ref: QA5-12180021-PRINT Note=3\n\nHow to proceed? To resume the pipeline - type anything..."
- ✔ chat says how to resume (pipeline paused for the user) → "Topic=QA5 HELLO WORLD Count=3 Ref: QA5-12180021-PRINT Note=3\n\nHow to proceed? To resume the pipeline - type anything..."

![UJ-PIPELINE-002-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-7.png)
![UJ-PIPELINE-002-7-printer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-7-printer.png)

## Step 8 ✔ Resume: the LLM node reads the same state in its f-string prompt

- ✔ LLM reply carries the LLM marker → "Ref: QA5-12180021-LLM topic=QA5 HELLO WORLD count=3"
- ✔ LLM saw topic=QA5 HELLO WORLD → "Ref: QA5-12180021-LLM topic=QA5 HELLO WORLD count=3"
- ✔ LLM saw count=3 → "Ref: QA5-12180021-LLM topic=QA5 HELLO WORLD count=3"

![UJ-PIPELINE-002-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-8.png)
![UJ-PIPELINE-002-8-llm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-8-llm.png)

## Step 9 ✔ Chat run 2: state starts fresh (counter is 3 again, not 5); topic follows the new input

- ✔ topic updated to QA5 SECOND RUN → "Topic=QA5 SECOND RUN Count=3 Ref: QA5-12180021-PRINT Note=3\n\nHow to proceed? To resume the pipeline - type anything..."
- ✔ counter reset to default 1 then +2 = 3 (not carried over) → "Topic=QA5 SECOND RUN Count=3 Ref: QA5-12180021-PRINT Note=3\n\nHow to proceed? To resume the pipeline - type anything..."
- ✔ LLM again sees the new topic and count=3 → "Ref: QA5-12180021-LLM topic=QA5 SECOND RUN count=3"

![UJ-PIPELINE-002-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-9.png)
![UJ-PIPELINE-002-9-printer2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-9-printer2.png)

## Step 10 ✘ Run details (TMS 2453, #3543): timeline names every step incl. the Printer; STATES Before/After

- ℹ paused details → "Run 1 details | In progress | TIMELINE STEP: | Bump | Show: | Completed | Prep | 00:25:37 | Bump | 00:25:37 | Show | 00:25:37 | STATES | INPUT | Before | \"detail probe\" | After | \"detail probe\" | MESSAGES | TOPIC | COUNTER"
- ✔ status is In progress while the Printer waits (as on dev) → "Run 1 details\nIn progress\nTIMELINE STEP:\nBump\nShow:\nCompleted\nPrep\n00:25:37\nBump\n00:25:37\nShow\n00:25:37\nSTATES\nINPUT\nBefore\n\"detail probe\"\nAfter\n\"detail probe\"\nMESSAGES\nTOPIC\nCOUNTER"
- ✔ STATES lists INPUT, MESSAGES, TOPIC, COUNTER → "Run 1 details\nIn progress\nTIMELINE STEP:\nBump\nShow:\nCompleted\nPrep\n00:25:37\nBump\n00:25:37\nShow\n00:25:37\nSTATES\nINPUT\nBefore\n\"detail probe\"\nAfter\n\"detail probe\"\nMESSAGES\nTOPIC\nCOUNTER"
- ℹ final details → "Run 1 details | Completed | TIMELINE STEP: | Answer | Prep | 00:25:37 | Bump | 00:25:37 | Show | 00:25:37 | Answer | 00:25:53 | STATES | INPUT | Before | \"detail probe\" | Final state | \"detail probe\" | MESSAGES | TOPIC | COUNTER"
- ✔ status Completed after resume → "Run 1 details\nCompleted\nTIMELINE STEP:\nAnswer\nPrep\n00:25:37\nBump\n00:25:37\nShow\n00:25:37\nAnswer\n00:25:53\nSTATES\nINPUT\nBefore\n\"detail probe\"\nFinal state\n\"detail probe\"\nMESSAGES\nTOPIC\nCOUNTER"
- ✔ timeline names Prep, Bump, Answer → "Run 1 details\nCompleted\nTIMELINE STEP:\nAnswer\nPrep\n00:25:37\nBump\n00:25:37\nShow\n00:25:37\nAnswer\n00:25:53\nSTATES\nINPUT\nBefore\n\"detail probe\"\nFinal state\n\"detail probe\"\nMESSAGES\nTOPIC\nCOUNTER"
- ℹ dev timeline also has Show_reset after the Printer resumes; NG has it → false
- ✔ timeline names the Printer step Show (dev: Prep, Bump, Show, Show_reset, Answer) [#3543 D3] `[D3]` → "Run 1 details\nCompleted\nTIMELINE STEP:\nAnswer\nPrep\n00:25:37\nBump\n00:25:37\nShow\n00:25:37\nAnswer\n00:25:53\nSTATES\nINPUT\nBefore\n\"detail probe\"\nFinal state\n\"detail probe\"\nMESSAGES\nTOPIC\nCOUNTER"
- ✘ state columns are labelled Before / After as on dev (NG said "Final state") [#3543 D3] `[D3]` → "Run 1 details\nCompleted\nTIMELINE STEP:\nAnswer\nPrep\n00:25:37\nBump\n00:25:37\nShow\n00:25:37\nAnswer\n00:25:53\nSTATES\nINPUT\nBefore\n\"detail probe\"\nFinal state\n\"detail probe\"\nMESSAGES\nTOPIC\nCOUNTER"

![UJ-PIPELINE-002-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-10.png)
![UJ-PIPELINE-002-10-details-done.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-10-details-done.png)
![UJ-PIPELINE-002-10-details-paused.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-10-details-paused.png)

## Step 11 ✘ State modifier clears messages (TMS 0840): NodeB still replies; Clear step shows Before items / After []

- ✔ NodeB replied after Clear → "Ref: QA5-12180021-B"
- ✔ timeline lists NodeA, Clear and NodeB → "Run 1 details\nCompleted\nTIMELINE STEP:\nNodeB\nNodeA\n00:26:25\nClear\n00:26:26\nNodeB\n00:26:28\nSTATES\nINPUT\nBefore\n\"start\"\nFinal state\n\"start\"\nMESSAGES\nISSUE_DETAILS\nNORMALIZED_ISSUE\nTRIAGE_SUMMARY"
- ℹ clear step → "Run 1 details | Completed | TIMELINE STEP: | Clear | NodeA | 00:26:25 | Clear | 00:26:26 | NodeB | 00:26:28 | STATES | INPUT | Before | \"start\" | After | \"start\" | MESSAGES | The conversation messages are not recorded in the run state, so a step shows no value for them. | ISSUE_DETAILS | Before
- ✘ Clear step: messages After is empty [] and Before has items (dev: 2 items -> []) [#3543 D4] `[D4]` → "Run 1 details | Completed | TIMELINE STEP: | Clear | NodeA | 00:26:25 | Clear | 00:26:26 | NodeB | 00:26:28 | STATES | INPUT | Before | \"start\" | After | \"start\" | MESSAGES | The conversation messages are not recorded in the run state, so a step shows no value for them. | ISSUE_DETAILS | Before

![UJ-PIPELINE-002-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-11.png)
![UJ-PIPELINE-002-11-clear-step.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-11-clear-step.png)

## Step 12 ✔ Jinja filters (TMS 2035) and an undeclared {nope}

- ℹ reply → "n=18 words=[\"one two\",\"three four\"] js=v1 dflt=FALLBACK nope={nope} Ref: QA5-12180021-F\n\nHow to proceed? To resume the pipeline - type anything..."
- ✔ length filter n=18 (dev: None without default; NG computes; info) → "n=18 words=[\"one two\",\"three four\"] js=v1 dflt=FALLBACK nope={nope} Ref: QA5-12180021-F\n\nHow to proceed? To resume the pipeline - type anything..."
- ✔ from_json js=v1 → "n=18 words=[\"one two\",\"three four\"] js=v1 dflt=FALLBACK nope={nope} Ref: QA5-12180021-F\n\nHow to proceed? To resume the pipeline - type anything..."
- ✔ default dflt=FALLBACK → "n=18 words=[\"one two\",\"three four\"] js=v1 dflt=FALLBACK nope={nope} Ref: QA5-12180021-F\n\nHow to proceed? To resume the pipeline - type anything..."
- ✔ split_by_words produced a value → "n=18 words=[\"one two\",\"three four\"] js=v1 dflt=FALLBACK nope={nope} Ref: QA5-12180021-F\n\nHow to proceed? To resume the pipeline - type anything..."

![UJ-PIPELINE-002-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-12.png)
![UJ-PIPELINE-002-12-filters.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-12-filters.png)

## Step 13 ✘ Subgraph state sharing (TMS 2443, #2020): parent state reaches the child, child state_2 comes back

- ℹ link → {"tool": 201, "patch": 201}
- ℹ printer/reply text → "QA5-J2-R-parent-12180021\n\nThis agent turn requires the current execution path.\n\nDetails for support\n3 minutes ago"
- ✘ run is not refused with "requires the current execution path" (#2020) `[D5]` → "QA5-J2-R-parent-12180021\n\nThis agent turn requires the current execution path.\n\nDetails for support\n3 minutes ago"
- ✘ parent sees state_1=from-parent `[D5]` → "QA5-J2-R-parent-12180021\n\nThis agent turn requires the current execution path.\n\nDetails for support\n3 minutes ago"
- ✘ parent sees state_2=11 set by the child (dev) `[D5]` → "QA5-J2-R-parent-12180021\n\nThis agent turn requires the current execution path.\n\nDetails for support\n3 minutes ago"
- ℹ no run chip after the refusal (no run details to read) → true

![UJ-PIPELINE-002-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-13.png)
![UJ-PIPELINE-002-13-subgraph.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-13-subgraph.png)

## Step 14s ✔ Seed the config pipeline (12 extra state variables)


![UJ-PIPELINE-002-14s.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-14s.png)

## Step 14 ✔ 1332: open the editor, the { list in the LLM task shows all variables

- ℹ menu items → ["input", "messages", "issue_details", "normalized_issue", "triage_summary", "var_01", "var_02", "var_03", "var_04", "var_05", "var_06", "var_07", "var_08", "var_09", "var_10", "var_11", "var_12"]
- ✔ list shows input, messages and var_01..var_12 (14+ entries) → ["input", "messages", "issue_details", "normalized_issue", "triage_summary", "var_01", "var_02", "var_03", "var_04", "var_05", "var_06", "var_07", "var_08", "var_09", "var_10", "var_11", "var_12"]
- ✔ {var_12} inserted → "start {var_12}"

![UJ-PIPELINE-002-14.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-14.png)

## Step 15 ✔ 1338: manual {custom_label} text is kept, no suggestion

- ℹ suggestions while typing {custom_label → 0
- ✔ value keeps {custom_label} literally → "start {var_12} hi {custom_label}"

![UJ-PIPELINE-002-15.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-15.png)

## Step 16 ✔ 2035: State modifier panel sections and values; edit and save

- ℹ state modifier panel text → "State modifier | Updates or enriches the pipeline state. | Name * | ​ | BASIC | Jinja Template | Variables to clean | Variables to clean | messages | ADVANCED | Make Entrypoint"
- ✔ panel has Jinja Template and Variables to clean → "State modifier\nUpdates or enriches the pipeline state.\nName *\n​\nBASIC\nJinja Template\nVariables to clean\nVariables to clean\nmessages\nADVANCED\nMake Entrypoint"
- ✔ template accepts the multiline text → "## GitHub Issue  {{ issue_details }}"

![UJ-PIPELINE-002-16.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-16.png)

## Step 17 ✔ 2039: Printer panel: F-String value and final message

- ℹ printer panel text → "Printer | Outputs results for display, logging, or debugging. | Name * | ​ | BASIC | PRINTER | Type | Fixed | Value | Final Message | Make Entrypoint"
- ℹ comboboxes in printer panel → ["Fixed"]
- ℹ type control text → "Fixed"

![UJ-PIPELINE-002-17.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-17.png)

## Step 18 ✔ 1336: add a new String variable in the State drawer, { offers it with no reload

- ✔ new_result offered without reload → ["input", "messages", "issue_details", "new_result", "normalized_issue", "triage_summary", "var_01", "var_02", "var_03", "var_04", "var_05", "var_06", "var_07", "var_08", "var_09", "var_10", "var_11", "var_12"]

![UJ-PIPELINE-002-18.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-18.png)

## Step 19 ✔ Save (no reload) and read YAML

- ✔ YAML keeps {custom_label} single braces in the fstring → "state:\n  input:\n    type: str\n  messages:\n    type: list\n  issue_details:\n    type: str\n  normalized_issue:\n    type: str\n  triage_summary:\n    type: str\n  var_01:\n    type: str\n  var_02:\n    type: str\n  var_03:\n    type: str\n  var_04:\n    type: str\n  var_05:\n    type: str\n  va
- ✔ YAML has new_result state → "state"
- ✔ YAML has the saved Jinja template and variables_to_clean messages → "07:\n    type: str\n  var_08:\n    type: str\n  var_09:\n    type: str\n  var_10:\n    type: str\n  var_11:\n    type: str\n  var_12:\n    type: str\n  new_result:\n    type: str\n    value: ''\nentry_point: Say\nnodes:\n  - id: Say\n    type: llm\n    input:\n      - input\n    input_mapping:\n   

![UJ-PIPELINE-002-19.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-19.png)

## Step 20 ✔ API: reserved state names are accepted by the server, as on dev (TMS 3426 steps 4-5)

- ℹ state name tool_outcomes -> HTTP → {"status": 201}
- ℹ state name last_tool_outcome -> HTTP → {"status": 201}
- ℹ state name Tool_Outcomes -> HTTP → {"status": 201}
- ℹ state name tool_outcomes_x -> HTTP → {"status": 201}
- ✔ tool_outcomes accepted (201), same as dev → {"tool_outcomes": 201, "last_tool_outcome": 201, "Tool_Outcomes": 201, "tool_outcomes_x": 201}
- ✔ last_tool_outcome accepted (201), same as dev → {"tool_outcomes": 201, "last_tool_outcome": 201, "Tool_Outcomes": 201, "tool_outcomes_x": 201}
- ✔ Tool_Outcomes accepted (info) → {"tool_outcomes": 201, "last_tool_outcome": 201, "Tool_Outcomes": 201, "tool_outcomes_x": 201}

![UJ-PIPELINE-002-20.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-002-20.png)

