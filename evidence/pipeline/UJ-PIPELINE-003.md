# UJ-PIPELINE-003 — Branch the flow with Router and Decision nodes: latest run

**KNOWN** · run `12180108` · published 2026-12-18 09:25 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL · run KNOWN** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-PIPELINE-003](../../journeys/pipeline/UJ-PIPELINE-003-router-decision.md) · spec: [UJ-PIPELINE-003-router-decision.js](../../specs/pipeline/journeys/UJ-PIPELINE-003-router-decision.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-003.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-003-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D2** not reproduced · **D3** reproduced

## Step 0 ✔ Seed fixtures (API)


![UJ-PIPELINE-003-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-0.png)

## Step 1 ✔ Open the Router pipeline: the canvas shows the router and both branches

- ✔ canvas shows Route, Refund, General plus the End node → ["End", "Route\nRouter\nEntrypoint", "Refund\nLLM", "General\nLLM"]
- ✔ the Route node is a Router → "Route\nRouter\nEntrypoint"
- ✔ Route is connected to both branches (>=2 edges) → 5

![UJ-PIPELINE-003-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-1.png)

## Step 2 ✔ Router: input containing "refund" takes only the Refund branch

- ✔ reply carries the Refund marker → "Ref: QA5-12180108-REFUND"
- ✔ reply does not carry the General marker → "Ref: QA5-12180108-REFUND"

![UJ-PIPELINE-003-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-2.png)
![UJ-PIPELINE-003-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-2-reply.png)

## Step 3 ✔ Router: any other input takes the default General branch

- ✔ reply carries the General marker → "Ref: QA5-12180108-GENERAL"
- ✔ reply does not carry the Refund marker → "Ref: QA5-12180108-GENERAL"

![UJ-PIPELINE-003-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-3.png)
![UJ-PIPELINE-003-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-3-reply.png)

## Step 4 ✔ Open the Decision pipeline: the canvas shows the decision and both branches

- ✔ canvas shows Pick, Billing, Support plus the End node → ["End", "Pick\nDecision", "Billing\nLLM", "Support\nLLM"]
- ✔ the Pick node is a Decision → "Pick\nDecision"
- ✔ Pick is connected to both branches (>=2 edges) → 5

![UJ-PIPELINE-003-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-4.png)

## Step 5 ✔ Decision: a billing question is routed to Billing

- ✔ reply carries the Billing marker → "Ref: QA5-12180108-BILLING"
- ✔ reply does not carry the Support marker → "Ref: QA5-12180108-BILLING"

![UJ-PIPELINE-003-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-5.png)
![UJ-PIPELINE-003-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-5-reply.png)

## Step 6 ✔ Decision: any other question is routed to Support

- ✔ reply carries the Support marker → "Ref: QA5-12180108-SUPPORT"
- ✔ reply does not carry the Billing marker → "Ref: QA5-12180108-SUPPORT"

![UJ-PIPELINE-003-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-6.png)
![UJ-PIPELINE-003-6-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-6-reply.png)

## Step 7 ✔ TMS 2033: Router panel shows Condition, Routes and Default output, and keeps them after reload

- ✔ panel has Condition, Routes and Default output → "\nSkills\nToolkits & Indexes\nMCPs\nTP\nThota Bhargavi Patel\n, Account menu\nPipelines\nQA5-pj3-router-12180108\nbase\nSave As Version\nSave\nDiscard\nChat\nFlow\nYAML\nNode\nTest Pipeline\nState\nEnd\nRoute\nRouter\nEntrypoint\nRefund\nLLM\nGeneral\nLLM\nRouter\nDirects flow to different paths ba
- ✔ Condition holds the Jinja template → "{% if 'refund' in input|lower %}Refund{% else %}General{% endif %}"
- ✔ both routes are chips → "0108\nbase\nSave As Version\nSave\nDiscard\nChat\nFlow\nYAML\nNode\nTest Pipeline\nState\nEnd\nRoute\nRouter\nEntrypoint\nRefund\nLLM\nGeneral\nLLM\nRouter\nDirects flow to different paths based on conditions.\nName *\n​\nTrigger\nChat Message\nBASIC\nCondition\nRoutes\nRefund\nGeneral\nDefault out
- ✔ after reload Condition is restored → "{% if 'refund' in input|lower %}Refund{% else %}General{% endif %}"
- ✔ after reload edges join Route to both branches → 5

![UJ-PIPELINE-003-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-7.png)
![UJ-PIPELINE-003-7-router-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-7-router-panel.png)

## Step 8 ✔ TMS 2034: Decision panel shows Decision criteria, outputs and a Default output

- ✔ panel has Decision criteria and Decision outputs → "ts\nPipelines\nSkills\nToolkits & Indexes\nMCPs\nTP\nThota Bhargavi Patel\n, Account menu\nPipelines\nQA5-pj3-decision-12180108\nbase\nSave As Version\nSave\nDiscard\nChat\nFlow\nYAML\nNode\nTest Pipeline\nState\nEnd\nPick\nDecision\nBilling\nLLM\nSupport\nLLM\nDecision\nEvaluates conditions and se
- ✔ panel has a Default output field `[D2]` → "-decision-12180108\nbase\nSave As Version\nSave\nDiscard\nChat\nFlow\nYAML\nNode\nTest Pipeline\nState\nEnd\nPick\nDecision\nBilling\nLLM\nSupport\nLLM\nDecision\nEvaluates conditions and selects the next step.\nName *\n​\nBASIC\nDecision criteria\nDECISION OUTPUTS\nBilling\nSupport\nDefault output

![UJ-PIPELINE-003-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-8.png)
![UJ-PIPELINE-003-8-decision-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-8-decision-panel.png)

## Step 9 ✘ TMS 2030: Add node menu lists the node types, Escape closes it, LLM adds a node

- ℹ menu items → ["Agent", "Aggregate", "DB", "Decision", "HTTP Request", "Human-in-the-loop", "LLM", "Map", "MCP", "Parallel", "Printer", "Router", "SplitOut", "State modifier", "Toolkit"]
- ✔ menu offers Agent, Decision, Human-in-the-loop, LLM, MCP, Printer, Router, State modifier, Toolkit → ["Agent\nExecutes tasks using predefined goals, tools, and logic.", "Aggregate\nGroups and summarizes items into aggregated outputs.", "DB\nRuns parameterized SQL against a project-governed DB action rule.", "Decision\nEvaluates conditions and selects the next step.", "HTTP Request\nCalls a project-
- ✘ menu offers Code (dev lists it; TMS 2030 lists it; NG listed it on 12-15 in J15) `[D3]` → ["Agent\nExecutes tasks using predefined goals, tools, and logic.", "Aggregate\nGroups and summarizes items into aggregated outputs.", "DB\nRuns parameterized SQL against a project-governed DB action rule.", "Decision\nEvaluates conditions and selects the next step.", "HTTP Request\nCalls a project-
- ✔ Escape closes the menu and adds no node → 4
- ✔ a new LLM node is on the canvas → 5
- ✔ its configuration panel is open → 1

![UJ-PIPELINE-003-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-9.png)
![UJ-PIPELINE-003-9-add-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-9-add-menu.png)
![UJ-PIPELINE-003-9-llm-added.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-9-llm-added.png)

## Step 10 ✔ TMS 2031: draw an edge from the new node to General, save, reload: edge persists

- ℹ edges after drag → ["xy-edge__Route---Refund", "xy-edge__Route---General", "xy-edge__Routedefault_output---General", "xy-edge__General---EliteAPipelineEnd", "xy-edge__Refundsource-Generaltarget"]
- ✔ an edge Refund -> General is drawn → ["xy-edge__Route---Refund", "xy-edge__Route---General", "xy-edge__Routedefault_output---General", "xy-edge__General---EliteAPipelineEnd", "xy-edge__Refundsource-Generaltarget"]
- ✔ after save and reload the edge to General is still there → ["xy-edge__Route---Refund", "xy-edge__Route---General", "xy-edge__Routedefault_output---General", "xy-edge__Refund---General", "xy-edge__General---EliteAPipelineEnd", "xy-edge__LLM_1---EliteAPipelineEnd"]

![UJ-PIPELINE-003-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-10.png)
![UJ-PIPELINE-003-10-edge-added.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-10-edge-added.png)

## Step 11 ✔ TMS 2032: select the edge, delete it, confirm, save, reload: edge gone

- ℹ delete dialog → "Delete node?\nAre you sure to delete the selected edge ?\nCancel\nRemove"
- ✔ a delete confirmation appears → "Delete node?\nAre you sure to delete the selected edge ?\nCancel\nRemove"
- ✔ the edge to General is removed from the canvas → ["xy-edge__Route---Refund", "xy-edge__Route---General", "xy-edge__Routedefault_output---General", "xy-edge__General---EliteAPipelineEnd", "xy-edge__LLM_1---EliteAPipelineEnd"]
- ✔ after save and reload the edge to General stays removed → ["xy-edge__Route---Refund", "xy-edge__Route---General", "xy-edge__Routedefault_output---General", "xy-edge__Refund---EliteAPipelineEnd", "xy-edge__General---EliteAPipelineEnd", "xy-edge__LLM_1---EliteAPipelineEnd"]

![UJ-PIPELINE-003-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-11.png)
![UJ-PIPELINE-003-11-edge-selected.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-11-edge-selected.png)

## Step 12 ✔ TMS 1331: typing { in the Router condition shows no variable dropdown

- ✔ no dropdown appears → 0
- ✔ the brace is typed literally → "}General{% endif %}{"

![UJ-PIPELINE-003-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-12.png)
![UJ-PIPELINE-003-12-router-brace.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-12-router-brace.png)

