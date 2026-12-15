# UJ-PIPELINE-005 — Call a sub-agent or sub-pipeline (Agent node): latest run

**KNOWN** · run `12101148` · published 2026-12-10 15:10 UTC · bhargavipatel22 · round · demo.elitea.ai 20 · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-PIPELINE-005](../../journeys/pipeline/UJ-PIPELINE-005-agent-node.md) · spec: [UJ-PIPELINE-005-agent-node.js](../../specs/pipeline/journeys/UJ-PIPELINE-005-agent-node.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-005.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-005-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced

## Step 0 ✔ Seed fixtures (API)


![UJ-PIPELINE-005-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-0.png)

## Step 1 ✘ Parent A: the node picker before and after attaching the sub-agent under TOOLS (D1 known gap)

- ✘ D1 (known gap, other journey): the node picker offers the unattached sub-agent, as on dev `[D1]` → "Create new agent\nCreate new pipeline\nNo agents or pipelines in this project yet"
- ✔ the sub-agent is listed under TOOLS → "TOOLS\nToolkit\nMCP\nAgent\nPipeline\nQA5-pj5-subagent-12101148\nINTERNAL TOOLS\nAttachments"
- ✔ no alert after attaching a normal agent → []
- ✔ after attaching, the node picker lists the sub-agent → "Create new agent\nCreate new pipeline\nQA5-pj5-subagent-12101148\nIn use"
- ✔ the AskAgent node has no validation error → []

![UJ-PIPELINE-005-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-1.png)
![UJ-PIPELINE-005-1-picker-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-1-picker-after.png)
![UJ-PIPELINE-005-1-picker-before.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-1-picker-before.png)

## Step 2 ✔ Run parent A: the sub-agent answers with its marker, the task reaches it, and the thinking steps show the delegation

- ✔ reply carries the sub-agent marker → "Ref: QA5-12101148-AGENT\nsay hello code QA5T12101148"
- ✔ the delegated task reached the sub-agent (code echoed) → "Ref: QA5-12101148-AGENT\nsay hello code QA5T12101148"
- ℹ chat turns after the run (user + replies; NG may append "Continue from where you stopped" turns) → 4
- ✔ the thinking steps name the sub-agent step → "Elitea\nGoal: Say hello and include the code QA5T12101148. · Done when: 1 check\nThought for 3 secs\nQA5-pj5-subagent-12101148\nelitea_agent_65_v_65\nRef: QA5-12101148-AGENT\nsay hello code QA5T12101148\nllm\nRef: QA5-12101148-AGENT\nsay hello code QA5T12101148\n\nRef: QA5-12101148-AGENT\nsay hello
- ✔ no chat_history is passed to the sub-agent → "Elitea\nGoal: Say hello and include the code QA5T12101148. · Done when: 1 check\nThought for 3 secs\nQA5-pj5-subagent-12101148\nelitea_agent_65_v_65\nRef: QA5-12101148-AGENT\nsay hello code QA5T12101148\nllm\nRef: QA5-12101148-AGENT\nsay hello code QA5T12101148\n\nRef: QA5-12101148-AGENT\nsay hello

![UJ-PIPELINE-005-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-2.png)
![UJ-PIPELINE-005-2-thinking.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-2-thinking.png)

## Step 3 ✔ Parent B: attach the sub-pipeline under TOOLS; the node picker lists it and the node is valid

- ✔ the sub-pipeline is listed under TOOLS → "TOOLS\nToolkit\nMCP\nAgent\nPipeline\nQA5-pj5-subpipe-12101148\nINTERNAL TOOLS\nAttachments"
- ✔ no alert after attaching a normal pipeline → []
- ✔ the node picker lists the sub-pipeline → "Create new agent\nCreate new pipeline\nQA5-pj5-subpipe-12101148\nIn use"
- ✔ the AskPipe node has no validation error → []

![UJ-PIPELINE-005-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-3.png)
![UJ-PIPELINE-005-3-picker.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-3-picker.png)

## Step 4 ✔ Run parent B: the sub-pipeline answers with its marker, the task reaches it, and the thinking steps show the delegation

- ✔ reply carries the sub-pipeline marker → "Ref: QA5-12101148-PIPE\nReply to this request: say hello code QA5T12101148"
- ✔ the delegated task reached the sub-pipeline (code echoed) → "Ref: QA5-12101148-PIPE\nReply to this request: say hello code QA5T12101148"
- ℹ chat turns after the run (user + replies; NG may append "Continue from where you stopped" turns) → 2
- ✔ the thinking steps name the sub-pipeline step → "Elitea\nGoal: Say hello and include the code QA5T12101148. · Done when: 1 check\nThought for 3 secs\nQA5-pj5-subpipe-12101148\nQA5-pj5-subpipe-12101148\nRef: QA5-12101148-PIPE\nReply to this request: say hello code QA5T12101148\nSay\nRef: QA5-12101148-PIPE\nReply to this request: say hello code QA5
- ✔ no chat_history is passed to the sub-pipeline → "Elitea\nGoal: Say hello and include the code QA5T12101148. · Done when: 1 check\nThought for 3 secs\nQA5-pj5-subpipe-12101148\nQA5-pj5-subpipe-12101148\nRef: QA5-12101148-PIPE\nReply to this request: say hello code QA5T12101148\nSay\nRef: QA5-12101148-PIPE\nReply to this request: say hello code QA5

![UJ-PIPELINE-005-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-4.png)
![UJ-PIPELINE-005-4-thinking.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-4-thinking.png)

## Step 5 ✔ Swarm agent: attaching it under TOOLS is refused with the swarm message and the node picker does not offer it

- ✔ an alert says the Swarm agent cannot be added as a tool (swarm / direct chat wording) → ["\"QA5-pj5-swarm-12101148\" has Swarm Mode enabled and cannot be added as a tool. Swarm agents are only supported in direct chat."]
- ✔ the node picker does not offer the Swarm agent as selectable → "Create new agent\nCreate new pipeline\nQA5-pj5-subagent-12101148\nIn use"
- ℹ observed on NG vs dev → "dev greys the Swarm row out in the node picker with the tooltip \"The <name> agent has Swarm Mode enabled and can't be added as a tool. Swarm agents are only supported in direct chat.\"; NG shows an alert in TOOLS with \"cannot\" and does not list the row"

![UJ-PIPELINE-005-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-5.png)
![UJ-PIPELINE-005-5-picker.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-5-picker.png)
![UJ-PIPELINE-005-5-swarm-alert.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-5-swarm-alert.png)

## Step 6 ✘ Nesting depth: a 3-tier agent attaches; a 4-tier agent is disabled with the nesting tooltip (dev) — what NG does

- ✔ the 3-tier agent T2 attaches with no alert → []
- ℹ alerts after attaching the 4-tier agent T1 → []
- ✘ D2 (suspected): the 4-tier agent T1 is greyed out in the node picker with the exact nesting tooltip, as on dev `[D2]` → {"listed": true, "tooltip": [], "alerts": []}
- ℹ agent editor of T1 on open: nesting warning text (the 3-level refusal only shows when a link is saved, see diag-j5-t1save) → "(none)"

![UJ-PIPELINE-005-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-6.png)
![UJ-PIPELINE-005-6-attach-t1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-6-attach-t1.png)
![UJ-PIPELINE-005-6-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-6-editor.png)
![UJ-PIPELINE-005-6-picker.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-6-picker.png)

## Step 7 ✔ A task input_mapping with chat_history on an Agent node: the editor reports it (EliteaSkills documents it)

- ✔ info: the editor flags chat_history on an Agent node → ["This node stops the pipeline from running\ninput_mapping: \"chat_history\" is not an allowed child variable name."]

![UJ-PIPELINE-005-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-005-7.png)

