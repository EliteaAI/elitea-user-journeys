> Published 2026-12-11 by SamvelSimonyan. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/toolkit/`](../../evidence/toolkit/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-toolkit`.

# toolkits — top-10 user journeys on demo.elitea.ai (2026-12-11 → )

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project 16, model: the project default) deliver the business value of the
old ELITEA toolkits feature (dev.elitea.ai)? Plan: `JOURNEYS-PLAN-TOP10.md` (approved 2026-12-14). Journeys and sources: `JOURNEYS.md`, `SOURCES.md`. Journeys are tested one per session; this report fills in as they finish.
Fixtures were created over the API; **every verdict below was observed in the UI** and comes from a recorded run of the
journey's repro spec (`specs/jN-*.js`: video, a screenshot per step and a JSON result in `evidence/`).
Fixtures carry a unique marker line (`Ref: …`) so the UI reply proves which text the product applied.

QA: SamvelSimonyan · started 2026-12-11 · Build: …
Filed: D1 → elitea-ng/elitea-platform#3680 (P3), D2 → #3684 (P2) (2026-12-14; labels not applied: the QA account has no label permission, owners to set them)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J1 | UJ-TOOLKIT-001 Connect a system once | **PASS** | yes: a GitHub toolkit with a credential created from inside the form (token from a project secret), 2 tools, saved, reopened unchanged, Raw JSON agrees, Cancel reverts, and the Test pane reads the repo marker | `PASS` · `evidence/j1-PASS.webm` |
| J2 | UJ-TOOLKIT-002 Prove a tool works before anyone relies on it | **KNOWN** (D1) | mostly: both tools run from the Test pane and return the real data (marker file, `main` branch). The result can't be copied (no copy control, D1), and Test runs are not kept in Run history (documented, see parity) | `KNOWN` · `evidence/j2-KNOWN.webm` |
| J3 | UJ-TOOLKIT-003 Give an agent the toolkit and get real data in chat | **KNOWN** (D2) | yes for the main value: an existing toolkit attaches from the agent's Tools, stays after reload, and the agent reads the repo and shows the `read_file` call. **Create new** does not return to the agent and does not attach the new toolkit (D2); the user must go back and pick it by hand | `KNOWN` · `evidence/j3-KNOWN.webm` |

## Evidence per journey

**J1. UJ-TOOLKIT-001 Connect a system once** — spec `specs/j1-connect-once.js`, run `12141106` → `PASS` (18/18 checks; video re-recorded after installing ffmpeg, same result as run 12141059), video `evidence/j1-PASS.webm`, result `evidence/j1.json`
- Step 1 → **+ New toolkit** → search "GitHub" → the GitHub form: Toolkit Name, Description, Github Configuration, Embedding Model, Repository, branches, TOOLS 0/45 (`evidence/j1-1.png`).
- Step 2 → the credential menu offers "New private github credentials" and "New project github credentials" above the saved list with per-row status icons (`evidence/j1-2-menu.png`); the click opens `/credentials/create-credential/github` in a **new tab**, as in the old app (`old/j1-3-new-cred.png`) (`evidence/j1-2.png`).
- Step 3 → name, Token, Access Token = Secret `qa5_tk_github_token` → **Connection successful** → Save (`evidence/j1-3-test.png`, `evidence/j1-3-saved.png`).
- Step 4 → after the refresh the new credential is listed with no warning icon (`evidence/j1-4-cred-list.png`); Name, Repository, Read file + List branches in repo → TOOLS 2/45 → Save opens the detail page (`evidence/j1-4.png`).
- Step 5 → card in the list; reopened: same name, credential `qa5-tk-cred-<run>`, repository, TOOLS 2/45 (`evidence/j1-5.png`).
- Step 6 → Raw JSON has the name, `repository`, the credential's `elitea_title`, `read_file`, `list_branches_in_repo` (`evidence/j1-6.png`).
- Step 7 → Description edited → Save enabled → **Cancel** reverts it to the saved (empty) value, no dialog; same as the old Discard (`evidence/j1-7.png`).
- Step 8 → Test pane → Read file `qa5-tk/marker.md` → "The tool ran and returned: … Marker: QA5-TK-4101" (`evidence/j1-8.png`, `evidence/j1-8-result.png`).
- Cleanup: the run deletes its toolkit and credential (204/204). The project secret and the repo file stay (shared preconditions).
- Attempts: 4 runs. try 1 DRIFT (spec bug: `const L` not visible to `loc()`); try 2 DRIFT (button is "+ New toolkit", not "+ Add"); try 3 FAIL (spec bug: Tools header locator; the UI showed TOOLS 2/45 correctly); try 4 PASS. Archived in `evidence/attempts/`. No product defect found.

