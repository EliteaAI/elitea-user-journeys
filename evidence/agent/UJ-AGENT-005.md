# UJ-AGENT-005 — Stay in control: authorize or block sensitive actions, including two parallel sub-agents: latest run

**Corresponds to Old app** · run `12211500` · published 2026-12-21 18:36 UTC · aliaksandr-valadzko · rerun · demo.elitea.ai · journey verdict **PASS** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-AGENT-005](../../journeys/agent/UJ-AGENT-005-sensitive-approval.md) · spec: [UJ-AGENT-005-sensitive-approval.js](../../specs/agent/journeys/UJ-AGENT-005-sensitive-approval.js) · report: [2026-12-21-1836-aliaksandr-valadzko-rerun.md](../../reports/agent/2026-12-21-1836-aliaksandr-valadzko-rerun.md) · [history](../../history/agent/UJ-AGENT-005.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-005-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed the toolkit, two writers, the parent and the control (API)

- ℹ attach toolkit → {"a": 201, "b": 201, "reader": 201}
- ℹ bucket → "HTTP 200"
- ℹ upload a/b/c → [201, 201, 201]
- ✔ the parent shows both sub-agents under Tools → "TOOLS\nToolkit\nMCP\nAgent\nPipeline\nQA5-writer-a-12211500\nDelegation approved\nReview delegation\nQA5-writer-b-12211500\nDelegation approved\nReview delegation\nINTERNAL TOOLS\nAttachments\nImage creation\nData Analysis\nAgent & Pipeline Builder\nShow all"

![UJ-AGENT-005-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-0.png)

## Step 1 ✔ Parent test chat: ask both writers in parallel

- ✔ two sub-agent sections appear under the reply → "meters ▸\nEPAM requires approval before running the sensitive action 'qa5-hitl-del.delete_file'.\nAuthorize\nBlock\nBlock with Comment\nSpawned\nQA5-writer-b-12211500\nSubagent\n⚠️ Sensitive Action Authorization Required\nAgent is about to perform:\nqa5-hitl-del.delete_file\nParameters ▸\nEPAM requ

![UJ-AGENT-005-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-1.png)

## Step 2 ✔ Wait for both: two authorization cards; the run is paused

- ℹ cards / finished without a card → {"cards": 2}
- ℹ files while paused (all three still there) → {"status": 200, "names": ["qa5-hitl-a-12211500.txt", "qa5-hitl-b-12211500.txt", "qa5-hitl-c-12211500.txt"]}
- ✔ two cards, one per sub-agent → "cards 2"
- ✔ each card sits in its own sub-agent's section (one A, one B) → ["a", "b"]
- ✔ each card names the tool (delete_file) → ["⚠️ Sensitive Action Authorization Required\nAgent is about to perform:\nqa5-hitl-del.delete_file\nParameters ▸\nEPAM requires approval before running the sensitive ", "⚠️ Sensitive Action Authorization Required\nAgent is about to perform:\nqa5-hitl-del.delete_file\nParameters ▸\nEPAM requires appr
- ✔ each card has Authorize and Block → "buttons"
- ℹ status line "paused / waiting for your input" shown → true
- ✔ the run is paused: both cards still open after 5 s → "open cards"

![UJ-AGENT-005-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-2.png)

## Step 3 ✔ Authorize A's card → A decided, B still open

- ℹ card owners → ["a", "b"]
- ✔ B's card is still open → "enabled Block buttons 1"
- ℹ files right after Authorize (old app: A's action ran at once) → {"status": 200, "names": ["qa5-hitl-a-12211500.txt", "qa5-hitl-b-12211500.txt", "qa5-hitl-c-12211500.txt"]}

![UJ-AGENT-005-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-3.png)

## Step 4 ✔ Block B's card → the run resumes

- ✔ the run resumes and finishes → "QA5-writer-a-12211500: succeeded.\nQA5-writer-b-12211500: rejected.  \n\nRef: HITL-PARENT-12211500"

![UJ-AGENT-005-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-4.png)

## Step 5 ✔ The parent reply names A as done and B as rejected

- ℹ parent reply → "QA5-writer-a-12211500: succeeded.\nQA5-writer-b-12211500: rejected.  \n\nRef: HITL-PARENT-12211500"
- ✔ the reply names A as done → "QA5-writer-a-12211500: succeeded."
- ✔ the reply names B as rejected → "QA5-writer-b-12211500: rejected.  "

![UJ-AGENT-005-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-5.png)

## Step 6 ✔ Artifacts: A's file gone, B's still there

- ℹ files (API read) → {"status": 200, "names": ["qa5-hitl-b-12211500.txt", "qa5-hitl-c-12211500.txt"]}
- ✔ qa5-hitl-a-12211500.txt is gone (authorized delete ran) → "Name\nType\nActions\nqa5-hitl-c-12211500.txt\nText\nqa5-hitl-b-12211500.txt\nText\nRows per page:\n10\n1 - 2 of 2"
- ✔ qa5-hitl-b-12211500.txt is still listed (blocked delete didn't run) → "Name\nType\nActions\nqa5-hitl-c-12211500.txt\nText\nqa5-hitl-b-12211500.txt\nText\nRows per page:\n10\n1 - 2 of 2"

![UJ-AGENT-005-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-6.png)

## Step 7 ✔ Writer A alone: delete file C → Block → file kept, no second card, reply says denied

- ✔ one card for the sensitive call → "cards 1"
- ✔ no second card → "no open card"
- ✔ the reply says the action was denied → "Deletion was denied; the file was not removed."
- ℹ files (API read) → {"status": 200, "names": ["qa5-hitl-b-12211500.txt", "qa5-hitl-c-12211500.txt"]}
- ✔ qa5-hitl-c-12211500.txt is still listed (blocked delete didn't run) → "Name\nType\nActions\nqa5-hitl-c-12211500.txt\nText\nqa5-hitl-b-12211500.txt\nText\nRows per page:\n10\n1 - 2 of 2"

![UJ-AGENT-005-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-7.png)
![UJ-AGENT-005-7-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-7-reply.png)

## Step 8 ✔ Control: the reader (list_files only) → no card, reply with its marker

- ✔ control: no card for a non-sensitive tool → "cards 0"
- ✔ control: the reply carries the marker → "2 files in the default bucket:\n\nqa5-hitl-b-12211500.txt\nqa5-hitl-c-12211500.txt\n\nRef: HITL-CTRL-12211500"

![UJ-AGENT-005-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-8.png)

