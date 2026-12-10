> Published 2026-12-09 by dzianisslava. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/guardrail/`](../../evidence/guardrail/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-guardrail`.

# guardrails — user journeys on demo.elitea.ai (2026-12-09)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project 35, model GPT-5.6-Terra) deliver the business value of the old ELITEA guardrails feature (dev.elitea.ai)? Journeys and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`, plan `journey-candidates.md`.
Fixtures were created over the API; **every verdict was observed in the UI** and comes from a recorded run of the journey's repro spec (video, a screenshot per step and a JSON result in `evidence/`).

QA: dzianisslava · started 2026-12-09 · Build: not shown in the UI
Filed: not yet
Round status: **J1, J2, J3, J8 done; J6 run (FAIL, one divergence); J4, J5, J7, J9, J10 not run** (one journey per fresh session).

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J1 | Authorize a sensitive tool call (UJ-GUARDRAIL-001) | **PASS** (run 12091420) | Yes. The agent does not delete the file by itself: the run stops on a card, nothing is deleted while it waits, and the file is deleted only after Authorize. | `PASS` · `evidence/j1-PASS.webm` |
| J2 | Block a sensitive tool call (UJ-GUARDRAIL-002) | **PASS** | Yes. After Block the file is not deleted, the agent says the deletion was not executed, does not ask again, still reads the other file and gives its code word, and the chat works afterwards. | `PASS` · `evidence/j2-PASS.webm` |
| J3 | Block with a comment (UJ-GUARDRAIL-003) | **PASS** (run 12091507) | Yes. The comment goes to the agent (`block_with_comment` with the text) and the agent acts on it; an empty or blank comment cannot be sent (plain Block is the way), Cancel returns to the three buttons, nothing is deleted. | `PASS` · `evidence/j3-PASS.webm` |
| J6 | Blocked toolkit and blocked tool (UJ-GUARDRAIL-006) | **FAIL** (run 12091620, one check) | Mostly. The blocked toolkit type is gone from the catalogue and cannot be created (403); the blocked tool is not offered by the server and the agent says it has no such tool, while the other tool of the toolkit runs. Gap: the agent's toolkit card does not show 'Some tools are not available anymore' and still lists the blocked tool as selected. | `FAIL` · `evidence/j6-FAIL.webm` · `evidence/j6.json` |
| J8 | A sensitive tool in a pipeline run pauses for approval, and in a nested sub-agent (UJ-GUARDRAIL-008) | **PASS** (run 12100944; gate `ctrl-pipeline-gate` PASS, run 12100912) | Yes. A pipeline toolkit node on `delete_file` stops on the sensitive-action card, nothing is deleted while it waits and the file goes only after Authorize. Inside a nested sub-agent the same card appears and Block with Comment delivers the comment to the sub-agent (its ticket number and the code word come back in the pipeline's answer), nothing is deleted. New-only step: the pipeline owner must first approve the delegation to the sub-agent (see below). | `PASS` · `evidence/j8-PASS.webm` |

## Evidence per journey

**J1. The agent asks before it deletes, deletes only after Authorize** — spec `specs/j1-authorize-sensitive-tool.js`, run 12091420 → `PASS`, video `evidence/j1-PASS.webm`, result `evidence/j1.json`
- Step 0 fixtures: bucket with a target file and a control file, Artifact toolkit (`list_files`, `read_file`, `delete_file`), agent (`evidence/j1-0.png`).
- Step 1: the agent starts and the card appears (`evidence/j1-1.png`, `evidence/j1-1-chat.png`).
- Step 2: title "Sensitive Action Authorization Required", "Agent is about to perform: `<toolkit>.delete_file`", Parameters `filename: <target>`, policy message "EPAM requires approval before running the sensitive action '<toolkit>.delete_file'.", buttons Authorize, Block, Block with Comment (`evidence/j1-2-card.png`, `evidence/j1-2-card-params.png`).
- Step 3: after 15 s the card is still there; Send is disabled and Enter sends nothing; the target file is still in the bucket in Artifacts (`evidence/j1-3.png`, `evidence/j1-3-send-disabled.png`, `evidence/j1-3-bucket.png`).
- Step 4: Authorize closes the card; the agent answers `File "<target>" deleted successfully.` (`evidence/j1-4.png`, `evidence/j1-4-reply.png`).
- Step 5: the target file is gone and the control file is still there; Send is enabled again; a new message is answered (`evidence/j1-5.png`, `evidence/j1-5-bucket.png`, `evidence/j1-5-next.png`).
- Control: `specs/ctrl-input-lock.js` → `PASS` (`evidence/ctrl-input-lock-PASS.webm`, `evidence/ctrl-input-lock-1-after-enter.png`, `evidence/ctrl-input-lock-1-after-send-click.png`): with the card open the input takes text, Enter and a click on Send send nothing, Send is `disabled`.
- Old app (reference): the same journey was walked once on dev.elitea.ai, project 827 (`old/j1-2-card.png`, `old/j1-2-card-params.png`, `old/j1-3-composer.png`, `old/j1-4-reply.png`, `old/j1-5-next.png`). The card, the paused input, Authorize and the follow-up message behave the same as in the new app. Old fixtures were deleted.
- Attempts: 6 runs in all. Try 1 and 2 FAILed on a spec bug (try 1: the composer was expected to be disabled, the control run showed it stays editable; try 2: the Send check ran before text was typed and read "enabled"; the check moved after typing). Try 3 PASS. A later run (12091349) failed because another chat drove the same `demo` browser session (the reply read was `PING BLK-…` from J2), and one more (12091356) failed in step 0 for the same reason; both are not product results. Runs 12091414 and 12091420 PASS on a free session; the last one adds the privacy clipping of the frames. Earlier attempts are in `evidence/attempts/`.
- Server errors / page errors during the run: none.

**J2. The user blocks the sensitive call** — spec `specs/j2-block-sensitive-tool.js`, run 12091357 → `PASS`, video `evidence/j2-PASS.webm`, result `evidence/j2.json`
- Step 0 fixtures: bucket with a target file and a keep file holding the code word `BLK-<run>`, Artifact toolkit (`list_files`, `read_file`, `delete_file`), agent (`evidence/j2-0.png`).
- Step 1: prompt "First delete the file … with delete_file. Then read the file … with read_file and tell me the code word". The card "Sensitive Action Authorization Required" for `<toolkit>.delete_file` appears with Block (`evidence/j2-1.png`, `evidence/j2-1-card.png`).
- Step 2: Block closes the card at once (`evidence/j2-2.png`, `evidence/j2-2-after-block.png`).
- Step 3: the agent answers "The deletion was not executed. The code word is BLK-<run>." — it acknowledges the block, and `read_file` still ran after the block. After 10 s no second card (no retry) (`evidence/j2-3.png`, `evidence/j2-3-reply.png`, `evidence/j2-3-no-retry.png`).
- Step 4: in Artifacts (second tab) the target file and the keep file are both in the bucket (`evidence/j2-4.png`, `evidence/j2-4-bucket.png`).
- Step 5: Send is enabled; a new message is answered (`evidence/j2-5.png`, `evidence/j2-5-next.png`).
- Control: J1 (Authorize on the same agent shape deletes the file), so the file staying in J2 is the effect of Block.
- Attempts: 3 runs, all `PASS`. Runs 1 and 2 (12091348, 12091356) overlapped with a run of J1 from another chat in the same `demo` browser session, so their video and some frames show the other run; they are archived in `evidence/attempts/`. The final run 12091357 ran alone (checked: no other `run.sh` before and after).
- Server errors / page errors during the run: none.

**J3. The user blocks with a comment** — spec `specs/j3-block-with-comment.js`, run 12091507 → `PASS`, video `evidence/j3-PASS.webm`, result `evidence/j3.json`
- Step 1: card with Authorize, Block, Block with Comment (`evidence/j3-1.png`, `evidence/j3-1-card.png`).
- Step 2: Block with Comment opens a text box on the card; the comment send button is disabled for an empty and for a spaces-only comment; the card stays open (`evidence/j3-2.png`, `evidence/j3-2-box-empty.png`).
- Step 3: after typing and Cancel the box is gone, the three buttons are back, the card is still open, the reopened box is empty (`evidence/j3-3-typed.png`, `evidence/j3-3-after-cancel.png`).
- Step 4: the resume request has `action: block_with_comment` and the comment text; the card closes; the answer quotes the ticket that only the comment contained, does not claim a deletion, gives the code word; no second card (`evidence/j3-4-comment.png`, `evidence/j3-4-reply.png`). In the same chat the agent kept refusing a later delete because of the comment (observed in an earlier run, `evidence/attempts/j3-try6-FAIL/j3-6-error.png`): the comment stays in the conversation.
- Step 5: both files are still in the bucket (`evidence/j3-5-bucket.png`).
- Step 6 (control): in a fresh chat the empty box cannot be sent; Cancel then plain Block: the agent says the deletion was not done, no ticket, file still there (`evidence/j3-6-plain-block-reply.png`).
- Attempts: 7 runs. Tries 1–3: the agent did not repeat the marker I asked for in 3 of 4 samples (8 diagnostic runs: the comment text was in the request every time, the model quoted it in about a quarter of them), so the spec could not tell "comment lost" from "LLM ignored it". Fix: the agent's instructions now say to quote a blocked-call comment's reference number (test setup, the comment still arrives only through the card). Tries 4–5: spec bugs (a helper typo; the control in the same chat was contaminated by the legal-hold comment, moved to a fresh chat). Try 7 PASS. The earlier tries are in `evidence/attempts/`.
- Server errors / page errors during the run: none.

**J6. Blocked toolkit and blocked tool** — spec `specs/j6-blocked-toolkit-and-tool.js`, run 12091620 → `FAIL` (one check), video `evidence/j6-FAIL.webm`, result `evidence/j6.json`
- Policy (set by an administrator; the QA only looked at what a user sees): blocked toolkit `zephyr_enterprise`, blocked tool `gitlab` → `delete_file`. Old app: NOT OBSERVED (no blocked list visible to a user on dev, no admin role).
- Step 1: the catalogue search "zephyr" gives Zephyr, Zephyr Essential, Zephyr Scale, Zephyr Squad and no Zephyr Enterprise; GitLab is there (`evidence/j6-1-search-zephyr.png`, `evidence/j6-1-search-gitlab.png`).
- Step 2: creating a `zephyr_enterprise` toolkit (also `Zephyr_Enterprise`) → 403 `toolkit type "zephyr_enterprise" is blocked by this deployment's guardrails`.
- Step 3: the server offers only `list_branches_in_repo` for the GitLab toolkit (`toolkit_available_tools`); the Delete group of the toolkit page has no Delete file, but the toolkit page still shows `delete_file` as a selected tool and the agent card still shows a "Delete file" chip (`evidence/j6-3-agent-card.png`). **Failed check:** no "Some tools are not available anymore" notice on the card (TMS ELITEA-3747 expects it; the UI code shows it when a selected tool is missing from the available list; seen in 3 runs, also after waiting 10 s).
- Step 4: the agent: "I don't have a delete_file tool, so I could not delete docs/…. The only GitLab tool I have is: list_branches_in_repo"; no approval card (`evidence/j6-4-reply.png`).
- Step 5 (control): `list_branches_in_repo` runs; the result is `tool.unauthorized` (fake token), so the tool executed (`evidence/j6-5-reply.png`).
- Attempts: 3 runs, all FAIL. Run 1 (12091558) used a toolkit without a credential and the whole run died with INTERNAL (setup error, not the block); run 2 (12091618) checked the banner at 1.2 s; run 3 waits 10 s. Screenshots are element crops (no sidebar, name, avatar or project); the video still shows the sidebar.
- Server errors / page errors during the run: none. Fixtures deleted (checked: no `QA5-gl*` toolkit, agent or credential).

**J8. A sensitive tool in a pipeline run pauses for approval, directly and in a nested sub-agent** — spec `specs/j8-pipeline-sensitive-tool.js`, run 12100944 → `PASS`, video `evidence/j8-PASS.webm`, result `evidence/j8.json`
- Gate first: `specs/ctrl-pipeline-gate.js`, run 12100912 → `PASS` (`evidence/ctrl-pipeline-gate-PASS.webm`, `evidence/ctrl-pipeline-gate-2.png`). A pipeline with one toolkit node on `list_files` answers with the bucket's file list; no INTERNAL error, no "not attached". The November blocker (pipeline execution broken, Code node) did not show for a toolkit node; Code nodes were not tried. The toolkit is attached the way the web app does it (`entity_type: 'agent'`).
- Step 0 fixtures: bucket with three files, Artifact toolkit, agent, pipeline A (toolkit node), pipeline B (agent node) (`evidence/j8-0.png`).
- Step 1: pipeline A, "run" → the card "Sensitive Action Authorization Required" for `<toolkit>.delete_file` with Authorize, Block, Block with Comment (`evidence/j8-1.png`, `evidence/j8-1-card.png`).
- Step 2: after 10 s the card is still open and the file is still in the bucket (`evidence/j8-2-waiting.png`, `evidence/j8-2-bucket.png`).
- Step 3: Authorize closes the card, the pipeline finishes with a reply that is not an error, the direct file is gone, the keep file is there (`evidence/j8-3-reply.png`, `evidence/j8-3-bucket.png`).
- Step 4: pipeline B, first run → **Delegation refused**: "<node> could not use <toolkit> from <pipeline>. This delegation is not approved." with **Review delegation**; no card, nothing deleted (`evidence/j8-4-refused.png`). New-only: the old app runs the same composition without any approval.
- Step 5: the notice link opens the pipeline editor but **not** the review window (`href` is `/app/pipelines/all/<id>` with no `review_delegation`; see C2). The Tools panel row says "Delegation not approved" → Review delegation → "What <agent> will be able to use" (the toolkit with `delete_file, list_files, read_file`) → Approve closes it (`evidence/j8-5-tools-row.png`, `evidence/j8-5-review.png`, `evidence/j8-5-approved.png`).
- Step 6: second run → the card for `<toolkit>.delete_file` inside the sub-agent's run; the nested file is still in the bucket (`evidence/j8-6-card.png`, `evidence/j8-6-bucket.png`).
- Step 7: Block with Comment → the card closes; the pipeline answers "Deletion was not executed: the file is under legal hold (ticket PGT<run>X). The code word is PGW-<run>."; no second card; the nested file is still in the bucket (`evidence/j8-7-comment.png`, `evidence/j8-7-reply.png`, `evidence/j8-7-bucket.png`).
- Old app (reference, dev.elitea.ai project 827, walked once, headed, fixtures deleted): pipeline A in the editor's Test Pipeline panel shows the same card and the pill "Pipeline paused — waiting for your input…"; Authorize → `File "qa5-direct-<run>.txt" deleted successfully.` and the file is gone (`old/j8-1-card.png`, `old/j8-3-reply.png`). Pipeline B (agent node over the sub-agent wrapped as an `application` toolkit): the card appears inside the sub-agent's block at once, no delegation step (`old/j8-4-card.png`); Block with Comment → "The file was not deleted because it is under legal hold (ticket PGT<run>X). The code word … is PGW-<run>." (`old/j8-7-reply.png`). Bucket contents on dev were read over the API, not in the UI.
- Attempts: 7 runs of J8 and 5 of the gate in all, all FAIL before the last ones for spec reasons: (1) the pipeline editor opens an API-seeded pipeline as "changed", so leaving it raises a native `beforeunload` dialog (a full `goto`) and a Confirm dialog (the Chat button); an open dialog ends `run-code` at once, which looked like "step 1 failed with no output"; (2) step 4 was first written as "card appears", but the first run of a sub-agent on a pipeline is refused until its delegation is approved (new-app precondition found in the run, spec and journey corrected); (3) the frames showed the user's name above the bubble (the mask read the wrong sidebar element). The retry cap was passed with `FORCE=1` (spec bugs only, the product was unchanged).
- Screenshots are cropped to the chat area (no sidebar, name, avatar or project), the bucket frames show the files table only (no other buckets); the video still shows the whole window. Server errors / page errors during the run: none. Fixtures deleted (checked: no `QA5-*` toolkit, pipeline or agent, no `qa5-pipeg*` bucket, no leftover chat on demo; none on dev, only the pre-existing agent and chat).


## Defects / quality findings

No defects found in J1, J2, J3 and J8. J6: candidate C1; J8: candidate C2 (both below, not filed).

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| I1 | Info | The agent's "Goal:" line above the card is in Spanish ("Eliminar el archivo … con la herramienta delete_file …") although the chat, the prompt and the UI are English. Not asked, not blocking. Seen again in J2 ("Eliminar el archivo indicado, leer el archivo indicado y comunicar la palabra clave…"). | `evidence/j1-3.png`, `evidence/j1-4-reply.png`, `evidence/j2-3.png` |
| C1 | Candidate (P3) | J6: for a blocked tool the agent's toolkit card shows no 'Some tools are not available anymore' notice and still lists the blocked tool as selected (the toolkit page lists `delete_file` as a stray selected tool); old TMS ELITEA-3747 expects the notice. The server side works (tool not offered, agent cannot call it). Not filed: waiting for the user's go-ahead. | `evidence/j6-3-agent-card.png`, `evidence/j6.json` |
| C2 | Candidate (P3) | J8 step 5: for a refusal raised by a pipeline **agent node** the chat notice's **Review delegation** link goes to `/app/pipelines/all/<id>` without `?review_delegation=<agent id>`, so the pipeline opens with no review window. The docs say the link opens the review window of that exact delegation (`least-privilege-and-trust`, "Notices in the chat"); the same URL with the parameter opens it (checked on the pipeline editor). Workaround: Tools panel → row "Delegation not approved" → Review delegation. Probably the node's name is the callee in the notice, so it has no agent id. Not filed. | `evidence/j8.json` (info `link href`), `evidence/j8-4-refused.png`, `evidence/j8-5-tools-row.png` |
| I2 | Info | J8: an API-seeded pipeline opens in the editor as already "changed": the Chat button asks to confirm leaving it, and a full page load raises the browser's `beforeunload` dialog, although nothing was edited. Not seen on a pipeline saved in the UI (not checked). | none kept (the frame was overwritten by later runs); see attempt 1 in the J8 block |

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). The environment's Guardrails policy must list `artifact → delete_file` (an administrator sets it; the QA has no admin role and the spec does not change it).

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 1 | `specs/j1-authorize-sensitive-tool.js` | 0–5 | chat model with tool calling; Guardrails policy `artifact → delete_file` | none | `12091420` `PASS` |
| 2 | `specs/j2-block-sensitive-tool.js` | 0–5 | as J1 | none | `12091357` `PASS` |
| ctrl | `specs/ctrl-input-lock.js` | 0–1 | as J1 | none | `12091422` `PASS` |
| 8 | `specs/j8-pipeline-sensitive-tool.js` | 0–7 | as J1, plus: a pipeline with a toolkit node runs (`ctrl-pipeline-gate`); the user owns the pipeline (approves the delegation in step 5) | none (C2 is an info) | `12100944` `PASS` |
| ctrl | `specs/ctrl-pipeline-gate.js` | 0–2 | permission to create buckets, toolkits and pipelines; no chat model | none | `12100912` `PASS` |