**J2. UJ-TOOLKIT-002 Prove a tool works before anyone relies on it** — spec `specs/j2-prove-tool.js`, run `12141129` → `KNOWN` (5/6 checks; the failed one is tagged D1), video `evidence/j2-KNOWN.webm`, result `evidence/j2.json`
- Step 0 → seeded over the API: credential `qa5-tk-cred-<run>` (token = `{{secret.qa5_tk_github_token}}`) and toolkit `qa5-tk-j2-<run>` with Read file + List branches in repo (`evidence/j2-0.png`).
- Step 1 → the toolkit page's TEST SETTINGS → Tool lists **List branches in repo** and **Read file** (`evidence/j2-1.png`).
- Step 2 → Read file, File Path `qa5-tk/marker.md` → RUN TOOL → "The tool ran and returned: # QA5 toolkit journeys … Marker: QA5-TK-4101" (`evidence/j2-2.png`).
- Step 3 → **no copy control** on the result (0 buttons named or test-id'd "copy" in the Test pane; the DOM dump of the result area in `notes/diag-hist.json` shows only the `test-tool-result` output and its `<pre>` payload). The source matches: `features/toolkits/ui/test-tools/TestToolResultPanel.tsx` renders no copy action. Old app: Copy markdown + Copy text, toast "Text copied to clipboard." (`old/j2-3-result.png`, `old/j2-4-copy.png`) → **D1** (`evidence/j2-3.png`).
- Step 4 → List branches in repo → the result lists `main` (`evidence/j2-4.png`).
- Step 5 → the clock icon opens **Run history**: "No runs yet. This has not been used in a conversation yet. Attach it to a chat to start its history." The two Test runs are not listed. The new docs say so (parity, not a defect). The panel itself works: on toolkit 3 it lists past conversations (`notes/diag-hist.json`) (`evidence/j2-5.png`).
- Cleanup: toolkit and credential deleted (204/204).
- Attempts: 3 runs. Try 1 FAIL (spec bug: the tool menu stays open after Escape, so the second click hit the open menu). Try 2 KNOWN (the screenshots cut off the result). Try 3 KNOWN with the result in view. Not a product issue.

**J3. UJ-TOOLKIT-003 Give an agent the toolkit and get real data in chat** — spec `specs/j3-agent-chat.js`, run `12141153` → `KNOWN` (9/11 checks; both failed ones tagged D2), video `evidence/j3-KNOWN.webm`, result `evidence/j3.json`
- Step 0 → seeded: credential, toolkit `qa5-tk-j3-<run>` (Read file + List branches), agent `qa5-tk-j3-ag-<run>` without tools (`evidence/j3-0.png`).
- Step 1 → + Toolkit menu: **Create new** above the project toolkits; picking the seeded one → its card in Tools (`evidence/j3-1-menu.png`, `evidence/j3-1.png`).
- Step 2 → after a reload the card is still there (`evidence/j3-2-reloaded.png`).
- Step 3 → chat: the reply is "Marker: QA5-TK-4101" and the expanded Thought shows `read_file` with the file content (`evidence/j3-3-reply.png`, `evidence/j3-3-tool-call.png`). A "Goal … Done when: 1 check" header and "Done · 1 of 1 checks · model-reviewed" are shown too (new behaviour, info). In the diag run the Goal line came out **in Spanish** for an English prompt (`Leer qa5-tk/marker.md del repositorio…`); in run 12141153 it was English. Not stable, recorded as info.
- Step 4 → Create new opens `/toolkits/create?source_application_id=…&return_url=/agents/all/<id>…`; GitHub, name, the seeded credential, repository, Read file → Save → saved (`evidence/j3-4-after-save.png`).
- Step 5 → **D2**: after Save the app stays on the new toolkit's page `/toolkits/all/<id>`; the agent has only the first toolkit (`evidence/j3-5.png`). Old: back to the agent with the new toolkit attached (`old/j3-5-returned.png`). Code: `pages/toolkits/CreateToolkit.tsx:124-127` "NOT YET PORTED … the `ReturnUrl`/`SourceApplicationId` round-trip" (origin/main `b1a8f5a0a`).
- Cleanup: agent, both toolkits, credential deleted (204 ×4).
- Attempts: 2 runs. Try 1 FAIL (spec bug: the create form preselects the newest credential, so the credential combobox locator no longer matched). Try 2 KNOWN.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 ([#3680](https://github.com/elitea-ng/elitea-platform/issues/3680)) | Low | J2 · The Test pane result of a toolkit tool has **no copy control**. The old app has Copy markdown and Copy text with a "Text copied to clipboard." toast (TMS ELITEA-4758, critical). Workaround: select the text by hand. | `evidence/j2-3.png`, `old/j2-3-result.png`, `old/j2-4-copy.png`, step 3 of `evidence/j2.json` |
| D2 ([#3684](https://github.com/elitea-ng/elitea-platform/issues/3684)) | Medium | J3 · **Create new** in the agent's + Toolkit menu does not return to the agent and does not attach the new toolkit. The menu sends `return_url`/`source_application_id`, but the create page ignores them (`CreateToolkit.tsx:124-127`, "NOT YET PORTED"). Old app: back on the agent with the toolkit attached. Workaround: go back to the agent and pick the toolkit from the menu. Same pattern as Skills #3480 (closed). | `evidence/j3-5.png`, `evidence/j3-4-after-save.png`, `old/j3-5-returned.png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another
env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). How to re-run and read the result: `specs/README.md`. Verdicts: PASS ·
KNOWN (only defect-tagged checks failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 1 | `specs/j1-connect-once.js` | 0–8 | secret `qa5_tk_github_token`, `SPEC_VARS` repo + marker file | — | `12141106` `PASS` |
| 2 | `specs/j2-prove-tool.js` | 0–5 | same as J1 | D1 (step 3) | `12141129` `KNOWN` |
| 3 | `specs/j3-agent-chat.js` | 0–5 | same as J1 + a chat model | D2 (step 5) | `12141153` `KNOWN` |

## Parity differences (by design / docs, not defects)

- J1 · **docs drift**: old docs (`menus/toolkits.mdx`) say the toolbar has **+ Add**; the new UI shows **+ New toolkit** (`evidence/j1-1.png`).
- J1 · label: the old **Discard** is **Cancel** in the new app; same behaviour (reverts unsaved edits, no dialog).
- J1 · the old app keeps an unsaved toolkit edit across a reload as a local draft (`old/j1-5-dirty.png`); not checked in the new app (not part of the journey).
- J1 · the new create form has no **Pgvector Configuration** field (the old one has it, `old/j1-1-form.png`). It matters for indexing, J7/J8.
- J2 · **Run history keeps conversations, not Test runs**: in the old app, toolkit Run History lists each Test run with its parameters and output (`old/j2-5-history.png`, `old/j2-6-run.png`; TMS ELITEA-3981). The new app shows "No runs yet … Attach it to a chat to start its history", and the new docs (`how-tos/credentials-toolkits/test-toolkit-tools.mdx`) say: "There's no history of individual Test tools runs to come back to". This is by design (`evidence/j2-5.png`).

## Corrected along the way

- Expectations changed mid-round (old value → new value, why).

## Test data left on https://demo.elitea.ai project 16

- Project secret `qa5_tk_github_token` (GitHub token from the QA's `.env`; the precondition for J1 and the later journeys).
- GitHub `SPEC_VARS.REPO` (private), file `qa5-tk/marker.md` on `main` (`Marker: QA5-TK-4101`).
- J1, J2 and J3 runs delete their own toolkit and credential; checked after the PASS run: no `qa5-tk-cred-*` or `qa5-tk-j1-*` left in project 16.

- dev.elitea.ai project 13 (old app, J2 walk): secret `qa5_tk_github_token`, credential `qa5-tk-cred-old` (id 197), toolkit `qa5-tk-j2-old` (id 552), agent `qa5-tk-j3-old` (id 484, with toolkit 552). Toolkit `qa5-tk-j3-new-old` (553) deleted.

Filed in elitea-ng/elitea-platform: #3680 (D1), #3684 (D2).

## Skill feedback

Add a row **when the friction happens**, in any phase, not from memory at the end. Rows survive context compaction
here. At round close, `feedback.py collect` copies them to the team's `FEEDBACK.md`.

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | investigate §0 (sources.py) | The OneTest section of SOURCES.md was empty: the TMS is cloned at `<workspace>/onetest-ai-tm-Elitea`, not at `~/.onetest-workspaces/...` (default `ONETEST_DIR`). I counted the cases by hand (toolkits-credentials 789/267 critical) | 3 calls | gotcha | `sources.py`: fall back to `$ELITEA_ROOT/onetest-ai-tm-Elitea` when `ONETEST_DIR` is missing | open |
| F2 | journeys §1 (plan) | `unavailable_tools: index_data` on every index-capable type looked like "indexing is off". It only means the chat worker doesn't serve it as a tool; the Indexes panel indexes fine (UJ-ARTIFACT-017, D19). It took 4 calls to settle | 4 calls | gotcha | `_shared/references/ui-gotchas.md` (or ng-api.md): explain `unavailable_tools` vs. panel indexing, link D19 | applied |
| F3 | verify §2 (run.sh, Windows) | `OUT="$PWD"` is a Git Bash path (`/c/<drive path>`) that the browser can't write to: no step screenshots at all, silently | 4 calls | tool | `run.sh`: `OUT="$(pwd -W 2>/dev/null \|\| pwd)"` → `_shared/harness/run.sh` | applied |
| F4 | verify §2 (run.sh, Windows) | `verdict.py summarize` crashed on ✔/✘ under cp1252, so the run printed no verdict | 1 call | tool | `run.sh`: `export PYTHONIOENCODING=utf-8` → `_shared/harness/run.sh` | applied |
| F5 | verify §2 (spec template) | `templates/spec.js` declares `const L`; run.sh wraps the spec in `try {}`, so `loc()` throws "not in the spec's L map", which reads as DRIFT. Published specs already use `var L` | 1 run | tool | `_shared/harness/templates/spec.js`: `var L` | applied |
| F6 | verify §2 (spec inputs) | A spec needs per-QA, non-secret inputs (a private repo name, a secret's name); there was no way to pass them | 2 calls | tool | `run.sh`: `SPEC_VARS` in round.env → `ENV.VARS` → `_shared/harness/run.sh` | applied |
| F7 | verify §2 (credentials) | A spec can't type a token. Pattern: put the token in a **project secret** once (API, outside the spec, value never printed), then pick it in the credential form with the **Secret** toggle | 3 calls | gotcha | `_shared/references/ui-gotchas.md` | applied |
| F9 | file-ng-bug (labels) | `gh issue create --label` silently drops labels when the account lacks triage rights; `check_issue.py` caught it, `gh issue edit --add-label` is refused | 2 calls | gotcha | `file-ng-bug/SKILL.md`: check label rights first, else ask an owner to label | open |
| F8 | verify §2 (Test pane) | The Test pane's Tool menu does not close on Escape; a spec that closes it and then clicks the combobox again times out | 1 run | gotcha | `_shared/references/ui-gotchas.md` | applied |

- **Write a row for:** a step that cost ≥3 extra calls, a retry, a wrong expectation, a missing source or tool, a payload
  found by trial, a UI trap, or a rule that was unclear, wrong or ignored. No friction at all → one row
  `| F1 | — | none | | | | applied |`.
- **Cost:** extra calls / minutes / what it put at risk (e.g. "6 calls", "J4 not observed", "false FAIL avoided by the control").
- **Type:** `fact`, `gotcha`, `payload`, `mapping` (a `sources.py` keyword), `rule`, `budget`, `tool`.
- **Status:**
  - `applied`: already added during this round. Only `fact`/`gotcha`/`payload`/`mapping` get applied directly, as a line
    in the named reference file stamped `(✔ <date> SamvelSimonyan)`.
  - `open`: a proposal. `rule`/`budget`/`tool` changes are not edited into SKILL.md during a round.
