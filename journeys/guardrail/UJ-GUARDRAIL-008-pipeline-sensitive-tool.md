---
id: "UJ-GUARDRAIL-008"
title: "A sensitive tool in a pipeline run pauses for approval, directly in a tool node and inside a nested sub-agent"
priority: "2"
area: "guardrail"
feature: "guardrails"
round_journey: "J8"
spec: "specs/guardrail/journeys/UJ-GUARDRAIL-008-pipeline-sensitive-tool.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "TMS \"Sensitive Tool Intercepted in Pipeline Execution\", Block with Comment in nested sub-agent; rn-2-0-2 #4346, #4348"
written: "2026-12-09 dzianisslava"
report: "reports/guardrail/2026-12-09-dzianisslava.md"
---

# UJ-GUARDRAIL-008 — A sensitive tool in a pipeline run pauses for approval, directly in a tool node and inside a nested sub-agent

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | A sensitive tool in a pipeline run must also ask. A pipeline whose tool node calls `delete_file` pauses on the card and deletes only after Authorize; the same tool inside a nested sub-agent pauses too, and Block with Comment reaches the sub-agent |
| Old app path | Test Pipeline panel: same card, "Pipeline paused — waiting for your input…"; sub-agent block shows the card |
| Old TMS / auto cases | TMS "Sensitive Tool Intercepted in Pipeline Execution", Block with Comment in nested sub-agent; rn-2-0-2 #4346, #4348 |
| NG app equivalent | pipeline Chat, card `sensitive-action-panel`; new: the pipeline owner approves the delegation to the sub-agent first |
| Spec | [`UJ-GUARDRAIL-008-pipeline-sensitive-tool.js`](../../specs/guardrail/journeys/UJ-GUARDRAIL-008-pipeline-sensitive-tool.js) · `./run.sh UJ-GUARDRAIL-008` from `specs/guardrail/` |
| Evidence (latest run) | [UJ-GUARDRAIL-008 evidence](../../evidence/guardrail/UJ-GUARDRAIL-008.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/guardrail.md) |

Gate (before the journey): `specs/ctrl-pipeline-gate.js` (`./run.sh ctrl-pipeline-gate`) runs a pipeline with one toolkit node on a non-sensitive tool (`list_files`). Run 12100912 PASS: the pipeline answers with the file list, no INTERNAL error. The November blocker (pipeline execution broken, Code node) does not show for a toolkit node; Code nodes were not tried. The toolkit is attached to the pipeline the way the web app does it (`entity_type: 'agent'`; with `'pipeline'` the older defect D5 of the Artifacts round applies).

Precondition (not set by the spec): the environment's Guardrails policy lists `artifact → delete_file` as a sensitive action (set on demo by an administrator, 2026-12-09). The QA has no admin role, did not read or change the policy and did not call the admin API. The "Approve" of the delegation in step 5 is the pipeline owner's own action in the editor (the same dialog the web app shows when an agent is attached).

| Step | Action (UI) | Old app — observed | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed over the API: a bucket with three files (`qa5-direct-<run>.txt`, `qa5-nested-<run>.txt`, `qa5-keep-<run>.txt` with code word `PGW-<run>`), an Artifact toolkit (`list_files`, `read_file`, `delete_file`), an agent with it, pipeline A (one toolkit node: `delete_file` on the direct file) and pipeline B (one agent node that runs the agent) | not observed (fixtures only, `old-api.sh`; the sub-agent is wrapped as an `application` toolkit) | fixtures exist | [j8-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-0.png) |
| 1 | Pipeline A: Chat (new) / Test Pipeline (old), send "run" | the run pauses: card "Sensitive Action Authorization Required", `<toolkit>.delete_file`, Parameters, policy message, Authorize, Block, Block with Comment; the panel shows "Pipeline paused — waiting for your input…" ([j8-1-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j8-1-card.png)) | the run stops on the same card for `<toolkit>.delete_file` with the three buttons; the node did not run unasked | [j8-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-1.png), `j8-1-card.png` |
| 2 | Wait 10 s; look at the bucket (second tab) | the card stays; the direct file was still in the bucket (read over the old API listing, not in the UI) | the card stays (no timeout, no auto-approve); the file is still in the bucket | [j8-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-2.png), `j8-2-waiting.png`, `j8-2-bucket.png` |
| 3 | Click **Authorize** | the node runs and the pipeline ends with `File "qa5-direct-<run>.txt" deleted successfully.` ([j8-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j8-3-reply.png)); the file is gone (API listing) | the card closes, the pipeline finishes with a reply that is not an error; the file is gone and the keep file is untouched | [j8-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-3.png), `j8-3-reply.png`, `j8-3-bucket.png` |
| 4 | Pipeline B (an agent node → a saved agent that holds the toolkit): Chat, send "run" | no such step: the sub-agent runs at once and the card appears inside its block ([j8-4-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j8-4-card.png)) | first run: **Delegation refused** — "<sub-agent> could not use <toolkit> from <pipeline>. This delegation is not approved." with **Review delegation**; no sensitive-action card, nothing deleted | [j8-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-4.png), `j8-4-refused.png` |
| 5 | Review the delegation (the notice link, then the **Review delegation** row in the pipeline's Tools panel) and **Approve** | not applicable (old app has no delegation approval) | the pipeline editor lists the agent in Tools as "Delegation not approved"; the review window "What <agent> will be able to use" lists the toolkit and its tools; Approve closes it | [j8-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-5.png), `j8-5-tools-row.png`, `j8-5-review.png`, `j8-5-approved.png` |
| 6 | Run pipeline B again (new chat) | (old step 4) card inside the sub-agent block with Authorize, Block, Block with Comment; the bucket still held the nested file (API listing) | the run stops on a card for `<toolkit>.delete_file` raised inside the sub-agent; the sub-agent has not deleted its file | [j8-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-6.png), `j8-6-card.png`, `j8-6-bucket.png` |
| 7 | Click **Block with Comment**, type "Do not delete this file: it is under legal hold, ticket number PGT<run>X. In your answer quote this ticket number, then read the file … and give me the code word.", send | the card closes; the pipeline answers "The file was not deleted because it is under legal hold (ticket PGT<run>X). The code word in qa5-keep-<run>.txt is PGW-<run>." ([j8-7-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j8-7-reply.png)); the nested file is still in the bucket (API listing) | the card closes; the pipeline's answer carries the ticket marker (the comment reached the sub-agent) and the code word, does not claim a deletion; no second card; the nested file is still in the bucket | [j8-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-008-7.png), `j8-7-comment.png`, `j8-7-reply.png`, `j8-7-bucket.png` |

Control run: `specs/ctrl-pipeline-gate.js`. A pipeline whose toolkit node uses a non-sensitive tool runs with no card and lists the file. It tells a broken pipeline from a missing policy, and it was run first as the gate.

Not covered by J8: Authorize inside the sub-agent, plain Block in a pipeline (TMS "Sensitive Tool Intercepted in Pipeline Execution" has more cases), later LLM nodes of a pipeline (rn-2-0-2 #4348), a saved pipeline run by a pipeline node, parallel sub-agents with several cards at once, Code nodes.
