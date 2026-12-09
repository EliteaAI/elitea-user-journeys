> Published 2026-12-09 by dzianisslava. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/guardrail/`](../../evidence/guardrail/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-guardrail`.

# guardrails — user journeys on demo.elitea.ai (2026-12-09)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project 35, model GPT-5.6-Terra) deliver the business value of the old ELITEA guardrails feature (dev.elitea.ai)? Journeys and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`, plan `journey-candidates.md`.
Fixtures were created over the API; **every verdict was observed in the UI** and comes from a recorded run of the journey's repro spec (video, a screenshot per step and a JSON result in `evidence/`).

QA: dzianisslava · started 2026-12-09 · Build: not shown in the UI
Filed: not yet
Round status: **J1, J2, J3 done; J4–J10 not run** (one journey per fresh session).

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J1 | Authorize a sensitive tool call (UJ-GUARDRAIL-001) | **PASS** (run 12091420) | Yes. The agent does not delete the file by itself: the run stops on a card, nothing is deleted while it waits, and the file is deleted only after Authorize. | `PASS` · `evidence/j1-PASS.webm` |
| J2 | Block a sensitive tool call (UJ-GUARDRAIL-002) | **PASS** | Yes. After Block the file is not deleted, the agent says the deletion was not executed, does not ask again, still reads the other file and gives its code word, and the chat works afterwards. | `PASS` · `evidence/j2-PASS.webm` |
| J3 | Block with a comment (UJ-GUARDRAIL-003) | **PASS** (run 12091507) | Yes. The comment goes to the agent (`block_with_comment` with the text) and the agent acts on it; an empty or blank comment cannot be sent (plain Block is the way), Cancel returns to the three buttons, nothing is deleted. | `PASS` · `evidence/j3-PASS.webm` |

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

## Defects / quality findings

No defects found in J1, J2 and J3.

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| I1 | Info | The agent's "Goal:" line above the card is in Spanish ("Eliminar el archivo … con la herramienta delete_file …") although the chat, the prompt and the UI are English. Not asked, not blocking. Seen again in J2 ("Eliminar el archivo indicado, leer el archivo indicado y comunicar la palabra clave…"). | `evidence/j1-3.png`, `evidence/j1-4-reply.png`, `evidence/j2-3.png` |

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). The environment's Guardrails policy must list `artifact → delete_file` (an administrator sets it; the QA has no admin role and the spec does not change it).

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 1 | `specs/j1-authorize-sensitive-tool.js` | 0–5 | chat model with tool calling; Guardrails policy `artifact → delete_file` | none | `12091420` `PASS` |
| 2 | `specs/j2-block-sensitive-tool.js` | 0–5 | as J1 | none | `12091357` `PASS` |
| ctrl | `specs/ctrl-input-lock.js` | 0–1 | as J1 | none | `12091422` `PASS` |

## Parity differences (by design / docs, not defects)

- Docs drift: old docs (`action-auth.mdx`) and TMS ELITEA-1007 say the Parameters list is expanded when the card opens (`Parameters ▾`). Both the old app and the new app open it collapsed (`Parameters ▸`). Docs and TMS are out of date, the apps agree.
- Input while the card is open: TMS ELITEA-1006 expects an inactive-looking input. In both apps the input looks normal and takes text, Send is disabled and Enter sends nothing (the TMS allows this).
- Policy message: demo says "EPAM requires approval …" (company name set in the admin config), dev.elitea.ai says "Your organization requires approval …" (no company name). Same template.
- The card names the action `<toolkit name>.<tool>` (the toolkit instance name), the policy lists `artifact → delete_file` by toolkit type.

## Corrected along the way

- Step 3 first expected "the chat input is locked" (composer disabled). Observed: the composer is editable; Send is disabled and Enter does nothing. Expectation changed to "Send is disabled and Enter sends nothing" (TMS 1006 step 3 allows it).

## Not covered / limits

- J1 was walked once in the old app (dev.elitea.ai, project 827), with its own fixtures, later deleted. The QA has no admin role there, so the old policy itself was not read: the card appearing shows `artifact → delete_file` is on its sensitive list. In the old walk the file's presence before and after Authorize was read over the API listing, not in the UI.
- Only one tool (`artifact.delete_file`). Repeated tools, pipelines, schedules are J4–J10.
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
