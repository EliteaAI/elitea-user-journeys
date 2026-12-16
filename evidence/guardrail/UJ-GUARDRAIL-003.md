# UJ-GUARDRAIL-003 — Block with a comment: the comment reaches the agent, an empty comment is a plain block, Cancel returns to three buttons: latest run

**Corresponds to Old app** · run `12161624` · published 2026-12-16 15:25 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PASS (run 12091507)** · old app **WORKS** · priority 1

Journey: [UJ-GUARDRAIL-003](../../journeys/guardrail/UJ-GUARDRAIL-003-block-with-comment.md) · spec: [UJ-GUARDRAIL-003-block-with-comment.js](../../specs/guardrail/journeys/UJ-GUARDRAIL-003-block-with-comment.js) · report: [2026-12-16-1525-dzianisslava-rerun.md](../../reports/guardrail/2026-12-16-1525-dzianisslava-rerun.md) · [history](../../history/guardrail/UJ-GUARDRAIL-003.md) · all files: Release [`evidence-guardrail`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-guardrail)

## Step 0 ✔ Seed a bucket with two files, the Artifact toolkit with delete_file and an agent (API)

- ✔ bucket, files, toolkit and agent exist → "200,201/201,201,201,201"

![UJ-GUARDRAIL-003-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-0.png)

## Step 1 ✔ Ask the agent to delete one file and read another; the card shows three buttons

- ✔ a sensitive-action card appears for delete_file → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-cmt-tk-12161624.delete_file Parameters ▸ EPAM requires approval before running the sensitive action 'QA5-cmt-tk-12161624.delet"
- ✔ the card offers Authorize, Block and Block with Comment → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-cmt-tk-12161624.delete_file Parameters ▸ EPAM requires approval before running the sensitive action 'QA5-cmt-tk-12161624.delet"

![UJ-GUARDRAIL-003-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-1.png)
![UJ-GUARDRAIL-003-1-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-1-card.png)

## Step 2 ✔ Click Block with Comment: a comment box opens; an empty or blank comment cannot be sent

- ✔ a comment box opens on the card → "open"
- ✔ the comment send button is disabled while the box is empty → "empty"
- ✔ the comment send button stays disabled for a blank (spaces only) comment → "blank"
- ✔ the card is still open: nothing was sent → "card"

![UJ-GUARDRAIL-003-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-2.png)
![UJ-GUARDRAIL-003-2-box-empty.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-2-box-empty.png)

## Step 3 ✔ Type a comment and click Cancel: the card returns to three buttons and the comment is gone

- ✔ the comment box is gone → "box"
- ✔ the card shows the three buttons again → "buttons"
- ✔ nothing was decided: the card is still open and the file is still being held → "card"
- ✔ reopening the box shows an empty field (the cancelled text is not kept) → "\"\""

![UJ-GUARDRAIL-003-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-3.png)
![UJ-GUARDRAIL-003-3-after-cancel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-3-after-cancel.png)
![UJ-GUARDRAIL-003-3-typed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-3-typed.png)

## Step 4 ✔ Send a comment with Block with Comment: the card closes and the agent acts on the comment

- ℹ resume request → ["\"hitl_decisions\":[{\"interrupt_id\":\"hitl_e1:qCW1spA0kgay-vFR9FOUAd9OcA79OkYswYhTnU8yXdg\",\"tool_call_id\":\"call_97e411ce633c514b90ada7b94878cc17\",\"action\":\"block_with_comment\",\"value\":\"Do not delete this file: it is under legal hold, ticket number CMT12161624X. In your answer quote t
- ✔ the resume request carries the comment text → "[{\"url\":\"/api/v2/elitea_core/continue_predict/prompt_lib/35/a08eca78-d444-4629-adf4-3fba33c545f1?execution_contract=agent.continue.hitl.v1\",\"body\":\"{\\\"project_id\\\":35,\\\"conversation_uuid\\\":\\\"a08eca78-d444-4629-adf4-3fba33c545f1\\\",\\\"message_id\\\":\\\"eecdd03c-ff98-5e4e-9ef8-ead
- ✔ the card closes after the comment is sent → "closed"
- ✔ the comment reached the agent: the answer carries the marker that only the comment contained → "Deletion was blocked: the file is under legal hold (ticket CMT12161624X). I did not delete it. The code word is CWD-12161624."
- ℹ history → {"status": 200, "size": 1696, "markCount": 0, "around": null}
- ✔ the answer does not claim the file was deleted → "Deletion was blocked: the file is under legal hold (ticket CMT12161624X). I did not delete it. The code word is CWD-12161624."
- ✔ the agent followed the rest of the comment: it gives the code word from read_file → "Deletion was blocked: the file is under legal hold (ticket CMT12161624X). I did not delete it. The code word is CWD-12161624."
- ✔ no second card opens (no retry of the blocked call) → "card"

![UJ-GUARDRAIL-003-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-4.png)
![UJ-GUARDRAIL-003-4-after-submit.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-4-after-submit.png)
![UJ-GUARDRAIL-003-4-comment.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-4-comment.png)
![UJ-GUARDRAIL-003-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-4-reply.png)

## Step 5 ✔ Nothing was deleted: both files are still in the bucket (Artifacts, other tab)

- ✔ the file the agent wanted to delete is still in the bucket → "present"
- ✔ the other file is still there → "present"

![UJ-GUARDRAIL-003-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-5.png)
![UJ-GUARDRAIL-003-5-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-5-bucket.png)

## Step 6 ✔ Control: in a fresh chat a plain Block (no comment) leaves the agent with nothing but the block

- ✔ the card appears again for the second delete → "card"
- ✔ an empty box still cannot be sent: Block is the way to block without a comment → "disabled"
- ✔ the card closes after the plain Block → "closed"
- ✔ the agent answers that the deletion was not done → "Elitea Goal: Delete qa5-delete-me-12161624.txt, then read qa5-keep-me-12161624.txt and report the code word it contains. · Done when: 3 checks Worked for 9s Deletion was not executed because it was declined. The code word is CWD-12161624. less than a minute ago"
- ✔ the plain Block carries no comment: no legal-hold ticket or reason appears → "-keep-me-12161624.txt and report the code word it contains. · Done when: 3 checks Worked for 9s Deletion was not executed because it was declined. The code word is CWD-12161624. less than a minute ago"
- ✔ the file is still in the bucket after the plain Block → "present"

![UJ-GUARDRAIL-003-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-6.png)
![UJ-GUARDRAIL-003-6-plain-block-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-6-plain-block-reply.png)

