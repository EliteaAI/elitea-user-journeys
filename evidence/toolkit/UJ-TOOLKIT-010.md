# UJ-TOOLKIT-010 — Automate with a toolkit in a pipeline: latest run

**Corresponds to Old app** · run `12211229` · published 2026-12-22 12:35 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PASS** · old app **WORKS** · priority 2

Journey: [UJ-TOOLKIT-010](../../journeys/toolkit/UJ-TOOLKIT-010-pipeline-toolkit.md) · spec: [UJ-TOOLKIT-010-pipeline-toolkit.js](../../specs/toolkit/journeys/UJ-TOOLKIT-010-pipeline-toolkit.js) · report: [2026-12-22-1235-dzianisslava-rerun.md](../../reports/toolkit/2026-12-22-1235-dzianisslava-rerun.md) · [history](../../history/toolkit/UJ-TOOLKIT-010.md) · all files: Release [`evidence-toolkit`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-toolkit)

🎬 **Video of the whole run:** [UJ-TOOLKIT-010-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed (API): credential, GitHub toolkit (read_file), pipeline with a toolkit node mapped from state

- ✔ credential, toolkit and pipeline exist → "201,201,201"

![UJ-TOOLKIT-010-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-0.png)

## Step 1 ✔ Pipeline → TOOLS → + Toolkit → pick the toolkit → Save

- ℹ attach the toolkit to the pipeline (API) → 201
- ℹ "+ Toolkit" button under TOOLS (removed in the new app) → false
- ✔ the toolkit card is in the pipeline's TOOLS ("Used by Read_marker") and stored on the version → " Enable MCP access Tags TOOLS qa5-tk-j10-12211229 Show tools Used by Read_marker INTERNAL TOOLS Attachments W | version tools: qa5-tk-j10-12211229"

![UJ-TOOLKIT-010-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-1.png)
![UJ-TOOLKIT-010-1-attached.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-1-attached.png)

## Step 2 ✔ Open the pipeline: the toolkit node shows its toolkit and tool; its input mapping is file_path from state

- ℹ node card text → "Read_marker Toolkit Entrypoint qa5-tk-j10-12211229 › read_file Params 1/1 set Input Output"
- ✔ the node editor reports no error for the node → "no error"
- ✔ the node editor shows the toolkit and the read_file tool → "Node Test Pipeline State End Read_marker Toolkit Entrypoint qa5-tk-j10-12211229 › read_file Params 1/1 set Input Output Toolkit Provides access to a set of too"
- ℹ node panel text → "Read_marker Toolkit Entrypoint qa5-tk-j10-12211229 › read_file Params 1/1 set Input Output Toolkit Provides access to a set of tools or actions. Name * ​ Trigger Chat Message BASIC Toolkit qa5-tk-j10-12211229 Tool Tool read_file FILE PATH Type Variable Select one option file_path ADVANCED Entrypoin
- ✔ the node editor maps File Path from the state variable file_path → "ssage BASIC Toolkit qa5-tk-j10-12211229 Tool Tool read_file FILE PATH Type Variable Select one option file_path ADVANCED Entrypoint"

![UJ-TOOLKIT-010-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-2.png)
![UJ-TOOLKIT-010-2-flow.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-2-flow.png)
![UJ-TOOLKIT-010-2-node.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-2-node.png)

## Step 3 ✔ Run from chat: the node calls read_file and the reply carries the marker

- ✔ the run's output shows "QA5-TK-4101" → "Marker: QA5-TK-4101"
- ℹ tool call line in the reply → "(none)"

![UJ-TOOLKIT-010-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-3.png)
![UJ-TOOLKIT-010-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-3-reply.png)

## Step 4 ✔ Change the node's tool in the editor: the old input mapping is reset

- ℹ tool picker in the node editor → "read_file"
- ✔ with list_branches_in_repo the read_file mapping (File Path variable file_path) is gone → "BASIC Toolkit qa5-tk-j10-12211229 Tool Tool list_branches_in_repo "
- ✔ back on read_file, File Path is offered again without the old variable mapping → "BASIC Toolkit qa5-tk-j10-12211229 Tool Tool read_file FILE PATH Type Fixed Value "
- ℹ fixtures kept (test data, per the QA) → {"toolkit": "274", "credential": "42", "pipeline": "265", "chat": "343"}

![UJ-TOOLKIT-010-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-4.png)
![UJ-TOOLKIT-010-4-back.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-4-back.png)
![UJ-TOOLKIT-010-4-tool-changed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-4-tool-changed.png)

