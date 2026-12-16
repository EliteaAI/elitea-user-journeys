# UJ-PIPELINE-015 — Find pipelines on the dashboard and edit nodes and edges on the canvas: latest run

**FAIL** · run `12151612` · published 2026-12-15 12:45 UTC · bhargavipatel22 · round · demo.elitea.ai 20 · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-PIPELINE-015](../../journeys/pipeline/UJ-PIPELINE-015-dashboard-canvas-operations.md) · spec: [UJ-PIPELINE-015-dashboard-canvas-operations.js](../../specs/pipeline/journeys/UJ-PIPELINE-015-dashboard-canvas-operations.js) · report: [2026-12-14-bhargavipatel22.md](../../reports/pipeline/2026-12-14-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-015.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-015-FAIL.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-FAIL.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D3** reproduced · **D7** reproduced

## Step 0 ✔ Seed fixtures (API)

- ℹ MCP toolkit fixture found → true

![UJ-PIPELINE-015-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-0.png)

## Step 1 ✔ ELITEA-2023 / 0855: dashboard search

- ✔ the dashboard lists pipelines (0855) → "40"
- ✔ searching the run stamp lists the 5 fixtures of this run → "QA5-J15-edge-12151612, QA5-J15-canvas-12151612, QA5-J15-pin-12151612, QA5-J15-tag2-12151612, QA5-J15-tag1-12151612"
- ✔ the search shows only the matching pipelines (tag1, tag2), not canvas / edge / pin → "QA5-J15-tag2-12151612, QA5-J15-tag1-12151612"
- ✔ a query with no match lists none of the fixtures and says so → "P\nProject:\nPrivate\nChats\nToday\nSchedule: QA5-j11-opts-12151608\nFinished, unread\nSchedule: QA5-pj12-sched-12151512\nFinished, unread\nSchedule: QA5-j11-print-12151608\nFinished, unread\nSchedule: QA5-pj12-"
- ✔ clearing the nonsense query restores the list (the fixtures are back) → "QA5-J15-edge-12151612, QA5-J15-canvas-12151612, QA5-J15-pin-12151612, QA5-J15-tag2-12151612, QA5-J15-tag1-12151612"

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

- ✔ tag smoke: only tag1 → "QA5-J15-tag1-12151612"
- ✔ tag regression: tag1 and tag2 → "QA5-J15-tag2-12151612, QA5-J15-tag1-12151612"
- ✔ clearing the tag filter restores the list → "QA5-J15-edge-12151612, QA5-J15-canvas-12151612, QA5-J15-pin-12151612, QA5-J15-tag2-12151612, QA5-J15-tag1-12151612"

![UJ-PIPELINE-015-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-3.png)
![UJ-PIPELINE-015-3-regression.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-3-regression.png)
![UJ-PIPELINE-015-3-smoke.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-3-smoke.png)

## Step 4 ✘ ELITEA-2025: pin to top

- ✔ precondition: the pin fixture is not first in the list → "index 4"
- ✘ D3: the pinned pipeline moves to the top of the list `[D3]` → "index 4 -> 4"
- ✔ the card now offers Unpin → "QA5-J15-pin-12151612"
- ✔ unpinned: the card is back at its original position → "4 -> 4"

![UJ-PIPELINE-015-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-4.png)
![UJ-PIPELINE-015-4-pinned.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-4-pinned.png)

## Step 5 ✘ ELITEA-2049: three-dot menu

- ✘ the menu offers Export, Fork and Share (link) → ""
- ✘ D7: the menu offers Pin to top and Run History (dev has both) `[D7]` → ""
- ✘ D7: the menu offers Set as default (dev has it) `[D7]` → ""
- ✘ Share copies the link: toast "The link has been copied to the clipboard." → "false"

![UJ-PIPELINE-015-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-5.png)
![UJ-PIPELINE-015-5-copied.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-5-copied.png)
![UJ-PIPELINE-015-5-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-5-menu.png)

## Step 6 ✘ ELITEA-2057: canvas control panel

- ✔ Zoom in enlarges and Zoom out shrinks the canvas → "0.232558 -> 0.27907 -> 0.193798"
- ✔ after Lock the control reads "Unlock canvas" → "Unlock canvas"
- ✔ locked: a node cannot be dragged → "0,-85 -> 0,-85"
- ✔ locked: zoom still works → "0.232558 -> 0.27907"
- ✔ unlocked: the node can be dragged → "0,-85 -> -203,-1877"
- ✔ Auto-arrange offers top to bottom and left to right → "Arrange top to bottom / Arrange left to right"
- ✘ re-picking top to bottom restores the dragged node → "0,-85 -> 0,-86"
- ✔ the minimap shows and the button changes to Hide minimap → "Hide minimap"
- ✘ spec ran to the end (no exception) → "locator.click: Timeout 30000ms exceeded."
- error: locator.click: Timeout 30000ms exceeded.

![UJ-PIPELINE-015-6-arrange.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-6-arrange.png)
![UJ-PIPELINE-015-6-error.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-6-error.png)
![UJ-PIPELINE-015-6-minimap.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-015-6-minimap.png)

