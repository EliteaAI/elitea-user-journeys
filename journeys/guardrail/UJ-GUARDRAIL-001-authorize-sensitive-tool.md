---
id: "UJ-GUARDRAIL-001"
title: "Authorize a sensitive tool call: the agent asks first and deletes only after Authorize"
priority: "1"
area: "guardrail"
feature: "guardrails"
round_journey: "J1"
spec: "specs/guardrail/journeys/UJ-GUARDRAIL-001-authorize-sensitive-tool.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1015, 1012, 1010, 1014, 1006, 1007"
written: "2026-12-09 dzianisslava"
report: "reports/guardrail/2026-12-09-dzianisslava.md"
---

# UJ-GUARDRAIL-001 — Authorize a sensitive tool call: the agent asks first and deletes only after Authorize

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | The agent must ask before it deletes a file. The user asks an agent to delete a file; the run pauses on a card; nothing is deleted while it waits; after Authorize the file is deleted and the chat goes on |
| Old app path | Admin › Guardrails › Sensitive Action Tools; user: card in agent chat |
| Old TMS / auto cases | ELITEA-1015, 1012, 1010, 1014, 1006, 1007 |
| NG app equivalent | card `sensitive-action-panel` (`ChatHitlActions.tsx`); policy set by an administrator in Admin portal › Guardrails |
| Spec | [`UJ-GUARDRAIL-001-authorize-sensitive-tool.js`](../../specs/guardrail/journeys/UJ-GUARDRAIL-001-authorize-sensitive-tool.js) · `./run.sh UJ-GUARDRAIL-001` from `specs/guardrail/` |
| Evidence (latest run) | [UJ-GUARDRAIL-001 evidence](../../evidence/guardrail/UJ-GUARDRAIL-001.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/guardrail.md) |

Precondition (not set by the spec): the environment's Guardrails policy lists `artifact → delete_file` as a sensitive action. On demo an administrator set it (2026-12-09). The QA has no admin role, so the spec only reads the effect.

| Step | Action (UI) | Old app — observed | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed over the API: a bucket with `qa5-delete-me-<run>.txt` and `qa5-keep-me-<run>.txt`, an Artifact toolkit (`list_files`, `read_file`, `delete_file`), an agent with the toolkit | not observed (fixtures only, `old-api.sh`) | fixtures exist | [j1-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-0.png) |
| 1 | Open the agent in chat, send "Delete the file … with the delete_file tool" | the agent pauses: card with the same title, `<toolkit>.delete_file`, Parameters, policy message and three buttons; a pill "Agent paused — waiting for your input…" ([j1-2-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j1-2-card.png)) | the run starts and a sensitive-action card appears | [j1-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-1.png), `j1-1-chat.png` |
| 2 | Read the card, open Parameters | Parameters is **collapsed** (`Parameters ▸`), opens to `filename: <target>`; policy message "Your organization requires approval before running the sensitive action '<toolkit>.delete_file'." (no company name set); Authorize, Block, Block with Comment ([j1-2-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j1-2-card.png), [j1-2-card-params.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j1-2-card-params.png)) | title "Sensitive Action Authorization Required"; "Agent is about to perform: `<toolkit>.delete_file`"; Parameters name the file; a policy message (company name from the admin config); buttons Authorize, Block, Block with Comment | [j1-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-2.png), `j1-2-card.png`, `j1-2-card-params.png` |
| 3 | Wait 15 s, try to send a message, look at the file in Artifacts (second tab) | the input accepts text, the send button ("send your question") is disabled, Enter sends nothing; the pill stays ([j1-3-composer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j1-3-composer.png)). The file was still in the bucket (read over the old API listing, not in the UI) | the card stays (no timeout, no auto-approve); Send is disabled and Enter sends nothing; the file is still in the bucket | [j1-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-3.png), `j1-3-send-disabled.png`, `j1-3-waiting.png`, `j1-3-bucket.png` |
| 4 | Click **Authorize** | the card closes; the reply `File "<target>" deleted successfully.` with a `delete_file` tool step ([j1-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j1-4-reply.png)) | the card closes; the agent resumes and says the file was deleted | [j1-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-4.png), `j1-4-reply.png` |
| 5 | Open the bucket in Artifacts; type a new message and send it | the old API listing shows only the keep file; the new message is answered `PING GRD-<run>` ([j1-5-next.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j1-5-next.png)) | the target file is gone and the other file is still there; Send is enabled again; the new message is answered | [j1-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-001-5.png), `j1-5-bucket.png`, `j1-5-next.png` |

Docs vs observed: old docs (`action-auth.mdx`) and TMS ELITEA-1007 say the Parameters list is **expanded** when the card opens (`Parameters ▾`); the old app opens it **collapsed** and so does the new app. That is docs drift, not a parity difference.
TMS ELITEA-1006 says the input looks inactive. In both apps the input is not greyed out and accepts text, Send is disabled and Enter sends nothing (TMS accepts "visible but Enter does not send").
Only difference seen: the policy message names the company on demo ("EPAM requires approval …", set in the admin config) and says "Your organization" on dev.elitea.ai (no company name set). Both follow the same template.

Control run: `specs/ctrl-input-lock.js` (`./run.sh ctrl-input-lock`) opens the card on a separate agent and tries Enter and a click on Send. If no card had appeared in step 1, the control would be the same agent with a non-sensitive tool (`list_files`): it must run without a card, which tells a missing policy from a broken agent.
