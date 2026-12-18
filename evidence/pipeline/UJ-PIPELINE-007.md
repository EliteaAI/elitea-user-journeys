# UJ-PIPELINE-007 — Call a toolkit or an MCP tool from a pipeline node and map its inputs: latest run

**KNOWN** · run `12172302` · published 2026-12-18 09:25 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL · run KNOWN** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-PIPELINE-007](../../journeys/pipeline/UJ-PIPELINE-007-toolkit-mcp-node.md) · spec: [UJ-PIPELINE-007-toolkit-mcp-node.js](../../specs/pipeline/journeys/UJ-PIPELINE-007-toolkit-mcp-node.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-007.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-007-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** not reproduced · **D2** reproduced · **D3** reproduced · **D4** not reproduced · **D5** not reproduced · **D6** reproduced

## Step 0 ✔ Seed fixtures (API)

- ℹ MCP toolkit fixture found → true
- ✔ the MCP fixture QA5-J7-hf-mcp-ui exists in the project → "QA5-J7-hf-mcp-ui"

![UJ-PIPELINE-007-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-0.png)

## Step 1 ✔ ELITEA-2010: add a Toolkit node, pick the toolkit, tool and mapping, save

- ✔ D1: the Toolkit node picker lists the project toolkit although it is not attached under TOOLS, as on dev `[D1]` → "Create new\nQA5-J7-art2-12172302\nQA5 J7 fixture\nQA5-J7-art-12172302\nQA5 J7 fixture\nQA5-J7-art2-12172254\nQA5 J7 fixture\nQA5-J7-art-12172254\nQA5 J7 fixture\nQA5-J7-art2-12172247\nQA5 J7 fixture\nQA5-J7-art-12172247\nQA5 J7 fixture\nQA5-j15-tk-12161227\nQA5-j15-tk-12161226\nQA5-j15-tk-12161224\
- ✔ the mapping shows the QUERY parameter of search_index → "P\nProject:\nPrivate\nChats\nToday\nSchedule: QA5-pj12-sched-12151512\nFinished, unread\nSchedule: QA5-pj12-sched-12151512\nFinished, unread\nSchedule: QA5-pj12-sched-12151512\nFinished, unread\nSchedule: QA5-pj"
- ✔ the pipeline saves (no "cannot be saved" banner) → "banner"
- ✔ after reload the node panel shows the toolkit and the tool search_index → "Toolkit\nProvides access to a set of tools or actions.\nName *\n​\nBASIC\nToolkit\nQA5-J7-art-12172302\nTool\nTool\nsearch_index\nQUERY\nType\nFixed\nValue\nADVANCED\nMake Entrypoint"
- ✔ D5: the TOOLS entry shows "Used by" the Toolkit node, as on dev `[D5]` → "TOOLS\nQA5-J7-art-12172302\nShow tools\nUsed by\nToolkit_1\n"

![UJ-PIPELINE-007-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-1.png)
![UJ-PIPELINE-007-1-persisted.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-1-persisted.png)
![UJ-PIPELINE-007-1-picker.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-1-picker.png)
![UJ-PIPELINE-007-1-tool.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-1-tool.png)

## Step 2 ✔ ELITEA-0792: choosing remove_index populates the INDEX NAME mapping and it persists

- ✔ INDEX NAME appears in the node panel mapping → "Toolkit\nProvides access to a set of tools or actions.\nName *\n​\nBASIC\nToolkit\nQA5-J7-art-12172302\nTool\nTool\nremove_index\nADVANCED\nINDEX NAME\nType\nFixed\nValue\nInput\nInput\nNone\nOutput\nOutput\nNone\nInterrupt before\nInterrupt after\nStructured output\nSettings\nMake Entrypoint"
- ✔ after save and reload the panel shows remove_index → "Toolkit\nProvides access to a set of tools or actions.\nName *\n​\nBASIC\nToolkit\nQA5-J7-art-12172302\nTool\nTool\nremove_index\nADVANCED\nMake Entrypoint"

![UJ-PIPELINE-007-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-2.png)
![UJ-PIPELINE-007-2-mapping.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-2-mapping.png)

## Step 3 ✔ ELITEA-0794: switch the node to another toolkit; the tool resets and the old toolkit leaves TOOLS

- ✔ the Tool field is empty after switching toolkit → "Toolkit\nProvides access to a set of tools or actions.\nName *\n​\nThis node stops the pipeline from running\ntool: required by a toolkit node, and currently empty — pick a toolkit and an action.\nBASIC\nToolkit\nQA5-J7-art2-12172302\nTool\nTool\nNone\nADVANCED\nMake Entrypoint"
- ✔ D4: the old toolkit is auto-detached from TOOLS after the switch, as on dev `[D4]` → "TOOLS\nQA5-J7-art2-12172302\nShow tools\nUsed by\nToolkit_1\n"

![UJ-PIPELINE-007-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-3.png)
![UJ-PIPELINE-007-3-switched.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-3-switched.png)
![UJ-PIPELINE-007-3-tools.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-3-tools.png)

## Step 4 ✔ ELITEA-0799: clear the tool selection and choose a tool again; the new value saves

- ✔ the pipeline saved with the re-added tool (panel shows remove_index) → "Toolkit\nProvides access to a set of tools or actions.\nName *\n​\nBASIC\nToolkit\nQA5-J7-art2-12172302\nTool\nTool\nremove_index\nADVANCED\nMake Entrypoint"

![UJ-PIPELINE-007-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-4.png)
![UJ-PIPELINE-007-4-readded.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-4-readded.png)

## Step 5 ✘ ELITEA-0790 / 0788: clear the toolkit; Save works, the node is "Not configured", the YAML is clean

- ✔ D2: after the clear, the pipeline can still be saved (no "cannot be saved" banner), as on dev `[D2]` → "ok"
- ✘ D2: Save is enabled after the clear `[D2]` → "Save"
- ✘ D2: after reload the node has no toolkit (Not configured) `[D2]` → "Toolkit\nProvides access to a set of tools or actions.\nName *\n​\nBASIC\nToolkit\nQA5-J7-art2-12172302\nTool\nTool\nremove_index\nADVANCED\nMake Entrypoint"
- ✘ D2: the toolkit left the TOOLS section `[D2]` → "TOOLS\nQA5-J7-art2-12172302\nShow tools\nUsed by\nToolkit_1\n"

![UJ-PIPELINE-007-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-5.png)
![UJ-PIPELINE-007-5-cleared.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-5-cleared.png)
![UJ-PIPELINE-007-5-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-5-reload.png)

## Step 6 ✘ ELITEA-2037: MCP node: pick the MCP and a tool, map the parameter, run

- ✔ the MCP picker lists the project MCP → "Create new\nQA5-J7-hf-mcp-ui"
- ✘ D3: the mapping lists REPO IDS (required) for hub_repo_details, as on dev `[D3]` → "MCP\nConnects to external data or services via MCP protocol.\nName *\n​\nBASIC\nMCP\nQA5-J7-hf-mcp-ui\nThe QA5-J7-hf-mcp-ui server is disconnected. Log in to use it.\nTool\nTool\nhub_repo_details\nADVANCED\nMake Entrypoint"
- ✔ the MCP is listed under TOOLS → "TOOLS\nQA5-J7-art2-12172302\nShow tools\nUsed by\nToolkit_1\nQA5-J7-hf-mcp-ui\nShow tools\nUsed by\nMCP_1\n"
- ✔ D5: the TOOLS entry shows "Used by" the MCP node, as on dev `[D5]` → "TOOLS\nQA5-J7-art2-12172302\nShow tools\nUsed by\nToolkit_1\nQA5-J7-hf-mcp-ui\nShow tools\nUsed by\nMCP_1\n"

![UJ-PIPELINE-007-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-6.png)
![UJ-PIPELINE-007-6-mcp-tool.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-6-mcp-tool.png)

## Step 7 ✘ ELITEA-2065: clear the MCP on the node; the MCP card leaves TOOLS after Save and reload

- ✔ D2: after the clear, the pipeline can be saved, as on dev `[D2]` → "ok"
- ✘ D2: the MCP card is gone from TOOLS after save and reload `[D2]` → "TOOLS\nQA5-J7-art2-12172302\nShow tools\nUsed by\nToolkit_1\nQA5-J7-hf-mcp-ui\nShow tools\nUsed by\nMCP_1\n"

![UJ-PIPELINE-007-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-7.png)
![UJ-PIPELINE-007-7-cleared.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-7-cleared.png)
![UJ-PIPELINE-007-7-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-7-reload.png)

## Step 8 ✔ ELITEA-4718: TOOLS is read-only; second node shares one entry; Agent node picker

- ✔ D1: TOOLS shows "Tools you select in nodes will appear here." `[D1]` → "TOOLS\nTools you select in nodes will appear here.\n"
- ✔ D1: there are no + Toolkit / + MCP / + Agent / + Pipeline buttons `[D1]` → "TOOLS\nTools you select in nodes will appear here.\n"
- ✔ D5: the TOOLS entry shows "Used by" the first Toolkit node `[D5]` → "TOOLS\nQA5-J7-art-12172302\nShow tools\nUsed by\nToolkit_1\n"
- ✔ the picker marks the toolkit already used as "In use" → "Create new\nQA5-J7-art-12172302\nIn use\nQA5-J7-art2-12172302\nQA5 J7 fixture\nQA5-J7-art2-12172254\nQA5 J7 fixture\nQA5-J7-art-12172254\nQA5 J7 fixture\nQA5-J7-art2-12172247\nQA5 J7 fixture\nQA5-J7-art-12172247"
- ✔ the toolkit stays ONE entry in TOOLS → "TOOLS\nQA5-J7-art-12172302\nShow tools\nUsed by\nToolkit_1\nToolkit_2\n"
- ✔ D5: the entry shows "Used by" both nodes `[D5]` → "TOOLS\nQA5-J7-art-12172302\nShow tools\nUsed by\nToolkit_1\nToolkit_2\n"

![UJ-PIPELINE-007-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-8.png)
![UJ-PIPELINE-007-8-one-node.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-8-one-node.png)
![UJ-PIPELINE-007-8-tools-empty.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-8-tools-empty.png)
![UJ-PIPELINE-007-8-two-nodes.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-8-two-nodes.png)

## Step 9 ✘ ELITEA-4718: clear the toolkit on both nodes; the entry leaves TOOLS

- ✘ D2: after clearing both nodes the toolkit entry leaves TOOLS, as on dev `[D2]` → "TOOLS\nQA5-J7-art-12172302\nShow tools\nNot used by any node\n"

![UJ-PIPELINE-007-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-9.png)
![UJ-PIPELINE-007-9-both-cleared.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-9-both-cleared.png)

## Step 10 ✘ ELITEA-4718: Discard drops the unsaved changes and stays in the editor

- ✘ D6: Discard stays in the editor (URL is still the pipeline) `[D6]` → "https://demo.elitea.ai/app/pipelines/all"

![UJ-PIPELINE-007-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-10.png)
![UJ-PIPELINE-007-10-after-discard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-10-after-discard.png)
![UJ-PIPELINE-007-10-unsaved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-10-unsaved.png)

## Step 11 ✔ ELITEA-4718: the Agent node picker lists the project agent although it is not attached

- ✔ D1: the Agent node picker lists the project agent (and pipelines) although unattached, as on dev `[D1]` → "Create new agent\nCreate new pipeline\nAGENTS\nQA5-J7-agent-12172302\nQA5 J7 fixture\nQA5-J7-agent-12172254\nQA5 J7 fixture\nQA5-J7-agent-12172247\nQA5 J7 fixture\nQA5-J11-agent-multi-12161717\nQA5 J11 agent with two OAuth MCPs\nQA5-J11-agent-one-12161717\nQA5 J11 agent with one OAuth MCP\nQA5-J11-

![UJ-PIPELINE-007-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-11.png)
![UJ-PIPELINE-007-11-agent-picker.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-007-11-agent-picker.png)

