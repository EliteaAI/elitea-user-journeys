# UJ-PIPELINE-016 — Use an agent inside a pipeline, and create agents and pipelines from chat: latest run

**KNOWN** · run `12181208` · published 2026-12-18 09:25 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL · run KNOWN** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-PIPELINE-016](../../journeys/pipeline/UJ-PIPELINE-016-agent-node-regression.md) · spec: [UJ-PIPELINE-016-agent-node-regression.js](../../specs/pipeline/journeys/UJ-PIPELINE-016-agent-node-regression.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-016.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-016-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** not reproduced · **D2** reproduced · **D3** reproduced · **D4** not reproduced · **D5** reproduced

## Step 0 ✔ Seed fixtures (API)


![UJ-PIPELINE-016-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-0.png)

## Step 1 ✔ ELITEA-0805: the Agent node delegates to a sub-pipeline and the reply carries its marker

- ✔ the node picker lists the sub-pipeline → "Create new agent\nCreate new pipeline\nAGENTS\nQA5-J16-T1-12181208\nQA5 UJ-PIPELINE-016\nQA5-J16-T2-12181208\nQA5 UJ-PIPELINE-016\nQA5-J16-T3-12181208\nQA5 UJ-PIPELINE-016\nQA5-J16-T4-12181208\nQA5 UJ-PIPELINE-016\nQA5-J16-subagent-12181208\nQA5 UJ-PIPELINE-016\nPIPELINES\nQA5-J16-miss-c-12181208\n
- ✔ reply carries the sub-pipeline marker, no checkpointer error → "Elitea\nWorked for 3s\n\nRef: QA5-12181208-PIPE\nReply to this request: say hello code QA5T12181208\n\nFinal state (1 keys)\nless than a minute ago"

![UJ-PIPELINE-016-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-1.png)
![UJ-PIPELINE-016-1-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-1-reply.png)

## Step 2 ✔ ELITEA-0818: chat_history on an Agent node does not block the pipeline (dev keeps it in the YAML)

- ✔ D1: no "chat_history is not an allowed child variable name" error `[D1]` → " P\nProject:\nPrivate\nChats\nToday\n1 needs you\nQA5-J16-parent-12181208\nFinished\nSchedule: QA5-pj12-sched-12151512\nFinished, unread\nQA5-J6-ctl-swarmonly-0618\nFinished\nSchedule: QA5-pj12-sched-12181121\nFinished, unread\nQA5-J6-ctl-plain-0618\nFinished\nSchedule: QA5-pj12-sched-12181131\nFin
- ✔ D1: Save is enabled `[D1]` → "save"

![UJ-PIPELINE-016-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-2.png)
![UJ-PIPELINE-016-2-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-2-panel.png)

## Step 3 ✘ ELITEA-0823: missing input_mapping fields: saved, and the run shows an error (no task, no map) or succeeds (task only)

- ✘ D5: variant A can be saved (dev saves it) `[D5]` → "save"
- ✘ D5: variant C can be saved (dev saves it) `[D5]` → "save"
- ℹ variant B picker → "Create new agent\nCreate new pipeline\nAGENTS\nQA5-J16-T1-12181208\nQA5 UJ-PIPELINE-016\nQA5-J16-T2-12181208\nQA5 UJ-PIPELINE-016\nQA5-J16-T3-12181208\nQA5 UJ-PIPELINE-016\nQA5-J16-T4-12181208\nQA5 UJ-PIPELINE-"
- ✔ variant B (task only) runs and answers like dev → "Elitea\nWorked for 2s\n\nRef: QA5-12181208-AGENT\nsay hello code QA5T12181208\n\nFinal state (1 keys)\nless than a minute ago"

![UJ-PIPELINE-016-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-3.png)
![UJ-PIPELINE-016-3-a-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-3-a-editor.png)
![UJ-PIPELINE-016-3-b-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-3-b-reply.png)
![UJ-PIPELINE-016-3-c-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-3-c-editor.png)

## Step 4 ✘ ELITEA-4830: a 4-tier agent is disabled with the nesting tooltip; 3 tiers can be selected

- ✘ D2: T1 (4 tiers) is greyed with the exact nesting tooltip `[D2]` → {"listed": true, "tooltip": []}
- ✔ the 3-tier agent T3 saves with no nesting refusal → ""

![UJ-PIPELINE-016-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-4.png)
![UJ-PIPELINE-016-4-picker.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-4-picker.png)

## Step 5 ✘ ELITEA-4832: the nesting state follows the default version; the node shows the chosen Version

- ✔ T1 is listed and selectable once its default is the shallow version → "Create new agent\nCreate new pipeline\nAGENTS\nQA5-J16-T3-12181208\nIn use\nQA5-J16-T1-12181208\nQA5 UJ-PIPELINE-016\nQA5-J16-T2-12181208\nQA5 UJ-PIPELINE-016\nQA5-J16-T3-12181208\nQA5 UJ-PIPELINE-016\nQA5-J16-T4-12181208\nQA5 UJ-PIPELINE-016\nQA5-J16-subagent-12181208\nQA5 UJ-PIPELINE-016\nPIPELIN
- ✘ D3: the Agent node shows a Version field with v-shallow `[D3]` → "P\nProject:\nPrivate\nChats\nToday\n1 needs you\nQA5-J6-ctl-agent-as-tool-0618\nFinished\nQA5-J16-miss-b-12181208\nFinished\nQA5-J6-ctl-noswarm-pipe-0618\nFinished\nQA5-J16-parent-12181208\nFinished\nSchedule: QA5-pj12-sched-12151512\nFinished, unread\nQA5-J6-ctl-swarmonly-0618\nFinished\nSchedule:

![UJ-PIPELINE-016-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-5.png)
![UJ-PIPELINE-016-5-default.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-5-default.png)
![UJ-PIPELINE-016-5-picker.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-5-picker.png)
![UJ-PIPELINE-016-5-selected.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-5-selected.png)

## Step 6 ✔ ELITEA-0925: create an agent and edit it, regression after the pipeline UX refactor

- ✔ the agent is created and opens → "QA5-J16-0925-agent-12181208"
- ✔ Toolkit and MCP buttons are enabled → "toolkit"
- ✔ the edit is saved (description persists after reload) → "description"

![UJ-PIPELINE-016-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-6.png)
![UJ-PIPELINE-016-6-edited.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-6-edited.png)
![UJ-PIPELINE-016-6-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-6-form.png)

## Step 7 ✔ ELITEA-0927: create an agent from the chat and it joins the chat as a participant

- ✔ D4: the new agent is a participant of the chat (chip with its name, not "No participants") `[D4]` → "P\nProject:\nPrivate\nChats\nToday\n1 needs you\nNew Chat\nFinished\nSchedule: QA5-pj12-sched-12181121\nFinished, unread\nSchedule: QA5-pj12-sched-12181131\nFinished, unread\nQA5-J6-ctl-agent-as-tool-0618\nFinished\nQA5-J16-miss-b-12181208\nFinished\nQA5-J6-ctl-noswarm-pipe-0618\nFinished\nQA5-J16-

![UJ-PIPELINE-016-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-7.png)
![UJ-PIPELINE-016-7-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-016-7-saved.png)

