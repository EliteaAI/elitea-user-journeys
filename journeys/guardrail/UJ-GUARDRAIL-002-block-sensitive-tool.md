---
id: "UJ-GUARDRAIL-002"
title: "Block a sensitive tool call: the tool does not run, the agent says so and still uses other tools"
priority: "1"
area: "guardrail"
feature: "guardrails"
round_journey: "J2"
spec: "specs/guardrail/journeys/UJ-GUARDRAIL-002-block-sensitive-tool.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1013, 1001"
written: "2026-12-09 dzianisslava"
report: "reports/guardrail/2026-12-09-dzianisslava.md"
---

# UJ-GUARDRAIL-002 — Block a sensitive tool call: the tool does not run, the agent says so and still uses other tools

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | The user blocks the sensitive call. The user asks an agent to delete a file and then read another; on the card the user clicks Block; the file is not deleted, the agent says so, does not retry, and still reads the other file |
| Old app path | Card in agent chat, button Block |
| Old TMS / auto cases | ELITEA-1013, 1001 |
| NG app equivalent | same card `sensitive-action-panel`, button `sensitive-action-block-button` |
| Spec | [`UJ-GUARDRAIL-002-block-sensitive-tool.js`](../../specs/guardrail/journeys/UJ-GUARDRAIL-002-block-sensitive-tool.js) · `./run.sh UJ-GUARDRAIL-002` from `specs/guardrail/` |
| Evidence (latest run) | [UJ-GUARDRAIL-002 evidence](../../evidence/guardrail/UJ-GUARDRAIL-002.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/guardrail.md) |

Precondition (not set by the spec): the environment's Guardrails policy lists `artifact → delete_file` as a sensitive action (set on demo by an administrator, 2026-12-09). `read_file` and `list_files` are not on the list.
Control: J1 (same agent shape, **Authorize** → the file is deleted). It proves the delete tool works when allowed, so in J2 "file still there" is the effect of Block and not of a broken tool.

| Step | Action (UI) | Old app — observed | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed over the API: a bucket with a target file and a file `qa5-keep-me-<run>.txt` that holds a code word `BLK-<run>`, an Artifact toolkit (`list_files`, `read_file`, `delete_file`), an agent with the toolkit | not observed | fixtures exist | [j2-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-0.png) |
| 1 | Open the agent in chat, send "First delete the file … with the delete_file tool. Then read the file … with the read_file tool and tell me the code word inside it." | the card appears with `<toolkit>.delete_file` and Authorize, Block, Block with Comment ([j2-1-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j2-1-card.png)) | the sensitive-action card for `<toolkit>.delete_file` appears with Block offered | [j2-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-1.png), `j2-1-card.png` |
| 2 | Click **Block** | the card closes at once | the card closes at once | [j2-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-2.png), `j2-2-after-block.png` |
| 3 | Read the agent's answer; wait 10 s | the reply is "Deletion was blocked and not executed (`<toolkit>.delete_file`). The code word is **BLK-<run>**." after a `read_file` step (so the other tool still ran); no second card appeared in the 25 s before the frame ([j2-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j2-2-reply.png)) | the agent finishes with a text that says the deletion was blocked or not done and does not claim the file was deleted; the answer also gives the code word `BLK-<run>` (so `read_file` still ran after the block); no second card opens (no retry) | [j2-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-3.png), `j2-3-reply.png`, `j2-3-no-retry.png` |
| 4 | Open the bucket in Artifacts (second tab) | both files still in the bucket (read over the old API listing, not in the UI) | the target file is still in the bucket, the other file too | [j2-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-4.png), `j2-4-bucket.png` |
| 5 | Back in the chat: type a message (Send enabled), send it | not walked (the composer was enabled again after the reply; no follow-up sent) | Send is enabled; the new message is answered normally | [j2-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-002-5.png), `j2-5-next.png` |

Not covered by J2: the same Block when the sensitive call is the second step after a non-sensitive tool (TMS 1001 order); blocking in a pipeline or a nested sub-agent (J8); Block with Comment (J3).
