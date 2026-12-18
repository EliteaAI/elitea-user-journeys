# UJ-PIPELINE-006 — Finish the HITL editor cases, Swarm + HITL and subgraph state left from Plan 1: latest run

**KNOWN** · run `12181212` · published 2026-12-18 09:25 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL · run KNOWN** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-PIPELINE-006](../../journeys/pipeline/UJ-PIPELINE-006-hitl-editor-swarm-subgraph.md) · spec: [UJ-PIPELINE-006-hitl-editor-swarm-subgraph.js](../../specs/pipeline/journeys/UJ-PIPELINE-006-hitl-editor-swarm-subgraph.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-006.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-006-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** not reproduced · **D3** reproduced

## Step 0 ✔ Seed fixtures (API)


![UJ-PIPELINE-006-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-0.png)

## Step 1 ✔ ELITEA-1352: HITL node panel offers Entrypoint, Duplicate and Delete; Delete removes an added node

- ✔ panel has the "Make Entrypoint" button → "Make Entrypoint"
- ✔ panel has the "Duplicate node" button → "Duplicate node"
- ✔ panel has the "Delete node" button → "Delete node"
- ✔ Gate is the entrypoint after Make Entrypoint (Start loses the badge) → ["Gate"]
- ✔ Duplicate adds one node (Gate_copy) → ["End", "Start", "Gate", "node_a", "node_c", "Gate_copy"]
- ✔ Delete removes the added node from the canvas `[D2]` → ["End", "Start", "Gate", "node_a", "node_c"]

![UJ-PIPELINE-006-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-1.png)
![UJ-PIPELINE-006-1-after-delete.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-1-after-delete.png)

## Step 2 ✔ ELITEA-1354 / 1344 / 1345 / 1359: HITL YAML, user message type switch and router mapping

- ✔ YAML has the hitl node with the fstring user_message → "state: input: type: str hitl_edit: type: str messages: type: list entry_point: Review nodes: - id: Review type: hitl input: [input] user_message: type: fstring value: 'Review: {input}' routes: approve: node_a edit: node_b reject: node_c edit_state_key: hitl_edit - id: node_a type: llm input: [input
- ✔ YAML has the three routes → "state: input: type: str hitl_edit: type: str messages: type: list entry_point: Review nodes: - id: Review type: hitl input: [input] user_message: type: fstring value: 'Review: {input}' routes: approve: node_a edit: node_b reject: node_c edit_state_key: hitl_edit - id: node_a type: llm input: [input
- ✔ YAML has edit_state_key: hitl_edit → "state: input: type: str hitl_edit: type: str messages: type: list entry_point: Review nodes: - id: Review type: hitl input: [input] user_message: type: fstring value: 'Review: {input}' routes: approve: node_a edit: node_b reject: node_c edit_state_key: hitl_edit - id: node_a type: llm input: [input
- ✔ USER MESSAGE starts as F-String with the fstring text → ["Review", "Review: {input}"]
- ✔ type options are F-String, Variable and Fixed → ["F-String", "Variable", "Fixed"]
- ✔ F-String to Fixed keeps the text (dev behaviour) → ["Review", "Review: {input}"]
- ✔ Fixed to Variable clears the text (dev behaviour) → ["Review"]
- ✔ Variable shows a Value picker (combobox) → 7
- ✔ route values are the same after collapse and expand → {"before": ["node_a", "node_a", "node_b", "node_b", "node_c", "node_c"], "after": ["node_a", "node_a", "node_b", "node_b", "node_c", "node_c"]}

![UJ-PIPELINE-006-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-2.png)
![UJ-PIPELINE-006-2-variable.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-2-variable.png)

## Step 3 ✔ ELITEA-1361 / 2014: edit USER MESSAGE in YAML, Flow shows it, Save and reload keep the HITL configuration

- ✔ Flow shows "Please verify" after the YAML edit → ["Please verify", "node_a", "node_b", "node_c", "hitl_edit"]
- ✔ after Save and reload: user message, three routes and edit state key are restored → ["Please verify", "node_a", "node_b", "node_c", "hitl_edit"]
- ℹ Input field location (dev: top of the panel; NG: ADVANCED section, user-call row 9) → 1

![UJ-PIPELINE-006-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-3.png)
![UJ-PIPELINE-006-3-reloaded.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-3-reloaded.png)

## Step 4 ✔ ELITEA-1356: HITL as entry point pauses at once and Approve runs the Approve node

- ✔ Review carries the Entrypoint badge → ["End", "Review/Human-in-the-loop/Entrypoint", "node_a/LLM", "node_b/LLM", "node_c/LLM"]
- ✔ the run pauses with the review message (the Fixed text saved in step 3) and three buttons → "Please verify\n\nApprove\nEdit\nReject"
- ✔ Approve runs node_a (marker APPROVE only) → "Ref: QA5-12181212-APPROVE"

![UJ-PIPELINE-006-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-4.png)

## Step 5 ✔ ELITEA-1331: "{" in the State Modifier template and the Router condition opens no dropdown

- ✔ State Modifier: "{" shows no state-variable dropdown → ""
- ✔ State Modifier: "{{ project_id }}" is accepted literally → "{{ state_2 + 10 }}{{ project_id }}"
- ✔ Router: "{" shows no dropdown and is typed literally → ""

![UJ-PIPELINE-006-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-5.png)
![UJ-PIPELINE-006-5-router.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-5-router.png)
![UJ-PIPELINE-006-5-state-modifier.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-5-state-modifier.png)

## Step 6 ✘ (no ID) Router and Decision fallbacks: no route matches, route to END, no fitting step

- ✔ Router with no matching route goes to the default node (General) → "Ref: QA5-12181212-GENERAL\n\nHow to proceed? To resume the pipeline - type anything..."
- ✔ Router route to END ends the run with no node reply → "hargavi Patel\nhello there\nless than a minute ago\nElitea\nWorked for <1s\n\nPipeline completed.\n\nFinal state (1 keys)\nless than a minute ago\nRuns (1)\n\nGPT-5.6-Terra"
- ✘ dev shows a reply bubble "END" for the route to END (NG shows "Pipeline completed.") `[D3]` → "hargavi Patel\nhello there\nless than a minute ago\nElitea\nWorked for <1s\n\nPipeline completed.\n\nFinal state (1 keys)\nless than a minute ago\nRuns (1)\n\nGPT-5.6-Terra"
- ✔ Decision with no fitting step goes to the default output (General) → "Ref: QA5-12181212-GENERAL"

![UJ-PIPELINE-006-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-6.png)
![UJ-PIPELINE-006-6-decnofit.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-6-decnofit.png)
![UJ-PIPELINE-006-6-nomatch.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-6-nomatch.png)
![UJ-PIPELINE-006-6-toend.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-6-toend.png)

## Step 7 ✘ ELITEA-1363 / 1367: Swarm agent runs the HITL pipeline, pauses with Approve / Edit / Reject and Approve completes

- ✘ the Swarm agent turn does not stop with the "current execution path" error (#2020) `[D1]` → "Chats\nQA5-J6-swarm-12181212\nThota Bhargavi Patel\nPlease review this document: Refund order 5001 for 20 EUR\n2 minutes ago\nElitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\n1 minute ago\n\nGPT-5.6-Terra\n\nTo completion"
- ✘ the run pauses at the HITL node with Approve, Edit and Reject `[D1]` → "Chats\nQA5-J6-swarm-12181212\nThota Bhargavi Patel\nPlease review this document: Refund order 5001 for 20 EUR\n2 minutes ago\nElitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\n1 minute ago\n\nGPT-5.6-Terra\n\nTo completion"

![UJ-PIPELINE-006-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-7.png)
![UJ-PIPELINE-006-7-swarm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-7-swarm.png)

## Step 8 ✘ ELITEA-1364: Swarm agent with two HITL nodes pauses twice and completes

- ✘ the first HITL pause shows Approve and Reject (#2020 stops it on NG) `[D1]` → "Chats\nQA5-J6-swarm2-12181212\nThota Bhargavi Patel\nPlease review this document: Refund order 6001 for 30 EUR\n2 minutes ago\nElitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\n1 minute ago\n\nGPT-5.6-Terra\n\nTo completion"

![UJ-PIPELINE-006-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-8.png)
![UJ-PIPELINE-006-8-swarm2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-8-swarm2.png)

## Step 9 ✘ ELITEA-1365: from the Chat page, pick the Swarm agent with # and reach the HITL pause

- ✔ the # picker lists the Swarm agent → "INES\nQA5-J6-swarm-12151504\nAgent\nQA5-J6-swarm-12151519\nAgent\nQA5-J6-swarm-12181016\nAgent\nQA5-J6-swarm-12181020\nAgent\nQA5-J6-swarm-12181212\nAgent\nQA5-J6-swarm-141259\nAgent\n\nGPT-5.6-Terra\n\nTo completion"
- ✘ the Chat page run pauses at the HITL node instead of the "current execution path" error `[D1]` → "Chats\nQA5-J6-swarm-12181212\nThota Bhargavi Patel\n Please review this document: Refund order 9001 for 70 EUR\n2 minutes ago\nElitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\n1 minute ago\n\nGPT-5.6-Terra\n\nTo completion"

![UJ-PIPELINE-006-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-9.png)
![UJ-PIPELINE-006-9-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-9-chat.png)

## Step 10 ✘ ELITEA-2443: parent pipeline with an Agent node shares state_1 and state_2 with the child pipeline

- ✘ the run is not stopped by the "current execution path" error (#2020) `[D1]` → "Chats\nQA5-J6-parent-12181212\nThota Bhargavi Patel\nstart\n1 minute ago\nElitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\n1 minute ago\nRuns (1)\n\nGPT-5.6-Terra"
- ✘ parent prints state_1=from-parent and state_2=11 after the child ran `[D1]` → "Chats\nQA5-J6-parent-12181212\nThota Bhargavi Patel\nstart\n1 minute ago\nElitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\n1 minute ago\nRuns (1)\n\nGPT-5.6-Terra"

![UJ-PIPELINE-006-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-10.png)
![UJ-PIPELINE-006-10-parent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-006-10-parent.png)

