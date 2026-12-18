# UJ-PIPELINE-015 — Find pipelines on the dashboard and edit nodes and edges on the canvas: latest run

**FAIL** · run `12181141` · published 2026-12-18 09:25 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL · run FAIL (6th; steps 1-12 pass, 4719 MANUAL)** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-PIPELINE-015](../../journeys/pipeline/UJ-PIPELINE-015-dashboard-canvas-operations.md) · spec: [UJ-PIPELINE-015-dashboard-canvas-operations.js](../../specs/pipeline/journeys/UJ-PIPELINE-015-dashboard-canvas-operations.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-015.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-015-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced · **D3** not reproduced · **D7** reproduced · **D8** reproduced

## Step 0 ✔ Seed fixtures (API)

- ℹ MCP toolkit fixture found → true

![UJ-PIPELINE-015-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-0.png)

## Step 1 ✔ ELITEA-2023 / 0855: dashboard search

- ✔ the dashboard lists pipelines (0855) → "40"
- ✔ searching the run stamp lists the 5 fixtures of this run → "QA5-J15-edge-12181141, QA5-J15-canvas-12181141, QA5-J15-pin-12181141, QA5-J15-tag2-12181141, QA5-J15-tag1-12181141"
- ✔ the search shows only the matching pipelines (tag1, tag2), not canvas / edge / pin → "QA5-J15-tag2-12181141, QA5-J15-tag1-12181141"
- ✔ a query with no match lists none of the fixtures and says so → "P\nTP\nThota Bhargavi Patel\n, Account menu\nPipelines\nNothing found.\nCreate yours now!\nCreate pipeline\nList\nNew pipeline\nImport\nSort\nCreated\n​\nView\nFolders\nAll\nPinned\n0\nNo folders yet. Use + to create on"
- ✔ clearing the nonsense query restores the list (the fixtures are back) → "QA5-J15-edge-12181141, QA5-J15-canvas-12181141, QA5-J15-pin-12181141, QA5-J15-tag2-12181141, QA5-J15-tag1-12181141"

![UJ-PIPELINE-015-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-1.png)
![UJ-PIPELINE-015-1-nomatch.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-1-nomatch.png)
![UJ-PIPELINE-015-1-search.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-1-search.png)

## Step 2 ✔ ELITEA-2024 / 0855: view toggle

- ✔ Card list view is the default (pressed) → "true"
- ✔ Table view shows a table with the pipelines → "1"
- ✔ Table view button is pressed → "true"
- ✔ back to cards: Card list view pressed → "true"

![UJ-PIPELINE-015-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-2.png)
![UJ-PIPELINE-015-2-table.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-2-table.png)

## Step 3 ✔ ELITEA-2013: tags filter

- ✔ tag smoke: only tag1 → "QA5-J15-tag1-12181141"
- ✔ tag regression: tag1 and tag2 → "QA5-J15-tag2-12181141, QA5-J15-tag1-12181141"
- ✔ clearing the tag filter restores the list → "QA5-J15-edge-12181141, QA5-J15-canvas-12181141, QA5-J15-pin-12181141, QA5-J15-tag2-12181141, QA5-J15-tag1-12181141"

![UJ-PIPELINE-015-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-3.png)
![UJ-PIPELINE-015-3-regression.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-3-regression.png)
![UJ-PIPELINE-015-3-smoke.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-3-smoke.png)

## Step 4 ✔ ELITEA-2025: pin to top

- ✔ precondition: the pin fixture is not first in the list → "index 2"
- ✔ D3: the pinned pipeline moves to the top of the list `[D3]` → "index 2 -> 0"
- ✔ the card now offers Unpin → "QA5-J15-pin-12181141"
- ✔ unpinned: the card is back at its original position → "2 -> 2"

![UJ-PIPELINE-015-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-4.png)
![UJ-PIPELINE-015-4-pinned.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-4-pinned.png)

## Step 5 ✘ ELITEA-2049: three-dot menu

- ✔ the menu offers Export, Fork and Share (link) → "VERSION / Share version link / Fork / ENTITY / Share pipeline link / Export / Delete"
- ✘ D7: the menu offers Pin to top and Run History (dev has both) `[D7]` → "VERSION / Share version link / Fork / ENTITY / Share pipeline link / Export / Delete"
- ✘ D7: the menu offers Set as default (dev has it) `[D7]` → "VERSION / Share version link / Fork / ENTITY / Share pipeline link / Export / Delete"
- ✔ Share copies the link: toast "The link has been copied to the clipboard." → "true"

![UJ-PIPELINE-015-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-5.png)
![UJ-PIPELINE-015-5-copied.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-5-copied.png)
![UJ-PIPELINE-015-5-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-5-menu.png)

## Step 6 ✔ ELITEA-2057: canvas control panel

- ✔ Zoom in enlarges and Zoom out shrinks the canvas → "0.618086 -> 0.741703 -> 0.515072"
- ✔ after Lock the control reads "Unlock canvas" → "Unlock canvas"
- ✔ locked: a node cannot be dragged → "0,-226 -> 0,-226"
- ✔ locked: zoom still works → "0.618086 -> 0.741703"
- ✔ unlocked: the node can be dragged → "0,-226 -> 0,-271"
- ✔ Auto-arrange offers top to bottom and left to right → "Arrange top to bottom / Arrange left to right"
- ✔ re-picking top to bottom restores the dragged node (within 3 px) → "0,-226 -> 0,-226"
- ✔ the minimap shows and the button changes to Hide minimap → "Hide minimap"

![UJ-PIPELINE-015-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-6.png)
![UJ-PIPELINE-015-6-arrange.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-6-arrange.png)
![UJ-PIPELINE-015-6-minimap.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-6-minimap.png)

## Step 7 ✘ ELITEA-2030: add node menu

- ✔ the menu "Select node type" offers Agent, MCP, Printer, Decision, Router, Human-in-the-loop, State modifier, LLM, Toolkit → "Select node type / Agent / Executes tasks using predefined goals, tools, and logic. / Aggregate / Groups and summarizes items into aggregated outputs. / DB / Runs parameterized SQL against a project-governed DB action rule. / Decision / Evaluates conditions and selects the next step. / HTTP Request
- ✘ D8: the menu offers a Code node type (dev has it; NG demo has no code sandbox, #3880) `[D8]` → "Select node type / Agent / Executes tasks using predefined goals, tools, and logic. / Aggregate / Groups and summarizes items into aggregated outputs. / DB / Runs parameterized SQL against a project-governed DB action rule. / Decision / Evaluates conditions and selects the next step. / HTTP Request
- ✔ Escape closes the menu and adds no node → "4 -> 4"

![UJ-PIPELINE-015-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-7.png)
![UJ-PIPELINE-015-7-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-7-menu.png)

## Step 8 ✘ ELITEA-2061: node auto-increment naming

- ✘ D2: the new LLM node is named "LLM 2" (per-type counter with a space, as on dev) `[D2]` → "End, LLM_1, Mid_1, Printer_1, LLM_2"
- ✘ D2: the new Printer node is named "Printer 2" (space, not underscore; Code is not offered on this NG deployment) `[D2]` → "End, LLM_1, Mid_1, Printer_1, LLM_2, Printer_2"

![UJ-PIPELINE-015-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-8.png)
![UJ-PIPELINE-015-8-llm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-8-llm.png)

## Step 9 ✔ ELITEA-2060: delete via the panel footer

- ✔ a confirmation dialog names the node → "Delete node? Are you sure to delete this node Printer_2? Cancel Remove"
- ✔ the node is removed from the canvas → "End, LLM_1, Mid_1, Printer_1, LLM_2"
- ✔ Save becomes enabled → "true"

![UJ-PIPELINE-015-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-9.png)
![UJ-PIPELINE-015-9-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-9-dialog.png)

## Step 10 ✔ ELITEA-2018: delete a node (Mid_1 stands for the Code node, see rerun-notes) with the Delete key, save, reload

- ✔ the Delete key asks for confirmation naming Mid_1 → "Delete node? Are you sure to delete the selected node Mid_1? Cancel Remove"
- ✔ Mid_1 is gone and its two edges with it → "End,LLM_1,Mid_1,Printer_1 -> End,LLM_1,Printer_1; edges 3 -> 1"
- ✔ after Save and reload Mid_1 stays deleted → "End, LLM_1, Printer_1"
- ✔ LLM_1 now continues to End → "Edge from LLM_1 to END | Edge from Printer_1 to END"

![UJ-PIPELINE-015-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-10.png)
![UJ-PIPELINE-015-10-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-10-dialog.png)

## Step 11 ✔ ELITEA-2031: create an edge by dragging handles

- ✔ start: LLM_1 has an edge to Mid_1 → "Edge from LLM_1 to Mid_1 | Edge from Mid_1 to Printer_1 | Edge from Printer_1 to END"
- ✔ an edge Printer_2 -> LLM_1 appears → "Edge from LLM_1 to Mid_1 | Edge from Mid_1 to Printer_1 | Edge from Printer_1 to END | Edge from Printer_2 to LLM_1"
- ✔ Save becomes enabled → "true"
- ✔ the edge persists after Save and reload → "Edge from LLM_1 to Mid_1 | Edge from Mid_1 to Printer_1 | Edge from Printer_1 to END | Edge from Printer_2 to LLM_1"

![UJ-PIPELINE-015-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-11.png)
![UJ-PIPELINE-015-11-dragged.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-11-dragged.png)

## Step 12 ✔ ELITEA-2032: delete an edge

- ✔ clicking the edge selects it → "1"
- ✔ a confirmation dialog opens → "Delete node? Are you sure to delete the selected edge ? Cancel Remove"
- ✔ the edge is removed, the nodes stay → "4 -> 3; End,LLM_1,Mid_1,Printer_1,Printer_2"
- ✔ Save becomes enabled → "true"
- ✔ after reload the deleted edge is gone → "Edge from LLM_1 to Mid_1 | Edge from Mid_1 to Printer_1 | Edge from Printer_1 to END | Edge from Printer_2 to END"

![UJ-PIPELINE-015-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-12.png)
![UJ-PIPELINE-015-12-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-12-dialog.png)

## Step 13 ✘ ELITEA-4719 (steps 1-7): duplicate an MCP node

- ✘ D1: the MCP picker lists the project MCP toolkit without attaching it first (dev) `[D1]` → ""
- ✔ an MCP node with tool hf_whoami exists → "End, LLM_1, Printer_1, MCP_1"
- ✘ spec ran to the end (no exception) → "locator.click: Timeout 30000ms exceeded."
- error: locator.click: Timeout 30000ms exceeded.

![UJ-PIPELINE-015-13-error.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-13-error.png)

