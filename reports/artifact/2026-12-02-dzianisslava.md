> Published 2026-12-02 by dzianisslava. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/artifact/`](../../evidence/artifact/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-artifact`.

# artifacts — top-5 user journeys on demo.elitea.ai (2026-12-02)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project 35, the project's default chat model) deliver the business value of the
old ELITEA artifacts feature (dev.elitea.ai build 2.0.8)? Journeys and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`.
Fixtures were created over the API; **every verdict below was observed in the UI** and comes from a recorded run of the
journey's repro spec (`specs/jN-*.js`: video, a screenshot per step and a JSON result in `evidence/`).
Fixtures carry a unique marker line (`Ref: ART-<run>` / `Seal: ART-<run>`) so the UI result proves which content the product used.

QA: dzianisslava · started 2026-12-02 · Build: demo.elitea.ai (version not shown in the UI)
Filed: nothing to file (no defects)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J1 | Create a bucket and get files into it (UJ-ARTIFACT-001) | **PASS** | Yes: invalid names are blocked, duplicates refused, one/many files and nested folders upload, the duplicate dialog's Replace overwrites. | `12021608` · `evidence/j1-PASS.webm` |
| J2 | Preview and edit a file in place (UJ-ARTIFACT-002) | **PASS** | Yes: Rendered/Code, edit + Save, Discard, unsaved-close warning, and Open in canvas saves back to the same file. | `12021609` · `evidence/j2-PASS.webm` |
| J3 | Organise and take files out (UJ-ARTIFACT-003) | **PASS** | Yes: pin (survives reload), folder navigation, rename (taken name refused), ZIP download, delete file and folder. | `12021610` · `evidence/j3-PASS.webm` |
| J4 | Agent writes files, user downloads them (UJ-ARTIFACT-004) | **PASS** | Yes: the agent creates a root and a `reports/` file, both listed, previewable and zippable. No approval prompt appears (the old app asked for each `create_file`). | `12021612` · `evidence/j4-PASS.webm` |
| J5 | Use bucket content in chat (UJ-ARTIFACT-005) | **PASS** | Yes: the agent quotes a stored file and an attached file; the attachment sits in `chat-attachments/<conversation uuid>/`. | `12021613` · `evidence/j5-PASS.webm` |

## Evidence per journey

**J1.** spec `specs/j1-bucket-upload.js`, run `12021608` → PASS, video `evidence/j1-PASS.webm`, result `evidence/j1.json`
- Step 1 → the Create bucket button is disabled for `1bad` and `qa5_bad` (`evidence/j1-1-invalid.png`).
- Step 3 → "a bucket with this name already exists in the project" (`evidence/j1-3-duplicate.png`).
- Step 6 → "Files already exist" dialog with Cancel / Skip duplicates / Keep both / Replace (`evidence/j1-6-duplicate-dialog.png`).
- Step 7 → one `qa5-a.txt` row, preview shows the replaced content (`evidence/j1-7-preview.png`).
- Attempts: 2 (try 1 FAIL: my step-7 locators counted the sidebar tree and expected a Size column that is not in the table; fixed).

**J2.** spec `specs/j2-preview-edit.js`, run `12021609` → PASS, video `evidence/j2-PASS.webm`
- Step 1 → Markdown rendered, Rendered pressed, Save and Discard disabled (`evidence/j2-1.png`).
- Step 4 → closing with an unsaved edit shows "Discard unsaved changes? Your edits to qa5-note.md will be lost." (Keep editing / Discard) (`evidence/j2-4-close-warning.png`).
- Step 5 → Open in canvas, edit, Save to artifacts writes the same file (`evidence/j2-5.png`).
- Attempts: 2 (try 1 FAIL: the second edit after Discard was not typed, so no warning was due; checked by hand that a real unsaved edit shows the dialog; spec now asserts Save is enabled first).

**J3.** spec `specs/j3-organise-export.js`, run `12021610` → PASS, video `evidence/j3-PASS.webm`
- Step 1 → `Unpin <bucket>` offered and the bucket first in the list (`evidence/j3-1-pinned.png`).
- Step 4 → "A file with that name already exists." and the file untouched (`evidence/j3-4-taken.png`).
- Step 5 → a `.zip` download (`evidence/j3-5-zip.png`).
- Attempts: 2 (try 1 FAIL: a role locator cannot see the table while the rename dialog is open; fixed with a text locator).

**J4.** spec `specs/j4-toolkit-writes.js`, run `12021612` → PASS, video `evidence/j4-PASS.webm`
- Step 1 → the agent replies Done with no approval prompt (`evidence/j4-1-reply.png`).
- Step 2 → `QA5-r1.txt` at the root and `reports/QA5-r2.txt` (`evidence/j4-2-reports.png`).
- Attempts: 1.

**J5.** spec `specs/j5-chat-reads.js`, run `12021613` → PASS, video `evidence/j5-PASS.webm`
- Step 1 → reply quotes `Seal: ART-<run>` (`evidence/j5-1-reply.png`); step 2 → the attached file's Seal line is quoted (`evidence/j5-2-reply.png`); step 3 → folder named by the conversation uuid holds `qa5-d.txt` (`evidence/j5-3-attachments.png`).
- Attempts: 5 (try 1–3 FAIL, spec locators only: no file input before the "plus menu" opens, bucket is `chat-attachments`, folder rows have no Size cell; then rewritten to find the conversation's own folder by uuid; final runs PASS).

## Defects / quality findings

No defects: every journey passes and no check failed on product behaviour.

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| Q1 | Info | **The Sensitive Action approval on `create_file` is gone in the new app.** The old app stopped every `create_file` at "Sensitive Action Authorization Required" (Authorize / Block); the new app writes files straight away (J4, 0 prompts). Neither set of docs mentions it. If the gate was meant to stay, this is a security regression; if it was dropped on purpose, say so in the docs. | `old/j4-2-approval.png`; `evidence/j4-1-reply.png`; `./run.sh 4` |
| Q2 | Info | **Docs drift: chat attachments are stored in `chat-attachments`, not `attachments`.** New docs say `attachments`; the new app opens `chat-attachments` (folder per conversation uuid) and `attachments` shows "Bucket not found". | `evidence/j5-3-attachments.png` |
| Q3 | Info | **Docs drift: retention.** New docs say a bucket has no retention at creation; the create form has an optional "Retention (days)". | `notes/new-j1-1.png` |
| Q4 | Info | **The file table hides the Size column at ~1200 px width** (visible at 2000 px). Old app always showed it. | `evidence/j1-7.png` (hidden) vs `evidence/j2-4-close-warning.png` (shown) |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another
env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). How to re-run and read the result: `specs/README.md`. Verdicts: PASS ·
KNOWN (only defect-tagged checks failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 1 | `specs/j1-bucket-upload.js` | 0–7 | create/delete bucket permission | none | `12021608` PASS |
| 2 | `specs/j2-preview-edit.js` | 0–5 | as J1 + canvas feature | none | `12021609` PASS |
| 3 | `specs/j3-organise-export.js` | 0–6 | as J1 | none | `12021610` PASS |
| 4 | `specs/j4-toolkit-writes.js` | 0–4 | as J1 + toolkit/agent create + tool-calling default model | none | `12021612` PASS |
| 5 | `specs/j5-chat-reads.js` | 0–3 | as J4 + chat attachments | none | `12021613` PASS |

## Parity differences (by design / docs, not defects)

- Name validation: old app keeps Save enabled and shows the error after the click; the new app disables the button (matches the old docs).
- Duplicate dialog: old "Resolve duplicates" (Cancel/Skip/Replace/Keep both) → new "Files already exist" (Cancel/Skip duplicates/Keep both/Replace), reached after "Choose upload folder".
- Unsaved edits: old "Warning … Confirm" → new "Discard unsaved changes? Keep editing / Discard"; Preview/Raw tabs became Rendered/Code; Open in canvas is new.
- Rename dialog: both keep the extension apart; the new one shows the message inside the dialog, the old one as a toast.
- Docs drift: Q2, Q3 above.

## Corrected along the way

- J1 step 1: expected "inline validation error" → "button disabled, no error text" (observed in the new app).
- J3 step 3: "collapse the bucket tree" → "open docs, then sub" (the collapse cases were not walked).
- J5 step 3: bucket `attachments` → `chat-attachments`.

## Test data left

- https://demo.elitea.ai project 35: none (every spec deletes its bucket, toolkit, agent and chat; leftovers of two crashed runs were removed by exact id).
- https://dev.elitea.ai project 827: none (old-walk buckets, agent, toolkit, chat and the attachment were deleted by exact id).

Nothing filed. Tracker for elitea-ng defects: not needed (no defects).

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | journeys §3 | Old UI shows "Could not load your projects." after every `goto`; Retry alone does not fix it | ~8 calls | gotcha | after `goto`, click the sidebar Artifacts link first, then Retry → `_shared/references/old-app-exploration.md` | applied |
| F2 | journeys §3 | `./opw press` hung the session for 60 s in the old Raw editor; `click` + `type` worked | 2 calls | gotcha | avoid `press` chords in the old editor; wrap `./opw` in `timeout 30` → `_shared/references/ui-gotchas.md` | open |
| F3 | investigate §0 | `EliteaSkills` lives at github.com/bermudas/EliteaSkills, not in EliteaAI; docs/TMS/tests repos were not cloned | 4 calls | fact | add the clone commands → `_shared/references/sources-map.md` | applied |
| F4 | journeys §3 | Old agent with an Artifact toolkit: every `create_file` stops at an Authorize prompt; the model prefers `Attachments: list_files` over the toolkit unless the prompt names the toolkit | 6 calls | gotcha | document both; spec prompts name the toolkit → `_shared/references/old-app-exploration.md` | applied |
| F5 | journeys §2 | `build_agent_payload.py` fails with CERTIFICATE_VERIFY_FAILED on macOS and emits `temperature` with `reasoning_effort` (400) | 3 calls | tool | set `SSL_CERT_FILE` from certifi; drop `temperature` → EliteaSkills | open |
| F6 | verify §3 | A step screenshot is taken after the dialog was dismissed, so it misses the message (J1 step 3) | 1 call | rule | take the screenshot before dismissing → `_shared/harness/README.md` | open |
| F7 | publish | `publish.py` reads `AREA=artifact   # comment` from round.env with the comment included (invalid branch name); `init.sh` writes that line | 2 calls | tool | strip inline comments when parsing, or stop writing one → `publish.py` / `init.sh` | open |
| F8 | verify §3 | A spec that throws before its last line skips its cleanup, leaving buckets, agents, toolkits and chats | 3 calls | rule | wrap steps in `try … finally` (done in j1–j5) and put it in `_shared/harness/templates/spec.js` | open |
| F9 | verify §3 | The retry cap counts selector fixes; j5 hit it after three locator-only failures | 2 calls | budget | allow a cap reset when only locators changed → `_shared/references/verdict-rules.md` | open |
| F10 | verify §3 | New-app payloads found by trial: attach a toolkit to an agent needs `entity_id` in the PATCH body (without it 500); object names with `/` create folders; conversation `uuid` names the chat-attachments folder | 5 calls | payload | appended to FEATURE.md §5 and `_shared/references/ng-api.md` | applied |
| F11 | verify §3 | New-app UI traps: first click on "Create bucket" often only blurs the field; the Artifacts table is hidden from role locators while a dialog is open; chat has no `input[type=file]` until the "plus menu" opens | 4 calls | gotcha | → `_shared/references/ui-gotchas.md` | applied |
| F12 | verify | `api.sh` fails with "Failed to parse URL" when the page sits on about:blank after a run | 1 call | gotcha | run `./pw goto <base>/app` first → `_shared/references/ui-gotchas.md` | applied |
