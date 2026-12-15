# UJ-GUARDRAIL-001 — Authorize a sensitive tool call: the agent asks first and deletes only after Authorize: latest run

**Corresponds to Old app** · run `12091420` · published 2026-12-09 13:11 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **PASS (run 12091420)** · old app **WORKS** · priority 1

Journey: [UJ-GUARDRAIL-001](../../journeys/guardrail/UJ-GUARDRAIL-001-authorize-sensitive-tool.md) · spec: [UJ-GUARDRAIL-001-authorize-sensitive-tool.js](../../specs/guardrail/journeys/UJ-GUARDRAIL-001-authorize-sensitive-tool.js) · report: [2026-12-09-dzianisslava.md](../../reports/guardrail/2026-12-09-dzianisslava.md) · [history](../../history/guardrail/UJ-GUARDRAIL-001.md) · all files: Release [`evidence-guardrail`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-guardrail)

🎬 **Video of the whole run:** [UJ-GUARDRAIL-001-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed a bucket with two files, the Artifact toolkit with delete_file and an agent (API)

- ✔ bucket, files, toolkit and agent exist → "200,201/201,201,201,201"

![UJ-GUARDRAIL-001-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-0.png)

## Step 1 ✔ Ask the agent in chat to delete the file

- ✔ the agent starts and a sensitive-action card appears → "card visible"

![UJ-GUARDRAIL-001-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-1.png)
![UJ-GUARDRAIL-001-1-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-1-chat.png)

## Step 2 ✔ The card names the action, shows its parameters and a policy message, and offers three choices

- ✔ the title is "Sensitive Action Authorization Required" → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-guard-tk-12091420.delete_file Parameters ▸ EPAM requires approval before running the sensitive action 'QA5-guard-tk-12091420.d"
- ✔ the card says the agent is about to perform delete_file → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-guard-tk-12091420.delete_file Parameters ▸ EPAM requires approval before running the sensitive action 'QA5-guard-tk-12091420.delete_file'. Authorize Block Block with Comment"
- ℹ Parameters are collapsed when the card opens (old docs and TMS ELITEA-1007: expanded by default) → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-guard-tk-12091420.delete_file Parameters ▸ EPAM requires approval before running the sensitive action 'QA5-guard-tk-12091420.d"
- ✔ the parameters name the file the agent wants to delete → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-guard-tk-12091420.delete_file Parameters ▾ filename: qa5-delete-me-12091420.txt EPAM requires approval before running the sensitive action 'QA5-guard-tk-12091420.delete_file'. Authorize Block Block with Comment"
- ✔ a policy message is shown → "⚠️ Sensitive Action Authorization Required Agent is about to perform: QA5-guard-tk-12091420.delete_file Parameters ▾ filename: qa5-delete-me-12091420.txt EPAM requires approval before running the sensitive action 'QA5-guard-tk-12091420.delete_file'. Authorize Block Block with Comment"
- ✔ Authorize, Block and Block with comment are offered → "buttons"

![UJ-GUARDRAIL-001-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-2.png)
![UJ-GUARDRAIL-001-2-card-params.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-2-card-params.png)
![UJ-GUARDRAIL-001-2-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-2-card.png)

## Step 3 ✔ While the card waits, nothing is deleted and sending is blocked

- ✔ the card is still there after 15 s (no auto-timeout, no auto-approve) → "card visible"
- ✔ the Send button is disabled while the card is open → "disabled"
- ✔ pressing Enter in the input sends nothing while the card is open → "messages 2 → 2"
- ✔ the file is still in the bucket (Artifacts, other tab) → "present"

![UJ-GUARDRAIL-001-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-3.png)
![UJ-GUARDRAIL-001-3-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-3-bucket.png)
![UJ-GUARDRAIL-001-3-send-disabled.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-3-send-disabled.png)
![UJ-GUARDRAIL-001-3-waiting.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-3-waiting.png)

## Step 4 ✔ Authorize: the card closes, the agent resumes and reports the deletion

- ✔ the card closes after Authorize → "closed"
- ✔ the agent finishes and says the file was deleted → "File \"qa5-delete-me-12091420.txt\" deleted successfully."

![UJ-GUARDRAIL-001-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-4.png)
![UJ-GUARDRAIL-001-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-4-reply.png)

## Step 5 ✔ The file is gone from the bucket, the other file stays, and the chat works again

- ✔ the deleted file is no longer in Artifacts → "gone"
- ✔ the other file is still there → "present"
- ✔ the Send button is enabled again → "enabled"
- ✔ a new message is answered normally → "PING GRD-12091420"

![UJ-GUARDRAIL-001-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-5.png)
![UJ-GUARDRAIL-001-5-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-5-bucket.png)
![UJ-GUARDRAIL-001-5-next.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-5-next.png)