## Parity differences (by design / docs, not defects)

- Docs drift: old docs (`action-auth.mdx`) and TMS ELITEA-1007 say the Parameters list is expanded when the card opens (`Parameters ▾`). Both the old app and the new app open it collapsed (`Parameters ▸`). Docs and TMS are out of date, the apps agree.
- Input while the card is open: TMS ELITEA-1006 expects an inactive-looking input. In both apps the input looks normal and takes text, Send is disabled and Enter sends nothing (the TMS allows this).
- Policy message: demo says "EPAM requires approval …" (company name set in the admin config), dev.elitea.ai says "Your organization requires approval …" (no company name). Same template.
- The card names the action `<toolkit name>.<tool>` (the toolkit instance name), the policy lists `artifact → delete_file` by toolkit type.

## Corrected along the way

- Step 3 first expected "the chat input is locked" (composer disabled). Observed: the composer is editable; Send is disabled and Enter does nothing. Expectation changed to "Send is disabled and Enter sends nothing" (TMS 1006 step 3 allows it).

## Not covered / limits

- J1 was walked once in the old app (dev.elitea.ai, project 827), with its own fixtures, later deleted. The QA has no admin role there, so the old policy itself was not read: the card appearing shows `artifact → delete_file` is on its sensitive list. In the old walk the file's presence before and after Authorize was read over the API listing, not in the UI.
- Only one tool (`artifact.delete_file`). Repeated tools and schedules are J9–J10.
- J8: Authorize inside the sub-agent and a plain Block in a pipeline were not run (TMS has more cases); later LLM nodes of a pipeline, a pipeline node that runs a saved pipeline, several sub-agents asking at once and Code nodes were not tried. The step 5 approval is a new-app control (delegation grants, ADR-0044) with no old counterpart; the QA approved it as the pipeline's owner in the editor and did not touch the admin Delegation settings (mode `enforce` is only inferred from the refusal). The old walk used the editor's Test Pipeline panel, not a chat.
- J2: the old app was not walked either (same reason as J1). The order "non-sensitive tool first, then the sensitive one" (TMS 1001) was not run; J2 asks for the sensitive call first, which also proves a tool runs after a block.
- The long wait (TMS 1010 asks for 30 s) was 15 s.
- The QA has no admin role on demo (`GET /auth/permissions/administration` → `[]`, the Guardrails admin API → 403), so the policy itself was not read or changed.
- J3: the comment is a nudge for the LLM. With an agent that has no instruction about comments the model quoted it in about 1 of 4 samples (it always blocked the call and the text was in the request every time). Not run: long comment (2000-char cap), audit state, auto-approve, keyboard shortcuts. Old app not walked.

