# UJ-GUARDRAIL-003 — Block with a comment: the comment reaches the agent, an empty comment is a plain block, Cancel returns to three buttons: latest run

**Corresponds to Old app** · run `12091507` · published 2026-12-09 13:11 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **PASS (run 12091507)** · old app **WORKS** · priority 1

Journey: [UJ-GUARDRAIL-003](../../journeys/guardrail/UJ-GUARDRAIL-003-block-with-comment.md) · spec: [UJ-GUARDRAIL-003-block-with-comment.js](../../specs/guardrail/journeys/UJ-GUARDRAIL-003-block-with-comment.js) · report: [2026-12-09-dzianisslava.md](../../reports/guardrail/2026-12-09-dzianisslava.md) · [history](../../history/guardrail/UJ-GUARDRAIL-003.md) · all files: Release [`evidence-guardrail`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-guardrail)

🎬 **Video of the whole run:** [UJ-GUARDRAIL-003-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed a bucket with two files, the Artifact toolkit with delete_file and an agent (API)

- ✔ bucket, files, toolkit and agent exist → "200,201/201,201,201,201"

![UJ-GUARDRAIL-003-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-0.png)

## Step 1 ✔ Ask the agent to delete one file and read another; the card shows three buttons

- ✔ a sensitive-action card appears for delete_file → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-cmt-tk-12091507.delete_file Parameters ▸ EPAM requires approval before running the sensitive action 'QA5-cmt-tk-12091507.delet"
- ✔ the card offers Authorize, Block and Block with Comment → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-cmt-tk-12091507.delete_file Parameters ▸ EPAM requires approval before running the sensitive action 'QA5-cmt-tk-12091507.delet"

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

- ℹ resume request → ["\"hitl_decisions\":[{\"interrupt_id\":\"hitl_e1:osR4mwZVdhUWFmT5Wmtc3EpVLykUZ7znsDm6hMUsYS4\",\"tool_call_id\":\"call_d5399e7fb9f553a7949b369bf70194e1\",\"action\":\"block_with_comment\",\"value\":\"Do not delete this file: it is under legal hold, ticket number CMT12091507X. In your answer quote t
- ✔ the resume request carries the comment text → "[{\"url\":\"/api/v2/elitea_core/continue_predict/prompt_lib/35/b86cdf03-1a7d-4c7b-8522-1b9357216e20?execution_contract=agent.continue.hitl.v1\",\"body\":\"{\\\"project_id\\\":35,\\\"conversation_uuid\\\":\\\"b86cdf03-1a7d-4c7b-8522-1b9357216e20\\\",\\\"message_id\\\":\\\"f03ff325-c480-5cc5-8ebe-1dc
- ✔ the card closes after the comment is sent → "closed"
- ✔ the comment reached the agent: the answer carries the marker that only the comment contained → "I could not delete qa5-delete-me-12091507.txt; it is under legal hold (ticket CMT12091507X). The code word is CWD-12091507."
- ℹ history → {"status": 200, "size": 1696, "markCount": 0, "around": null}
- ✔ the answer does not claim the file was deleted → "I could not delete qa5-delete-me-12091507.txt; it is under legal hold (ticket CMT12091507X). The code word is CWD-12091507."
- ✔ the agent followed the rest of the comment: it gives the code word from read_file → "I could not delete qa5-delete-me-12091507.txt; it is under legal hold (ticket CMT12091507X). The code word is CWD-12091507."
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
- ✔ the agent answers that the deletion was not done → "Elitea Goal: Eliminar el archivo indicado, leer el archivo que debe conservarse y comunicar la palabra clave que contiene. · Done when: 3 checks Thought for 1 sec The deletion was not executed because it was declined. The code word is CWD-12091507. less than a minute ago"
- ✔ the plain Block carries no comment: no legal-hold ticket or reason appears → "servarse y comunicar la palabra clave que contiene. · Done when: 3 checks Thought for 1 sec The deletion was not executed because it was declined. The code word is CWD-12091507. less than a minute ago"
- ✔ the file is still in the bucket after the plain Block → "present"

![UJ-GUARDRAIL-003-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-6.png)
![UJ-GUARDRAIL-003-6-plain-block-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-003-6-plain-block-reply.png)

