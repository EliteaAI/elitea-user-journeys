---
id: "UJ-TOOLKIT-010"
title: "Automate with a toolkit in a pipeline"
priority: "2"
area: "toolkit"
feature: "toolkits"
round_journey: "J10"
spec: "specs/toolkit/journeys/UJ-TOOLKIT-010-pipeline-toolkit.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "`test_pipeline_toolkit_node_config_and_input_mapping.py`, ELITEA-0701/0721"
written: "2026-12-11 SamvelSimonyan"
report: "reports/toolkit/2026-12-11-SamvelSimonyan.md"
---

# UJ-TOOLKIT-010 — Automate with a toolkit in a pipeline

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Automate with a toolkit in a pipeline: a toolkit node calls read_file with File Path mapped from a state variable; the run's output carries the marker; changing the node's tool resets its input mapping |
| Old app path | pipeline → Flow → toolkit node (Toolkit, Tool, Input mapping Variable/Fixed); Tools → + Toolkit; Test Pipeline |
| Old TMS / auto cases | `test_pipeline_toolkit_node_config_and_input_mapping.py`, ELITEA-0701/0721 |
| NG app equivalent | pipeline editor `agent-add-toolkit-button`, node panel Toolkit / Tool / INPUT MAPPING; `chat-with-pipeline-button` |
| Spec | [`UJ-TOOLKIT-010-pipeline-toolkit.js`](../../specs/toolkit/journeys/UJ-TOOLKIT-010-pipeline-toolkit.js) · `./run.sh UJ-TOOLKIT-010` from `specs/toolkit/` |
| Evidence (latest run) | [UJ-TOOLKIT-010 evidence](../../evidence/toolkit/UJ-TOOLKIT-010.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/toolkit.md) |

Plan deviation: the plan's second node (`index_data`/`search_index`) is not in the spec; index search is covered by J7/J8 (Run tab and agent chat). A pipeline node with a search tool is left for a later round.

| Step | Action (UI) | Old app — observed / reference | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): credential (project secret), GitHub toolkit (`read_file`, `list_branches_in_repo`), pipeline with the YAML of the old node (node id `Read_marker`) | pipeline 486 | fixtures exist | [j10-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-0.png) |
| 1 | Pipeline → TOOLS → **+ Toolkit** → pick the toolkit → Save | toolkit card under TOOLS, "Used by Read marker" | the card is in TOOLS and stored on the version | [j10-1-attached.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-1-attached.png) |
| 2 | Open the node | Toolkit, Tool `read_file`, File Path Variable `file_path` | the panel shows the toolkit, `read_file` and File Path → Variable `file_path`; no node error | [j10-2-flow.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-2-flow.png), [j10-2-node.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-2-node.png) |
| 3 | Chat with the pipeline → "run" | "Marker: QA5-TK-4101" | the reply carries `Marker: QA5-TK-4101` | [j10-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-3-reply.png) |
| 4 | Node → Tool → `list_branches_in_repo`, then back to `read_file`; discard | mapping dropped; back: empty File Path | no File Path mapping with the 2nd tool; back on read_file the File Path input is required again, without the old variable | [j10-4-tool-changed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-4-tool-changed.png), [j10-4-back.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-010-4-back.png) |
