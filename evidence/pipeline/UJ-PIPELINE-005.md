# UJ-PIPELINE-005 — Call a sub-agent or sub-pipeline (Agent node): latest run

**KNOWN** · run `12180136` · published 2026-12-18 09:25 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL · last full run KNOWN, run 17 crashed (5 rows MANUAL)** · old app **WORKS** · priority 1

Journey: [UJ-PIPELINE-005](../../journeys/pipeline/UJ-PIPELINE-005-agent-node.md) · spec: [UJ-PIPELINE-005-agent-node.js](../../specs/pipeline/journeys/UJ-PIPELINE-005-agent-node.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-005.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-005-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** not reproduced · **D2** reproduced · **D3** not reproduced · **D4** not reproduced · **D5** reproduced · **D7** not reproduced

## Step 0 ✔ Seed fixtures (API)


![UJ-PIPELINE-005-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-0.png)

## Step 1 ✘ Parent A: the node picker before and after attaching the sub-agent under TOOLS (D1 known gap)

- ✔ D1 (known gap, other journey): the node picker offers the unattached sub-agent, as on dev `[D1]` → "Create new agent\nCreate new pipeline\nAGENTS\nQA5-pj5-subagent-12180136\nIn use\nQA5-pj5-ng-T1-12180136\nQA5 UJ-PIPELINE-005 nesting chain\nQA5-pj5-ng-T2-12180136\nQA5 UJ-PIPELINE-005 nesting chain\nQA5-pj5-ng-T3-12180136\nQA5 UJ-PIPELINE-005 nesting chain\nQA5-pj5-ng-T4-12180136\nQA5 UJ-PIPELINE-
- ✔ D4: the picked child is bound at once and listed under TOOLS before Save, as on dev `[D4]` → "TOOLS\nQA5-pj5-subagent-12180136\nbase\nUsed by\nAskAgent\nINTERNAL TOOLS\nAttachments"
- ✘ D5: Save after picking a child in the node picker succeeds (no "Failed to add ..." alert), as on dev `[D5]` → ["Failed to add agent \"QA5-pj5-subagent-12180136\": Invalid project, application, or version identifier for application relation"]
- ✔ the sub-agent is listed under TOOLS (parent A, linked by API fixture) → "TOOLS\nQA5-pj5-subagent-12180136\nbase\nUsed by\nAskAgent\nINTERNAL TOOLS\nAttachments"
- ✔ after picking, the node picker lists the sub-agent → "Create new agent\nCreate new pipeline\nAGENTS\nQA5-pj5-subagent-12180136\nIn use\nQA5-pj5-ng-T1-12180136\nQA5 UJ-PIPELINE-005 nesting chain\nQA5-pj5-ng-T2-12180136\nQA5 UJ-PIPELINE-005 nesting chain\nQA5-pj5-ng-T3-12180136\nQA5 UJ-PIPELINE-005 nesting chain\nQA5-pj5-ng-T4-12180136\nQA5 UJ-PIPELINE-
- ✔ the AskAgent node has no validation error → []

![UJ-PIPELINE-005-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-1.png)
![UJ-PIPELINE-005-1-picker-before.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-1-picker-before.png)

## Step 2 ✘ Run parent A: the sub-agent answers with its marker, the task reaches it, and the thinking steps show the delegation

- ✘ reply carries the sub-agent marker `[D5]` → "Elitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\n2 minutes ago"
- ✘ the delegated task reached the sub-agent (code echoed) `[D5]` → "Elitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\n2 minutes ago"
- ℹ no reply carries the marker: thinking steps not read → "Ref: QA5-12180136-AGENT"
- ✘ the thinking steps name the sub-agent step `[D5]` → ""
- ✔ no chat_history is passed to the sub-agent → ""

![UJ-PIPELINE-005-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-2.png)
![UJ-PIPELINE-005-2-thinking.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-2-thinking.png)

## Step 3 ✘ Parent B: attach the sub-pipeline under TOOLS; the node picker lists it and the node is valid

- ✔ D4: the picked child is bound at once and listed under TOOLS before Save, as on dev `[D4]` → "TOOLS\nQA5-pj5-subpipe-12180136\nbase\nUsed by\nAskPipe\nINTERNAL TOOLS\nAttachments"
- ✘ D5: Save after picking a child in the node picker succeeds (no "Failed to add ..." alert), as on dev `[D5]` → ["Failed to add pipeline \"QA5-pj5-subpipe-12180136\": Invalid project, application, or version identifier for application relation"]
- ✔ the sub-pipeline is listed under TOOLS (parent B, linked by API fixture) → "TOOLS\nQA5-pj5-subpipe-12180136\nbase\nUsed by\nAskPipe\nINTERNAL TOOLS\nAttachments"
- ✔ the node picker lists the sub-pipeline → "Create new agent\nCreate new pipeline\nAGENTS\nQA5-pj5-subpipe-12180136\nIn use\nQA5-pj5-ng-T1-12180136\nQA5 UJ-PIPELINE-005 nesting chain\nQA5-pj5-ng-T2-12180136\nQA5 UJ-PIPELINE-005 nesting chain\nQA5-pj5-ng-T3-12180136\nQA5 UJ-PIPELINE-005 nesting chain\nQA5-pj5-ng-T4-12180136\nQA5 UJ-PIPELINE-0
- ✔ the AskPipe node has no validation error → []

![UJ-PIPELINE-005-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-3.png)
![UJ-PIPELINE-005-3-picker.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-3-picker.png)

## Step 4 ✘ Run parent B: the sub-pipeline answers with its marker, the task reaches it, and the thinking steps show the delegation

- ✘ reply carries the sub-pipeline marker `[D5]` → "Elitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\n2 minutes ago"
- ✘ the delegated task reached the sub-pipeline (code echoed) `[D5]` → "Elitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\n2 minutes ago"
- ℹ no reply carries the marker: thinking steps not read → "Ref: QA5-12180136-PIPE"
- ✘ the thinking steps name the sub-pipeline step `[D5]` → ""
- ✔ no chat_history is passed to the sub-pipeline → ""

![UJ-PIPELINE-005-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-4.png)
![UJ-PIPELINE-005-4-thinking.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-4-thinking.png)

## Step 5 ✔ Swarm agent: attaching it under TOOLS is refused with the swarm message and the node picker does not offer it

- ✔ D3 (4828/4829): the node picker lists the Swarm agent greyed out (search by name finds it), as on dev `[D3]` → {"listed": true, "disabled": true, "tip": "The QA5-pj5-swarm-12180136 agent has Swarm Mode enabled and can't be added as a tool. Swarm agents are only supported in direct chat."}
- ✔ D3: the Swarm row carries the exact tooltip (has Swarm Mode enabled ... only supported in direct chat) `[D3]` → {"listed": true, "disabled": true, "tip": "The QA5-pj5-swarm-12180136 agent has Swarm Mode enabled and can't be added as a tool. Swarm agents are only supported in direct chat."}
- ℹ observed on NG vs dev → "dev greys the Swarm row out in the node picker with the tooltip \"The <name> agent has Swarm Mode enabled and can't be added as a tool. Swarm agents are only supported in direct chat.\"; NG shows an alert in TOOLS with \"cannot\" and does not list the row"

![UJ-PIPELINE-005-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-5.png)
![UJ-PIPELINE-005-5-picker-search.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-5-picker-search.png)
![UJ-PIPELINE-005-5-picker.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-5-picker.png)
![UJ-PIPELINE-005-5-search-cleared.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-5-search-cleared.png)

## Step 6 ✘ Nesting depth: a 3-tier agent attaches; a 4-tier agent is disabled with the nesting tooltip (dev) — what NG does

- ✔ the 3-tier agent T2 is selectable in the picker (dev) → {"listed": true, "disabled": false, "tip": ""}
- ✘ D2 (4830/4832; owner: limit now 6 tiers, picker disabled reason still open #3542): the 4-tier agent T1 is greyed out in the node picker with the exact nesting tooltip, as on dev `[D2]` → {"row": {"listed": true, "disabled": false, "tip": ""}, "alerts": []}
- ℹ agent editor of T1 on open: nesting warning text (the 3-level refusal only shows when a link is saved, see diag-j5-t1save) → "(none)"

![UJ-PIPELINE-005-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-6.png)
![UJ-PIPELINE-005-6-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-6-editor.png)
![UJ-PIPELINE-005-6-picker.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-6-picker.png)

## Step 7 ✔ A task input_mapping with chat_history on an Agent node: the editor reports it (EliteaSkills documents it)

- ✔ D7 (was BUG-pj5-4): the editor does not flag or block chat_history on an Agent node, as on dev `[D7]` → []

![UJ-PIPELINE-005-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-7.png)