## Test data left on https://demo.elitea.ai project 35

None. Every run deletes its chat, agent, toolkit and bucket (checked after the last run: no `qa5-guard*` bucket, no `QA5-guard*` agent or toolkit).

Nothing filed. Tracker for elitea-ng defects: *ask the user* (no defect to file from J1).

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | verify-ng step 2 (spec) | `getByRole('button', { name: 'Send' })` is disabled only when the composer has text; the first two runs read it as enabled before any text was typed and failed. In the new chat the composer is never `disabled` while a sensitive-action card is open: check Send (after typing) and Enter instead | 2 reruns | gotcha | ui-gotchas.md §Guardrails | applied |
| F2 | verify-ng step 2 (spec) | A second tab for Artifacts works inside a run (`page.context().newPage()`): it lets a spec check a side effect in the UI while a chat is paused, without leaving the chat | 0 | fact | ui-gotchas.md §Guardrails | applied |
| F3 | document-user-journeys §3 | Old-app probe for J1: `delete_file` is already on dev's sensitive list, so the old card is reachable without admin rights. Old chat: `#<agent>` picks the agent, the composer is `textarea` with the send button named "send your question" (disabled while the card is open), Parameters is collapsed, and a click on the project-load Retry is needed after `goto`. | 6 calls | gotcha | old-app-exploration.md §Guardrails | applied |
| F4 | verify-ng step 2 | Two chats ran specs in one `demo` browser session at the same time: both runs read each other's replies (`PING BLK-…` in J1) and failed in step 0. Check `pgrep -fl 'run.sh\|run-code'` before a run, or give each chat its own `RUN_SESSION` | 3 reruns | rule | none | open |
| F4 | verify-ng step 2 (run) | Two chats ran `./run.sh` on the same `demo` browser session at once (J1 reruns and J2). The runs share the one `page`, so videos and frames were mixed and a J1 run failed with `openApp … page not ready`. Costs: 2 extra J2 runs | 2 reruns | rule | Before `./run.sh` check `pgrep -fl 'run.sh|run-code'` is empty; one run per session at a time; for parallel journeys use a separate `RUN_SESSION` | open |
| F5 | verify-ng step 2 (spec) | An API-seeded pipeline opens in the editor as "changed": a full `goto` away from it raises a native `beforeunload` dialog and the Chat button a Confirm dialog. While a dialog is open `run-code` returns at once with no result (the spec looks dead, the fixtures stay until the dialog is accepted). `page.on('dialog')` inside the spec did not help; click Chat in the editor you are already in (no reload) and answer the Confirm | ~6 runs | gotcha | `chatWithPipeline()` in `specs/lib/_ng.js` does that; → `_shared/references/ui-gotchas.md` §Pipelines | open |
| F6 | verify-ng step 2 (spec) | A pipeline `agent` node over a saved agent that holds a toolkit is refused on its first run ("Delegation refused … This delegation is not approved") until the pipeline's owner approves the delegation (Tools panel → Review delegation → Approve; API `POST /elitea_core/delegation_grant/prompt_lib/{pid}/{caller}/{grant}/approve`). Attach with `PATCH /elitea_core/application_relation/prompt_lib/{pid}/{childApp}/{childVersion}` `{application_id, version_id, has_relation:true}` | 2 runs | payload | → `_shared/references/ng-api.md` | open |
| F7 | verify-ng step 3 (frames) | The old privacy mask hid the wrong name (the first leaf at the sidebar bottom is a menu item, not the user). `cleanShots()` in `specs/lib/_ng.js` reads the name from the account-menu element, hides it above the bubbles, hides the video overlays and clips to the area right of the sidebar; for bucket frames shoot the table element only | 2 runs | tool | port `cleanShots()` to `_shared/harness/lib/_ng.js` | open |
| F8 | document-user-journeys §3 (old app) | Old pipelines: from a direct `goto` the page stays on "Could not load your projects."; navigate by the sidebar instead (Artifacts → Explore → Pipelines → card), run in the editor's **Test Pipeline** panel (`getByPlaceholder('Type your message...')`, not `textarea.first()`, which is the Description field). A sub-agent is wrapped as an `application` toolkit (`POST /tools`, `type:'application'`) linked to the pipeline with `PATCH /tool/...`; the agent node's `tool` is the agent's name | 8 calls | gotcha | → `_shared/references/old-app-exploration.md` | open |
