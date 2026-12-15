# UJ-PIPELINE-003 — Branch the flow with Router and Decision nodes: latest run

**Corresponds to Old app** · run `12091625` · published 2026-12-10 15:10 UTC · bhargavipatel22 · round · demo.elitea.ai 20 · journey verdict **PARTIAL (PASS with 1 defect)** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-PIPELINE-003](../../journeys/pipeline/UJ-PIPELINE-003-router-decision.md) · spec: [UJ-PIPELINE-003-router-decision.js](../../specs/pipeline/journeys/UJ-PIPELINE-003-router-decision.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-003.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-003-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed fixtures (API)


![UJ-PIPELINE-003-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-0.png)

## Step 1 ✔ Open the Router pipeline: the canvas shows the router and both branches

- ✔ canvas shows Route, Refund, General plus the End node → ["End", "Route\nRouter\nEntrypoint", "Refund\nLLM", "General\nLLM"]
- ✔ the Route node is a Router → "Route\nRouter\nEntrypoint"
- ✔ Route is connected to both branches (>=2 edges) → 5

![UJ-PIPELINE-003-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-1.png)

## Step 2 ✔ Router: input containing "refund" takes only the Refund branch

- ✔ reply carries the Refund marker → "Ref: QA5-12091625-REFUND"
- ✔ reply does not carry the General marker → "Ref: QA5-12091625-REFUND"

![UJ-PIPELINE-003-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-2.png)
![UJ-PIPELINE-003-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-2-reply.png)

## Step 3 ✔ Router: any other input takes the default General branch

- ✔ reply carries the General marker → "Ref: QA5-12091625-GENERAL"
- ✔ reply does not carry the Refund marker → "Ref: QA5-12091625-GENERAL"

![UJ-PIPELINE-003-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-3.png)
![UJ-PIPELINE-003-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-3-reply.png)

## Step 4 ✔ Open the Decision pipeline: the canvas shows the decision and both branches

- ✔ canvas shows Pick, Billing, Support plus the End node → ["End", "Pick\nDecision", "Billing\nLLM", "Support\nLLM"]
- ✔ the Pick node is a Decision → "Pick\nDecision"
- ✔ Pick is connected to both branches (>=2 edges) → 5

![UJ-PIPELINE-003-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-4.png)

## Step 5 ✔ Decision: a billing question is routed to Billing

- ✔ reply carries the Billing marker → "Ref: QA5-12091625-BILLING"
- ✔ reply does not carry the Support marker → "Ref: QA5-12091625-BILLING"

![UJ-PIPELINE-003-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-5.png)
![UJ-PIPELINE-003-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-5-reply.png)

## Step 6 ✔ Decision: any other question is routed to Support

- ✔ reply carries the Support marker → "Ref: QA5-12091625-SUPPORT"
- ✔ reply does not carry the Billing marker → "Ref: QA5-12091625-SUPPORT"

![UJ-PIPELINE-003-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-6.png)
![UJ-PIPELINE-003-6-exec-details.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-6-exec-details.png)
![UJ-PIPELINE-003-6-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-003-6-reply.png)

