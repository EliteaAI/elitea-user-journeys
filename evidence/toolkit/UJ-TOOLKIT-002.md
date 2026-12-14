# UJ-TOOLKIT-002 — Prove a tool works before anyone relies on it: test a read tool, copy the result, find the run in history: latest run

**KNOWN** · run `12141129` · published 2026-12-14 07:33 UTC · SamvelSimonyan · round · demo.elitea.ai 16 · journey verdict **KNOWN (D1)** · old app **WORKS** · priority 1

Journey: [UJ-TOOLKIT-002](../../journeys/toolkit/UJ-TOOLKIT-002-prove-tool.md) · spec: [UJ-TOOLKIT-002-prove-tool.js](../../specs/toolkit/journeys/UJ-TOOLKIT-002-prove-tool.js) · report: [2026-12-11-SamvelSimonyan.md](../../reports/toolkit/2026-12-11-SamvelSimonyan.md) · [history](../../history/toolkit/UJ-TOOLKIT-002.md) · all files: Release [`evidence-toolkit`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-toolkit)

🎬 **Video of the whole run:** [UJ-TOOLKIT-002-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-002-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Seed (API): GitHub credential from the project secret + toolkit with Read file and List branches


![UJ-TOOLKIT-002-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-002-0.png)

## Step 1 ✔ Open the toolkit: the Test pane offers its tools

- ✔ the tool picker lists Read file and List branches in repo → "List branches in repo · Read file"

![UJ-TOOLKIT-002-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-002-1.png)
![UJ-TOOLKIT-002-1-tools.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-002-1-tools.png)

## Step 2 ✔ Read file, File Path = marker file, Run: the marker comes back

- ✔ the result shows "Marker: QA5-TK-4101" → "The tool ran and returned:\n# QA5 toolkit journeys\n\nMarker: QA5-TK-4101\n\nThis file is read by the Elitea NG toolkit user journeys (UJ-TOOLKIT-*). Do not edit.\n"

![UJ-TOOLKIT-002-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-002-2.png)
![UJ-TOOLKIT-002-2-result.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-002-2-result.png)

## Step 3 ✘ Copy the result

- ✘ a copy control is offered on the result (old app: Copy markdown / Copy text) `[D1]` → "copy controls in the Test pane: 0"

![UJ-TOOLKIT-002-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-002-3.png)
![UJ-TOOLKIT-002-3-copy.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-002-3-copy.png)

## Step 4 ✔ Run a second tool: List branches in repo returns main

- ✔ the result lists the main branch → "The tool ran and returned:\n[\n  {\n    \"name\": \"SamvelSimonyan-patch-1\",\n    \"protected\": false\n  },\n  {\n    \"name\": \"add_test_cases_v1\",\n    \"protected\": false\n  },\n  {\n    \"name\": \"add-random-float-script\",\n    \"protected\": false\n  },\n  {\n    \"name\": \"add-simple-

![UJ-TOOLKIT-002-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-002-4.png)
![UJ-TOOLKIT-002-4-branches.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-002-4-branches.png)

## Step 5 ✔ Open Run history

- ✔ the Run history panel opens → "0 rows"
- ℹ Test-pane runs listed in Run history (old app: yes; new docs: Test runs are not kept, history = conversations only) → {"rows": [], "test_runs_listed": false}
- ℹ cleanup toolkit → 204
- ℹ cleanup credential → 204

![UJ-TOOLKIT-002-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-002-5.png)
![UJ-TOOLKIT-002-5-history.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-002-5-history.png)

