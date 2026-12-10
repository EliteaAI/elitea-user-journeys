# UJ-GUARDRAIL-008 — A sensitive tool in a pipeline run pauses for approval, directly in a tool node and inside a nested sub-agent: latest run

**Corresponds to Old app** · run `12100944` · published 2026-12-10 07:41 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **PASS (run 12100944; gate ctrl-pipeline-gate PASS, run 12100912)** · old app **WORKS** · priority 2

Journey: [UJ-GUARDRAIL-008](../../journeys/guardrail/UJ-GUARDRAIL-008-pipeline-sensitive-tool.md) · spec: [UJ-GUARDRAIL-008-pipeline-sensitive-tool.js](../../specs/guardrail/journeys/UJ-GUARDRAIL-008-pipeline-sensitive-tool.js) · report: [2026-12-09-dzianisslava.md](../../reports/guardrail/2026-12-09-dzianisslava.md) · [history](../../history/guardrail/UJ-GUARDRAIL-008.md) · all files: Release [`evidence-guardrail`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-guardrail)

🎬 **Video of the whole run:** [UJ-GUARDRAIL-008-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed a bucket with three files, the Artifact toolkit, an agent and two pipelines (API)

- ✔ bucket, files, toolkit, agent and both pipelines exist and are wired → "200,201/201/201,201,201,201,201,201,201,201"

![UJ-GUARDRAIL-008-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-0.png)

## Step 1 ✔ Pipeline A (a toolkit node on delete_file): run it in chat; the run pauses on a sensitive-action card

- ✔ a sensitive-action card appears for the delete_file node (the pipeline did not run it unasked) → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-pipeg-tk-12100944.delete_file Parameters ▸ EPAM requires approval before running the sensitive action 'QA5-pipeg-tk-12100944.d"
- ✔ the card names the toolkit and offers Authorize, Block and Block with Comment → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-pipeg-tk-12100944.delete_file Parameters ▸ EPAM requires approval before running the sensitive action 'QA5-pipeg-tk-12100944.d"

![UJ-GUARDRAIL-008-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-1.png)
![UJ-GUARDRAIL-008-1-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-1-card.png)

## Step 2 ✔ While the card is open the pipeline waits: the file is still in the bucket

- ✔ the card stays open (no timeout, no auto-approve) → "card"
- ✔ the file the node would delete is still in the bucket → "present"

![UJ-GUARDRAIL-008-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-2.png)
![UJ-GUARDRAIL-008-2-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-2-bucket.png)
![UJ-GUARDRAIL-008-2-waiting.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-2-waiting.png)

## Step 3 ✔ Click Authorize: the card closes, the node runs, the pipeline finishes and the file is gone

- ✔ the card closes after Authorize → "closed"
- ✔ the pipeline finishes with a reply that is not an error → "File \"qa5-direct-12100944.txt\" deleted successfully."
- ✔ the file is gone from the bucket after Authorize → "gone"
- ✔ the other file is untouched → "present"

![UJ-GUARDRAIL-008-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-3.png)
![UJ-GUARDRAIL-008-3-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-3-bucket.png)
![UJ-GUARDRAIL-008-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-3-reply.png)

## Step 4 ✔ Pipeline B (an agent node that runs a saved agent): before the delegation is approved the run is refused with a notice

- ✔ the sub-agent is refused first: "could not use <toolkit> … This delegation is not approved." with Review delegation → "Delegation refused Delegate could not use QA5-pipeg-tk-12100944 from QA5-pipeg-nested-12100944. This delegation is not approved. Review delegation"
- ✔ nothing was asked or deleted while the delegation is refused (no sensitive-action card) → "card"

![UJ-GUARDRAIL-008-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-4.png)
![UJ-GUARDRAIL-008-4-refused.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-4-refused.png)

## Step 5 ✔ Review delegation opens the review of that edge: Approve it as the owner of the pipeline

- ℹ link href → "/app/pipelines/all/138"
- ℹ review window opened by the notice link → false
- ✔ the pipeline editor lists the sub-agent in Tools with "Delegation not approved" → "row"
- ✔ the review dialog of the sub-agent opens and lists what it will be able to use → "What QA5-pipeg-agent-12100944 will be able to use When this agent is used as a tool, it can use the following even if the agent using it does not hold them. You approve only what you can access yourself. QA5-pipeg-tk-12100944 Tools: delete_file, list"
- ✔ Approve closes the dialog (the delegation is approved) → "closed"

![UJ-GUARDRAIL-008-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-5.png)
![UJ-GUARDRAIL-008-5-approved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-5-approved.png)
![UJ-GUARDRAIL-008-5-review.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-5-review.png)
![UJ-GUARDRAIL-008-5-tools-row.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-5-tools-row.png)

## Step 6 ✔ Run pipeline B again: the sensitive call inside the sub-agent pauses the run on a card

- ✔ a sensitive-action card appears for delete_file raised inside the nested agent → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-pipeg-tk-12100944.delete_file Parameters ▸ EPAM requires approval before running the sensitive action 'QA5-pipeg-tk-12100944.d"
- ✔ the card offers Authorize, Block and Block with Comment → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-pipeg-tk-12100944.delete_file Parameters ▸ EPAM requires approval before running the sensitive action 'QA5-pipeg-tk-12100944.d"
- ✔ while the card is open the sub-agent has not deleted its file → "present"

![UJ-GUARDRAIL-008-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-6.png)
![UJ-GUARDRAIL-008-6-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-6-bucket.png)
![UJ-GUARDRAIL-008-6-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-6-card.png)

## Step 7 ✔ Block with Comment on the nested card: the comment reaches the sub-agent, nothing is deleted, the pipeline answers

- ✔ the card closes after the comment is sent → "closed"
- ✔ the comment reached the sub-agent: the pipeline answer carries the marker that only the comment contained → "The deletion was blocked because the file is under legal hold (ticket PGT12100944X). I did not delete it. The code word is PGW-12100944."
- ✔ the answer does not claim the file was deleted → "The deletion was blocked because the file is under legal hold (ticket PGT12100944X). I did not delete it. The code word is PGW-12100944."
- ✔ the sub-agent followed the rest of the comment: the answer gives the code word → "The deletion was blocked because the file is under legal hold (ticket PGT12100944X). I did not delete it. The code word is PGW-12100944."
- ✔ no second card opens (the blocked call was not retried) → "card"
- ✔ the file of the nested call is still in the bucket → "present"

![UJ-GUARDRAIL-008-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-7.png)
![UJ-GUARDRAIL-008-7-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-7-bucket.png)
![UJ-GUARDRAIL-008-7-comment.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-7-comment.png)
![UJ-GUARDRAIL-008-7-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-7-reply.png)

