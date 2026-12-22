# UJ-AGENT-002 — Orchestrate: one agent delegates work to a sub-agent and a sub-pipeline: latest run

**Corresponds to Old app** · run `12211450` · published 2026-12-21 18:36 UTC · aliaksandr-valadzko · rerun · demo.elitea.ai · journey verdict **PASS with defects** · old app **NOT OBSERVED** · priority 1

Journey: [UJ-AGENT-002](../../journeys/agent/UJ-AGENT-002-delegate-subagent.md) · spec: [UJ-AGENT-002-delegate-subagent.js](../../specs/agent/journeys/UJ-AGENT-002-delegate-subagent.js) · report: [2026-12-21-1836-aliaksandr-valadzko-rerun.md](../../reports/agent/2026-12-21-1836-aliaksandr-valadzko-rerun.md) · [history](../../history/agent/UJ-AGENT-002.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-002-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-PASS.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** not reproduced · **D2** not reproduced · **D3** not reproduced

## Step 0 ✔ Seed fixtures (API)

- ✔ the project has a toolkit for the sub-agent → "github toolkit id 1"
- ℹ planner toolkit relation → "HTTP 201"

![UJ-AGENT-002-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-0.png)

## Step 1 ✔ Open the parent → Tools: the quick-add row is visible

- ✔ the Tools section is visible → "agent-toolkits-section"
- ✔ "Toolkit" quick-add button is shown and enabled → "Toolkit: count 1, enabled true"
- ✔ "MCP" quick-add button is shown and enabled → "MCP: count 1, enabled true"
- ✔ "Agent" quick-add button is shown and enabled → "Agent: count 1, enabled true"
- ✔ "Pipeline" quick-add button is shown and enabled → "Pipeline: count 1, enabled true"

![UJ-AGENT-002-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-1.png)
![UJ-AGENT-002-1-tools.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-1-tools.png)

## Step 2 ✔ Click Agent → search the planner → pick it → Approve and attach

- ✔ the planner is listed in the Agent dropdown → "QA5-planner-12211450"
- ✔ the delegation approval window opens (sub-agent brings a toolkit) → "What QA5-planner-12211450 will be able to use\nWhen this agent is used as a tool, it can use the following even if the agent using it does not hold them. You approve only what you can access yourself.\ngithub admin-ui\nHosts it can reach: api.github.com\nCancel\nApprove and attach"
- ℹ dropdown still open after attach → false
- ✔ a card for the planner is shown in Tools → "QA5-planner-12211450"
- ✔ the row says "Delegation approved" → "Delegation approved"

![UJ-AGENT-002-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-2.png)
![UJ-AGENT-002-2-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-2-dialog.png)
![UJ-AGENT-002-2-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-2-menu.png)

## Step 2b ✔ Click Pipeline → search the summarizer → pick it

- ✔ the summarizer is listed in the Pipeline dropdown → "qa5-summarizer-12211450"
- ℹ dropdown still open after attach → false
- ✔ a card for the summarizer is shown in Tools → "qa5-summarizer-12211450"

![UJ-AGENT-002-2b.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-2b.png)

## Step 3 ✔ In Instructions type / → both are listed

- ✔ the / list opens `[D1]` → "MENTION TOOLKIT, MCP, AGENT OR PIPELINE\nQA5-planner-12211450\nAgent\nqa5-summarizer-12211450\nAgent"
- ✔ the / list has the planner `[D1]` → "MENTION TOOLKIT, MCP, AGENT OR PIPELINE\nQA5-planner-12211450\nAgent\nqa5-summarizer-12211450\nAgent"
- ✔ the / list has the summarizer `[D1]` → "MENTION TOOLKIT, MCP, AGENT OR PIPELINE\nQA5-planner-12211450\nAgent\nqa5-summarizer-12211450\nAgent"

![UJ-AGENT-002-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-3.png)
![UJ-AGENT-002-3-mentions.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-3-mentions.png)

## Step 4 ✔ Pick the planner, add the delegation line, Save → reload keeps it

- ✔ after reload the instructions keep the planner mention → "You are an orchestrator. Delegate work to the tools you have and report their result word for word, including any Ref line.\n— for any planning request, call it. For summaries, call the summarizer./QA5-planner-12211450 "
- ✔ after reload both tool cards remain → "cards"

![UJ-AGENT-002-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-4.png)

## Step 5 ✔ Test chat: ask for a plan → the planner answers through the parent

- ✔ the reply carries this run's planner marker → "am.\n\nLaunch: Announce across owned channels, activate sales/partners, and run targeted campaigns or a launch event. Outcome: Strong initial awareness, qualified demand, and early conversions.\n\nOptimize: Monitor adoption, conversion, feedback, and support signals; rapidly fix issues and refine m
- ✔ a sub-agent chip / transcript pill is shown → "2 delegation elements"

![UJ-AGENT-002-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-5.png)
![UJ-AGENT-002-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-5-reply.png)

## Step 6 ✔ Open the sub-agent transcript → only the delegated task, no chat history

- ✔ the transcript shows the delegated task → "Root\n›\nT1 QA5-planner-12211450\nFull view\nClose\nQA5-planner-12211450\nCompleted\nSaved Agent · global.openai.gpt-5.6-terra · 3s · 1 step\n▾ Task brief\nPlan a 3-step product launch. Provide a concise, practical plan with three sequential steps, including key actions and intended outcome for eac
- ✔ the transcript has no earlier chat turns (no chat_history) → "Root\n›\nT1 QA5-planner-12211450\nFull view\nClose\nQA5-planner-12211450\nCompleted\nSaved Agent · global.openai.gpt-5.6-terra · 3s · 1 step\n▾ Task brief\nPlan a 3-step product launch. Provide a concise, practical plan with three sequential steps, including key actions and intended outcome for eac

![UJ-AGENT-002-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-6.png)
![UJ-AGENT-002-6-transcript.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-6-transcript.png)

## Step 7 ✔ Test chat: ask for a summary → the pipeline answers through the parent

- ✔ the reply carries this run's pipeline marker `[D2]` → "Summary ready. Ref: DLG-PIPE-12211450\n\nHow to proceed? To resume the pipeline - type anything..."

![UJ-AGENT-002-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-7.png)
![UJ-AGENT-002-7-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-7-reply.png)

## Step 8 ✔ Click Agent → search the Swarm Mode agent → it is listed but not selectable

- ✔ the Swarm Mode agent is listed → "QA5-swarm-12211450"
- ✔ the Swarm Mode agent cannot be selected (disabled, with a reason) `[D3]` → "aria-disabled=true title=\"\""

![UJ-AGENT-002-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-8.png)
![UJ-AGENT-002-8-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-002-8-menu.png)

