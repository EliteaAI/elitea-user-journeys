# UJ-GUARDRAIL-009 — Several sensitive calls in one turn are asked one after another, and the chat input stays locked while a card is open: latest run

**KNOWN** · run `12101221` · published 2026-12-10 09:34 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **KNOWN (run 12101221; only D10 failed; first run 12101217 FAIL for a spec reason)** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-GUARDRAIL-009](../../journeys/guardrail/UJ-GUARDRAIL-009-several-sensitive-tools.md) · spec: [UJ-GUARDRAIL-009-several-sensitive-tools.js](../../specs/guardrail/journeys/UJ-GUARDRAIL-009-several-sensitive-tools.js) · report: [2026-12-09-dzianisslava.md](../../reports/guardrail/2026-12-09-dzianisslava.md) · [history](../../history/guardrail/UJ-GUARDRAIL-009.md) · all files: Release [`evidence-guardrail`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-guardrail)

🎬 **Video of the whole run:** [UJ-GUARDRAIL-009-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D10** reproduced

## Step 0 ✔ Seed a bucket with four files, the Artifact toolkit (delete_file, create_new_bucket) and an agent (API)

- ✔ bucket, files, toolkit and agent exist → "200,201/201/201/201,201,201,201"

![UJ-GUARDRAIL-009-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-0.png)

## Step 1 ✔ Ask for two different sensitive actions in one message: the first card is for create_new_bucket, nothing is done yet

- ✔ a sensitive-action card appears for the first call, create_new_bucket → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-multi-tk-12101221.create_new_bucket Parameters ▾ bucket_name: qa5-made-12101221 expiration_measure: days expiration_value: 7 EPAM requires approva"
- ✔ the delete_file call is not asked yet: one card at a time → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-multi-tk-12101221.create_new_bucket Parameters ▾ bucket_name: qa5-made-12101221 expiration_measure: days expiration_value: 7 EPAM requires approva"
- ✔ Authorize, Block and Block with Comment are offered → "buttons"

![UJ-GUARDRAIL-009-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-1.png)
![UJ-GUARDRAIL-009-1-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-1-card.png)

## Step 2 ✔ While the first card is open the input is locked: Send is disabled and Enter sends nothing

- ✔ the card is still open → "open"
- ✔ the Send button is disabled while the card is open → "disabled"
- ✔ pressing Enter sends nothing while the card is open → "messages 2 → 2"

![UJ-GUARDRAIL-009-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-2.png)
![UJ-GUARDRAIL-009-2-lock.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-2-lock.png)

## Step 3 ✔ Authorize the first card: it closes and a second card appears for delete_file

- ✔ a second card appears after the first one is authorized → "card"
- ✔ the second card is for delete_file and names the file → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-multi-tk-12101221.delete_file Parameters ▾ filename: qa5-seq-12101221.txt EPAM requires approval before running the sensitive action 'QA5-multi-tk-12101221.delete_file'. Authorize Block "
- ✔ while the second card waits the file is still in the bucket → "present"
- ✔ the input is locked again for the second card (Send disabled, Enter sends nothing) → "card true, send disabled true, messages 2 → 2"

![UJ-GUARDRAIL-009-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-3.png)
![UJ-GUARDRAIL-009-3-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-3-bucket.png)
![UJ-GUARDRAIL-009-3-lock.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-3-lock.png)
![UJ-GUARDRAIL-009-3-second-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-3-second-card.png)

## Step 4 ✘ Authorize the second card: the turn finishes, the file is gone and the input is free again

- ✔ the second card closes after Authorize → "closed"
- ✔ the turn finishes without a third card → "finished"
- ✔ the answer reports on both calls: create_new_bucket and delete_file with the file name → "create_new_bucket returned: “Could not create the bucket: this runtime has no access to the platform's bucket API (a desktop or pipeline run without it). Nothing was created; ask the user to create the bucket in the product.” delete_file returned: “File qa5-seq-12101221.txt deleted successfully.”"
- ✘ create_new_bucket works after Authorize (the answer does not say it could not create the bucket) `[D10]` → "create_new_bucket returned: “Could not create the bucket: this runtime has no access to the platform's bucket API (a desktop or pipeline run without it). Nothing was created; ask the user to create the bucket in the product.” delete_file returned: “File qa5-seq-12101221.txt deleted successfully.”"
- ✔ the file is gone from the bucket after Authorize → "gone"
- ✔ the other files are untouched → "{\"seq\":false,\"a\":true,\"b\":true,\"keep\":true}"
- ✔ the Send button is enabled again → "enabled"

![UJ-GUARDRAIL-009-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-4.png)
![UJ-GUARDRAIL-009-4-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-4-bucket.png)
![UJ-GUARDRAIL-009-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-4-reply.png)

## Step 5 ✔ A new message asks for the same tool twice: the second call of the same tool is asked too

- ✔ a card appears for the first delete_file call (a new turn asks again) → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-multi-tk-12101221.delete_file Parameters ▾ filename: qa5-repa-12101221.txt EPAM requires approval before running the sensitive action 'QA5-multi-t"
- ✔ the second delete_file call of the same turn gets its own card (v1 asks for every call) → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-multi-tk-12101221.delete_file Parameters ▾ filename: qa5-repb-12101221.txt EPAM requires approval before running the sensitive action 'QA5-multi-t"
- ✔ the turn then finishes without a third card → "finished"
- ✔ both files are gone from the bucket and the keep file stays → "{\"seq\":false,\"a\":false,\"b\":false,\"keep\":true}"

![UJ-GUARDRAIL-009-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-5.png)
![UJ-GUARDRAIL-009-5-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-5-bucket.png)
![UJ-GUARDRAIL-009-5-first-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-5-first-card.png)
![UJ-GUARDRAIL-009-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-5-reply.png)
![UJ-GUARDRAIL-009-5-second-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-5-second-card.png)

## Step 6 ✔ The chat works again: a new message is answered

- ✔ the Send button is enabled → "enabled"
- ✔ a new message is answered normally → "PING MUL-12101221"

![UJ-GUARDRAIL-009-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-6.png)
![UJ-GUARDRAIL-009-6-next.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-6-next.png)

