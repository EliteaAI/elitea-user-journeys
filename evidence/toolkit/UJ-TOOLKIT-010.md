# UJ-TOOLKIT-010 — Automate with a toolkit in a pipeline: latest run

**Corresponds to Old app** · run `12141758` · published 2026-12-14 14:32 UTC · SamvelSimonyan · round · demo.elitea.ai 16 · journey verdict **PASS** · old app **WORKS** · priority 2

Journey: [UJ-TOOLKIT-010](../../journeys/toolkit/UJ-TOOLKIT-010-pipeline-toolkit.md) · spec: [UJ-TOOLKIT-010-pipeline-toolkit.js](../../specs/toolkit/journeys/UJ-TOOLKIT-010-pipeline-toolkit.js) · report: [2026-12-11-SamvelSimonyan.md](../../reports/toolkit/2026-12-11-SamvelSimonyan.md) · [history](../../history/toolkit/UJ-TOOLKIT-010.md) · all files: Release [`evidence-toolkit`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-toolkit)

🎬 **Video of the whole run:** [UJ-TOOLKIT-010-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed (API): credential, GitHub toolkit (read_file), pipeline with a toolkit node mapped from state

- ✔ credential, toolkit and pipeline exist → "201,201,201"

![UJ-TOOLKIT-010-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-0.png)

## Step 1 ✔ Pipeline → TOOLS → + Toolkit → pick the toolkit → Save

- ✔ the toolkit card is in the pipeline's TOOLS and stored on the version → "qa5-tk-j10-12141758"

![UJ-TOOLKIT-010-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-1.png)
![UJ-TOOLKIT-010-1-attached.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-1-attached.png)

## Step 2 ✔ Open the pipeline: the toolkit node shows its toolkit and tool; its input mapping is file_path from state

- ℹ node card text → "Read_marker Toolkit Entrypoint"
- ✔ the node editor reports no error for the node → "no error"
- ✔ the node editor shows the toolkit and the read_file tool → "l GPT-5.6-Terra Step limit TOOLS Toolkit MCP Agent Pipeline qa5-tk-j10-12141758 Show tools INTERNAL TOOLS Attachments TRIGGERS & SCHEDULES An external system c"
- ℹ node panel text → "Read_marker Toolkit Entrypoint Toolkit Provides access to a set of tools or actions. Name * ​ Trigger Chat Message BASIC Toolkit qa5-tk-j10-12141758 Tool read_file INPUT MAPPING (REQUIRED 1) FILE PATH Type Variable Select one option file_path INPUT MAPPING (OPTIONAL 4) ADVANCED Entrypoint Clear Tes
- ✔ the node editor maps File Path from the state variable file_path → "5-tk-j10-12141758 Tool read_file INPUT MAPPING (REQUIRED 1) FILE PATH Type Variable Select one option file_path INPUT MAPPING (OPTIONAL 4) ADVANCED Entrypoint Clear Test Hello, Samvel! What"

![UJ-TOOLKIT-010-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-2.png)
![UJ-TOOLKIT-010-2-flow.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-2-flow.png)
![UJ-TOOLKIT-010-2-node.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-2-node.png)

## Step 3 ✔ Run from chat: the node calls read_file and the reply carries the marker

- ✔ the run's output shows "QA5-TK-4101" → "QA5 toolkit journeys\n\nMarker: QA5-TK-4101\n\nThis file is read by the Elitea NG toolkit user journeys (UJ-TOOLKIT-*). Do not edit."
- ℹ tool call line in the reply → "(none)"

![UJ-TOOLKIT-010-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-3.png)
![UJ-TOOLKIT-010-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-3-reply.png)

## Step 4 ✔ Change the node's tool in the editor: the old input mapping is reset

- ℹ tool picker in the node editor → "read_file"
- ✔ with list_branches_in_repo the read_file mapping (File Path variable file_path) is gone → "BASIC Toolkit qa5-tk-j10-12141758 Tool list_branches_in_repo INPUT MAPPING (OPTIONAL 1) MAX COUNT Type Fixed Value "
- ✔ back on read_file, File Path is offered again without the old variable mapping → "BASIC Toolkit qa5-tk-j10-12141758 Tool read_file INPUT MAPPING (REQUIRED 1) INPUT MAPPING (OPTIONAL 4) START LINE Type Fixed Value REPO NAME Type Fixed Value END LINE Type Fixed Value BRANCH Type Fixed Value "
- ℹ fixtures kept (test data, per the QA) → {"toolkit": "110", "credential": "151", "pipeline": "53", "chat": "114"}

![UJ-TOOLKIT-010-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-4.png)
![UJ-TOOLKIT-010-4-back.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-4-back.png)
![UJ-TOOLKIT-010-4-tool-changed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-4-tool-changed.png)

