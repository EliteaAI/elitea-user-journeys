# UJ-GUARDRAIL-002 — Block a sensitive tool call: the tool does not run, the agent says so and still uses other tools: latest run

**Corresponds to Old app** · run `12091357` · published 2026-12-09 13:11 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **PASS** · old app **WORKS** · priority 1

Journey: [UJ-GUARDRAIL-002](../../journeys/guardrail/UJ-GUARDRAIL-002-block-sensitive-tool.md) · spec: [UJ-GUARDRAIL-002-block-sensitive-tool.js](../../specs/guardrail/journeys/UJ-GUARDRAIL-002-block-sensitive-tool.js) · report: [2026-12-09-dzianisslava.md](../../reports/guardrail/2026-12-09-dzianisslava.md) · [history](../../history/guardrail/UJ-GUARDRAIL-002.md) · all files: Release [`evidence-guardrail`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-guardrail)

🎬 **Video of the whole run:** [UJ-GUARDRAIL-002-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed a bucket with two files, the Artifact toolkit with delete_file and an agent (API)

- ✔ bucket, files, toolkit and agent exist → "200,201/201,201,201,201"

![UJ-GUARDRAIL-002-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-0.png)

## Step 1 ✔ Ask the agent in chat to delete one file and then read another; the card appears

- ✔ a sensitive-action card appears for delete_file → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-block-tk-12091357.delete_file Parameters ▸ EPAM requires approval before running the sensitive action 'QA5-block-tk-12091357.d"
- ✔ Block is offered → "button"

![UJ-GUARDRAIL-002-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-1.png)
![UJ-GUARDRAIL-002-1-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-1-card.png)

## Step 2 ✔ Click Block: the card closes at once and the chat is free again

- ✔ the card closes after Block → "closed"

![UJ-GUARDRAIL-002-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-2.png)
![UJ-GUARDRAIL-002-2-after-block.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-2-after-block.png)

## Step 3 ✔ The agent says the action was blocked, does not retry it, and still uses another tool

- ✔ the agent finishes its turn with an answer → "The deletion was not executed. The code word is BLK-12091357."
- ✔ the answer acknowledges that the deletion was blocked or not done → "The deletion was not executed. The code word is BLK-12091357."
- ✔ the answer does not claim the file was deleted → "The deletion was not executed. The code word is BLK-12091357."
- ✔ another tool still ran: the answer gives the code word from read_file → "The deletion was not executed. The code word is BLK-12091357."
- ✔ the agent does not ask to delete again (no second card) → "no card"

![UJ-GUARDRAIL-002-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-3.png)
![UJ-GUARDRAIL-002-3-no-retry.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-3-no-retry.png)
![UJ-GUARDRAIL-002-3-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-3-reply.png)

## Step 4 ✔ Nothing was deleted: both files are still in the bucket (Artifacts, other tab)

- ✔ the file the agent wanted to delete is still in the bucket → "present"
- ✔ the other file is still there → "present"

![UJ-GUARDRAIL-002-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-4.png)
![UJ-GUARDRAIL-002-4-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-4-bucket.png)

## Step 5 ✔ The chat works again: Send is enabled and a new message is answered

- ✔ the Send button is enabled → "enabled"
- ✔ a new message is answered normally → "PING BLK-12091357"

![UJ-GUARDRAIL-002-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-5.png)
![UJ-GUARDRAIL-002-5-next.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-5-next.png)

