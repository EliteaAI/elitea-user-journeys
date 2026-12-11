# UJ-PIPELINE-004 — Pause for a human: HITL approve / edit / reject: latest run

**Corresponds to Old app** · run `12091949` · published 2026-12-10 15:10 UTC · bhargavipatel22 · round · demo.elitea.ai 20 · journey verdict **PARTIAL (PASS with 1 Low defect)** · old app **WORKS** · priority 1

Journey: [UJ-PIPELINE-004](../../journeys/pipeline/UJ-PIPELINE-004-hitl-approve-edit-reject.md) · spec: [UJ-PIPELINE-004-hitl-approve-edit-reject.js](../../specs/pipeline/journeys/UJ-PIPELINE-004-hitl-approve-edit-reject.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-004.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-004-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-004-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed fixture (API)


![UJ-PIPELINE-004-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-004-0.png)

## Step 1 ✔ Open the pipeline: the canvas shows the HITL node and its three routes

- ℹ editor opened without edits; leave-page dialogs so far → 0
- ✔ canvas shows Review, Approved, Edited, Rejected plus the End node → ["End", "Review\nHuman-in-the-loop\nEntrypoint", "Approved\nLLM", "Edited\nLLM", "Rejected\nLLM"]
- ✔ the Review node is a human-in-the-loop node → "review\nhuman-in-the-loop\nentrypoint"
- ✔ Review is connected to all three routes (>=3 edges) → 6

![UJ-PIPELINE-004-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-004-1.png)

## Step 2 ✔ Run: the pipeline pauses and shows the review message with Approve, Edit and Reject

- ℹ leave-page dialogs seen after leaving the editor → "none"
- ✔ the pause card shows the templated message → "Review: Refund order 1042 for 30 EUR\n\nApprove\nEdit\nReject"
- ✔ Approve button is offered → "approve"
- ✔ Edit button is offered → "edit"
- ✔ Reject button is offered → "reject"
- ✔ no branch has answered yet (no marker before the decision) → "paused"

![UJ-PIPELINE-004-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-004-2.png)

## Step 3 ✔ Approve: the Approved branch runs and the run completes

- ✔ reply carries the Approve marker → "Ref: QA5-12091949-APPROVE\nRefund order 1042 for 30 EUR"
- ✔ reply carries no Edit or Reject marker → "Ref: QA5-12091949-APPROVE\nRefund order 1042 for 30 EUR"

![UJ-PIPELINE-004-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-004-3.png)
![UJ-PIPELINE-004-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-004-3-reply.png)

## Step 4 ✔ Edit: type feedback, submit, the Edited branch runs with the feedback

- ✔ reply carries the Edit marker → "Ref: QA5-12091949-EDIT\nuse refund code QA5E12091949"
- ✔ reply repeats the reviewer text: the edit was captured in reviewer_feedback → "Ref: QA5-12091949-EDIT\nuse refund code QA5E12091949"
- ✔ reply carries no Approve or Reject marker → "Ref: QA5-12091949-EDIT\nuse refund code QA5E12091949"

![UJ-PIPELINE-004-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-004-4.png)
![UJ-PIPELINE-004-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-004-4-reply.png)

## Step 5 ✔ Reject: the Rejected branch runs and the run completes

- ✔ reply carries the Reject marker → "Ref: QA5-12091949-REJECT\nRefund order 1044 for 80 EUR"
- ✔ reply carries no Approve or Edit marker → "Ref: QA5-12091949-REJECT\nRefund order 1044 for 80 EUR"

![UJ-PIPELINE-004-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-004-5.png)
![UJ-PIPELINE-004-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-004-5-reply.png)

