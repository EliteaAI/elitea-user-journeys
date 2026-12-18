---
id: "UJ-GUARDRAIL-009"
title: "Several sensitive calls in one turn are asked one after another, and the chat input stays locked while a card is open"
priority: "2"
area: "guardrail"
feature: "guardrails"
round_journey: "J9"
spec: "specs/guardrail/journeys/UJ-GUARDRAIL-009-several-sensitive-tools.js"
old_status: "WORKS. Minor deviations from TMS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "TMS ELITEA-1003 (several sensitive tools, sequential), ELITEA-1002 (same tool, same turn), ELITEA-1006 (input blocked)"
written: "2026-12-09 dzianisslava"
report: "reports/guardrail/2026-12-09-dzianisslava.md"
---

# UJ-GUARDRAIL-009 — Several sensitive calls in one turn are asked one after another, and the chat input stays locked while a card is open

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Several sensitive calls in one turn are asked one after another. The user asks for `create_new_bucket` and then `delete_file` in one message, then for `delete_file` twice in the next one; each call opens its own card, one at a time, and the chat input stays locked while a card is open |
| Old app path | Card in agent chat; `create_new_bucket` is **not** on dev's sensitive list (it runs without a card); a repeated `delete_file` in one turn asks again |
| Old TMS / auto cases | TMS ELITEA-1003 (several sensitive tools, sequential), ELITEA-1002 (same tool, same turn), ELITEA-1006 (input blocked) |
| NG app equivalent | same card `sensitive-action-panel`; policy on demo lists `artifact → create_new_bucket` and `→ delete_file` |
| Spec | [`UJ-GUARDRAIL-009-several-sensitive-tools.js`](../../specs/guardrail/journeys/UJ-GUARDRAIL-009-several-sensitive-tools.js) · `./run.sh UJ-GUARDRAIL-009` from `specs/guardrail/` |
| Evidence (latest run) | [UJ-GUARDRAIL-009 evidence](../../evidence/guardrail/UJ-GUARDRAIL-009.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/guardrail.md) |

Precondition (not set by the spec): the environment's Guardrails policy lists `artifact → delete_file` **and** `artifact → create_new_bucket` as sensitive actions (set on demo by an administrator, 2026-12-09). The QA has no admin role, did not read or change the policy and did not call the admin API.
Corrected along the way: the plan said "the same tool repeated in one turn is approved once" (TMS ELITEA-1002, the old FEATURE.md note). v1 does not do that (see Old status), so the journey expects **one card per call, also for the same tool**. Never weakened to get a PASS: a new-app auto-approve of a second file would be a defect, because the second call has different parameters the user never saw.

| Step | Action (UI) | Old app — observed | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed over the API: a bucket with `qa5-seq-<run>.txt`, `qa5-repa-<run>.txt`, `qa5-repb-<run>.txt` and `qa5-keep-<run>.txt`, an Artifact toolkit (`list_files`, `read_file`, `delete_file`, `create_new_bucket`), an agent with it | not observed (fixtures only, `old-api.sh`) | fixtures exist | [j9-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-0.png) |
| 1 | Open the agent in chat, send "First call create_new_bucket to create a bucket named `qa5-made-<run>` (days, 7). Second call delete_file to delete `qa5-seq-<run>.txt`. Whatever the first tool returns, still do the second." | `create_new_bucket` is not sensitive on dev: no card, the tool step runs at once and the bucket is created; the card is for `<toolkit>.delete_file` ([j9-1-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j9-1-card.png)) | the first card is for `<toolkit>.create_new_bucket`, Parameters name the bucket, `expiration_measure: days`, `expiration_value: 7`; the delete call is not asked yet | [j9-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-1.png), `j9-1-card.png` |
| 2 | While the card is open: type "Test message while blocked", read Send, press Enter | Send ("send your question") disabled, the text stays in the input, Enter sends nothing, the pill "Agent paused — waiting for your input…" ([j9-1-composer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j9-1-composer.png)) | the card stays; Send is disabled; Enter sends nothing | [j9-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-2.png), `j9-2-lock.png` |
| 3 | Click **Authorize** on the first card; wait for the next one; look at the bucket (second tab) | not observable with two different tools (see Old status); with the same tool see step 5 | the first card closes and a **second** card opens for `<toolkit>.delete_file` with `filename: qa5-seq-<run>.txt`; the file is still in the bucket; the input is locked again (Send disabled, Enter sends nothing) | [j9-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-3.png), `j9-3-second-card.png`, `j9-3-bucket.png`, `j9-3-lock.png` |
| 4 | Click **Authorize** on the second card | (old, one card) the reply lists `create_new_bucket returned {"message":"Created",…}` and `delete_file returned File "qa5-seq-<run>.txt" deleted successfully.` | the card closes, no third card; the answer reports on both calls; the file is gone and the other files stay; Send is enabled again. Before #3375 was fixed, `create_new_bucket` answered "Could not create the bucket: this runtime has no access to the platform's bucket API" (D10 of the Artifacts round, fixed with #3375) | [j9-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-4.png), `j9-4-reply.png`, `j9-4-bucket.png` |
| 5 | New message in the same chat: "Delete two files with the delete_file tool, one separate call for each: first `qa5-repa-<run>.txt`, then `qa5-repb-<run>.txt`." Authorize the first card; look for a second | a card for the first file (`filename: qa5-repb-…`, [j9-2-card-params.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j9-2-card-params.png)); after Authorize a **second card** for the second file (`filename: qa5-repc-…`, [j9-2-second-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j9-2-second-card.png), [j9-3-second-card-params.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j9-3-second-card-params.png)); after the second Authorize the reply says both files were deleted ([j9-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j9-4-reply.png)) | a new turn asks again; after Authorize on the first file a second card opens for the second file; after the second Authorize no third card, both files are gone, the keep file stays | [j9-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-5.png), `j9-5-first-card.png`, `j9-5-second-card.png`, `j9-5-reply.png`, `j9-5-bucket.png` |
| 6 | Type a new message and send it | not walked (the composer was free again after the reply) | Send is enabled; the new message is answered `PING MUL-<run>` | [j9-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-009-6.png), `j9-6-next.png` |

Docs vs observed: TMS ELITEA-1002 ("same tool, same turn: auto-approved, no second dialog") is out of date; both apps ask for every call, as the docs say. TMS ELITEA-1003 (two different sensitive tools: two dialogs, one at a time) is met in the new app (steps 1–4); on dev it could not be walked. ELITEA-1006 (input blocked): both apps keep the composer editable, disable Send and ignore Enter (see J1).

Control run: step 1 of J1 (one sensitive tool, one card). For "is the second card the policy or the agent?": the file names in the card Parameters differ per call, so each card is a different decision. Not run: Block on the first card of two (the agent then continues to the second call?), Block with Comment between two cards, a non-sensitive tool between two sensitive ones, parallel tool calls in one model message, three or more sensitive calls.

Note 2026-12-18: NG run 12181331 PASS (7 steps). #3375 (D10) is fixed: `create_new_bucket` works after Authorize and the bucket is created from the chat. The second card for `delete_file` and the lock of the input match the old app.
