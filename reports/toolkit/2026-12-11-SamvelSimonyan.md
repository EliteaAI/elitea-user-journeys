> Published 2026-12-11 by SamvelSimonyan. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/toolkit/`](../../evidence/toolkit/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-toolkit`.

# toolkits — top-10 user journeys on demo.elitea.ai (2026-12-11 → )

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project 16, model: the project default) deliver the business value of the
old ELITEA toolkits feature (dev.elitea.ai)? Plan: `JOURNEYS-PLAN-TOP10.md` (approved 2026-12-14). Journeys and sources: `JOURNEYS.md`, `SOURCES.md`. Journeys are tested one per session; this report fills in as they finish.
Fixtures were created over the API; **every verdict below was observed in the UI** and comes from a recorded run of the
journey's repro spec (`specs/jN-*.js`: video, a screenshot per step and a JSON result in `evidence/`).
Fixtures carry a unique marker line (`Ref: …`) so the UI reply proves which text the product applied.

QA: SamvelSimonyan · started 2026-12-11 · Build: …
Filed: D1 → elitea-ng/elitea-platform#3680 (P3), D2 → #3684 (P2), D3 → #3694 (P1), D4 → #3703 (P3), D5 → #3704 (P1) (2026-12-14; labels not applied: the QA account has no label permission, owners to set them)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J1 | UJ-TOOLKIT-001 Connect a system once | **PASS** | yes: a GitHub toolkit with a credential created from inside the form (token from a project secret), 2 tools, saved, reopened unchanged, Raw JSON agrees, Cancel reverts, and the Test pane reads the repo marker | `PASS` · `evidence/j1-PASS.webm` |
| J2 | UJ-TOOLKIT-002 Prove a tool works before anyone relies on it | **KNOWN** (D1) | mostly: both tools run from the Test pane and return the real data (marker file, `main` branch). The result can't be copied (no copy control, D1), and Test runs are not kept in Run history (documented, see parity) | `KNOWN` · `evidence/j2-KNOWN.webm` |
| J3 | UJ-TOOLKIT-003 Give an agent the toolkit and get real data in chat | **KNOWN** (D2) | yes for the main value: an existing toolkit attaches from the agent's Tools, stays after reload, and the agent reads the repo and shows the `read_file` call. **Create new** does not return to the agent and does not attach the new toolkit (D2); the user must go back and pick it by hand | `KNOWN` · `evidence/j3-KNOWN.webm` |
| J4 | UJ-TOOLKIT-004 Use a toolkit in chat without an agent | **KNOWN** (D5) | partly: a toolkit switched on from the chat's + → Toolkits list joins the chat, the reply calls `read_file` and quotes the marker, and it survives a reload. **But** + → Toolkits → **Create Toolkit** can't create one: the side editor has no credential field and **Create does nothing** (no request, no error, the editor stays open) (D5) | `KNOWN` · `evidence/j4-KNOWN.webm` |
| J5 | UJ-TOOLKIT-005 Give least privilege | **PASS** | yes: 4 tool groups with counts, the Read header selects all 27, a search keeps the selection, Save + reload keep it (28 tools, `delete_file` in, `create_file` out); the agent says "I don't have a create_file tool" and lists only its tools, no call | `PASS` · `evidence/j5-PASS.webm` |
| J6 | UJ-TOOLKIT-006 Write tools ask before they change a real system | **KNOWN** (D3) | yes: the non-sensitive Confluence update runs without a card; Confluence `delete_page`, GitHub `delete_file` and Artifact `delete_file` all stop at a card naming `<toolkit>.<tool>`, its parameters and the EPAM policy; only the authorized delete happens; the Test pane refuses the sensitive tool. **But** two toolkits that share a tool name (GitHub + Artifact `read_file`/`delete_file`) on one agent break every chat (D3), so the planned single 3-vendor agent is impossible and the journey uses two agents | `KNOWN` · `evidence/j6-KNOWN.webm` |
| J7 | UJ-TOOLKIT-007 Turn a toolkit's data into an index and keep it fresh | **KNOWN** (D4) | yes: two indexes with different whitelists count 3 and 2 documents; the summary is formatted; after alpha.md changed on GitHub, Reindex re-processes only that file (`1 / 3`, "2 documents already indexed (unchanged)", same as the old app) and a search returns the v2 marker. **But** the History message of the manual reindex says "Successfully reindexed by schedule" with `"indexed": undefined` (D4, cosmetic/misleading) | `KNOWN` · `evidence/j7-KNOWN.webm` |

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

**J4. UJ-TOOLKIT-004 Use a toolkit in chat without an agent** — spec `specs/j4-chat-toolkit.js`, run `12141517` → `KNOWN` (8/10 checks; both failed ones tagged D5), video `evidence/j4-KNOWN.webm`, result `evidence/j4.json`
- Step 1 → + → Toolkits lists Create Toolkit, a search box and the project's toolkits with switches (`evidence/j4-1-menu.png`).
- Step 2 → **D5**: Create Toolkit opens the "New Toolkit" side editor in the chat; after GitHub it shows Toolkit Name, Description, Embedding Model, Active/Base Branch, Repository and TOOLS, but **no Github Configuration (credential) field** (`evidence/j4-2-fields.png`, from the diag run of the same flow). With name, repository and Read file filled, **Create** sends no request, shows no error and the editor stays open; no `qa5-tk-j4-*` toolkit exists afterwards (`evidence/j4-2-created.png`). Old app: the same form has the credential and Create saves (`old/j4-4-form.png`, `old/j4-5-created.png`). Code: the chat editor renders `ToolkitForm` without `slots` (`features/toolkits/ui/ToolkitEditorParts.tsx:211`, origin/main `b1a8f5a0a`); the full page passes `slots={{ renderCredentialPicker, … }}` (`pages/toolkits/CreateToolkit.tsx:247-253,365`), so the required credential can't be set and the form never validates.
- Step 3 → workaround: the same toolkit made over the API, then switched on from + → Toolkits (search by name) → participants panel "Toolkits · 1" (`evidence/j4-3-participants.png`).
- Step 4 → thought `read_file` with the file body, reply "Marker: QA5-TK-4101", "Done · 1 of 1 checks" (`evidence/j4-4-reply.png`).
- Step 5 → after reload the conversation still lists the toolkit (`evidence/j4-5-reload.png`).
- Info: the + menu does not close on Escape (a click outside closes it). Discarding a dirty side editor asks "You are editing now. Do you want to discard current changes and continue?". A dirty editor left open makes the next navigation stop at a browser "leave page?" dialog (it blocked 4 runs of the harness).
- Attempts: 9 runs (12141453–12141517). All failures were spec/harness: the leave-page dialog from an editor left open by my diag, the Toolkits submenu not open yet, a too-broad credential locator, the toolkit list loaded before the API create, the + menu not closing on Escape. Run 3 needed `FORCE=1` (granted by Samvel).

**J5. UJ-TOOLKIT-005 Give least privilege** — spec `specs/j5-least-privilege.js`, run `12141535` → `PASS` (12/12 checks), video `evidence/j5-PASS.webm`, result `evidence/j5.json`
- Step 1 → groups Read `1 / 27`, Create & update `0 / 13`, Delete `0 / 3`, Execute `0 / 2`, TOOLS `1/45`, as in the old app (`evidence/j5-1-groups.png`, `old/j5-1-groups.png`).
- Step 2 → the Read header checkbox → `27 / 27`; others 0 (`evidence/j5-2-read-all.png`).
- Step 3 → search "delete" → Delete file → clear → Read still `27 / 27`, Delete `1 / 3` (`evidence/j5-3-after-search.png`).
- Step 4 → Save → reload → same counts; saved `selected_tools` has 28 tools with `delete_file`, without `create_file` (`evidence/j5-4-reload.png`).
- Step 5 → "I don't have a create_file tool, so I can't create qa5-tk/j5-new.md" + the list of its GitHub tools; no tool call (`evidence/j5-5-reply.png`). Old app: same answer (`old/j5-4-agent.png`).
- Step 6 → the toolkit card is on the agent (`evidence/j5-6-card.png`). #3468 (no "tools not available" notice for a *blocked* tool) is closed; not part of this run.
- Attempts: 2 runs. 12141533 FAIL (spec: my check did not accept the curly apostrophe in "don’t"). 12141535 PASS.

**J6. UJ-TOOLKIT-006 Write tools ask before they change a real system** — spec `specs/j6-sensitive-writes.js`, wrapper `specs/j6.sh`, run `12141312` → `KNOWN` (18/19 checks; the failed one is tagged D3), video `evidence/j6-KNOWN.webm`, result `evidence/j6.json`, wrapper log `evidence/j6-wrapper.log`
- Step 0 → j6.sh made `qa5-tk/j6-<stamp>.md` on GitHub and two pages in Confluence space SD. The spec seeded the credential, bucket file and toolkits: GitHub (`delete_file`, `list_branches_in_repo`), Confluence (`read_page_by_id`, `update_page_by_id`, `delete_page`), Artifact (`list_files`, `delete_file`). Agent 1 has GitHub + Confluence; agent 2 has Artifact (`evidence/j6-0.png`).
- Step 1 → `update_page_by_id` runs with **no card**; the reply links the page, version 2; read-back has the v2 marker (`evidence/j6-1-reply.png`).
- Step 2 → `delete_page` → card "Sensitive Action Authorization Required … `qa5-tk-j6-conf-<run>.delete_page` · Parameters page_id … EPAM requires approval before running the sensitive action" with **Authorize / Block / Block with Comment**; the page exists while the card waits; Authorize → "Page with ID … has been successfully deleted"; Confluence then answers **404** for the page (`evidence/j6-2-card.png`, `evidence/j6-2-reply.png`, wrapper log).
- Step 3 → GitHub `delete_file` card with the path → Block with Comment "Keep this file, it is reference QA5-HOLD-<run>" → reply "The delete request was blocked and not executed. The blocker said: … QA5-HOLD-<run>"; GitHub still has the file (**200**) (`evidence/j6-3-card.png`, `evidence/j6-3-reply.png`).
- Step 4 → Artifact `delete_file` card with `filename` → **Block** → "Deletion was not executed: denied by user"; the turn goes on, and `list_files` names the file. Info: in run 12141301 the same `list_files` call answered "no such file or bucket" for an existing bucket; not reproduced in 2 other runs (`evidence/j6-4-card.png`, `evidence/j6-4-reply.png`).
- Step 5 → Test pane, GitHub Delete file → RUN TOOL → "The tool "delete_file" is marked sensitive by this deployment's tool policy and needs a confirmation this route cannot ask for, so it was not run." Safe (nothing deleted), but there is no way to authorize it from the Test pane (`evidence/j6-5-test-pane.png`). Parity: the old Test page runs any tool.
- Step 6 → **D3**: agent with GitHub `read_file` + Artifact `read_file` → "Request refused by policy" `MODEL_REQUEST_REJECTED` (`evidence/j6-6-overlap.png`). Old app, same pair: answers with the marker (`old/j6-0-overlap.png`). Isolated with `specs/diag-policy.js` (`notes/diag-policy.json`): each toolkit alone works, every pair without a shared name works, and both pairs with a shared name (`read_file`, `delete_file`) fail.
- Info: the reply header "Goal …" came out **in Spanish** for English prompts in most J6 turns (e.g. "Eliminar el archivo … del toolkit de artefactos …"); see J3. Language only, the answer is English.
- Attempts: 5 runs. 12141208 ENV (the agent had all 3 toolkits, so D3 refused everything; fixture writes through the Test API were refused). 12141229 stopped by me (same D3). 12141248 lost its verdict to a harness UTF-8 crash (F10; screenshots kept in `evidence/attempts/`). 12141301 FAIL (spec: a 504 from my own read-back of the deleted page, plus a card-text check for the word "confluence"). 12141312 KNOWN.

**J7. UJ-TOOLKIT-007 Turn a toolkit's data into an index and keep it fresh** — spec `specs/j7-index-reindex.js`, run `12141403` → `KNOWN` (13/14 checks; the failed one is tagged D4), video `evidence/j7-KNOWN.webm`, result `evidence/j7.json`
- Step 0 → credential + GitHub toolkit (`index_data`, `search_index`, `stepback_*`, `remove_index`, `read_file`, embedding `text-embedding-3-small`, active branch `qa5-tk-j7`) and an editor agent (`update_file`) that resets alpha.md to v1 (`evidence/j7-0.png`).
- Step 1 → Add index `qa5all<run>`, Branch `qa5-tk-j7`, Whitelist `["qa5-tk-idx/*"]` → the card shows `0 / 3` (`evidence/j7-1-all.png`).
- Step 2 → `qa5md<run>` with `["qa5-tk-idx/*.md"]` → `0 / 2` (gamma.txt excluded); the first card still `0 / 3` (`evidence/j7-2-both.png`).
- Step 3 → History of the `.md` index: "✅ 2 documents indexed", formatted (`evidence/j7-3-summary.png`).
- Step 4 → the agent changes alpha.md to v2 (`evidence/j7-4-source-change.png`) → Reindex → dialog "Are you sure to reindex the … index? This will replace all current index data and can't be undone once started." (`evidence/j7-4-dialog.png`) → the card shows `1 / 3` (`evidence/j7-4-after.png`). Same as the old app: "1 file indexed … 2 files already indexed (unchanged)" (`old/j7-3-reindex-result.png`). Info: the dialog says it "will replace all current index data", but the run keeps unchanged documents; the result is right, the wording overstates it.
- Step 5 → History: Created + Reindexed ×2, "✅ 1 document indexed · 2 documents already indexed (unchanged)". **D4**: the run's message reads "Successfully reindexed by schedule `{ "reindexed": 1, "indexed": undefined }`" though Schedule is off and the run was manual (`evidence/j7-5-history.png`). Search Index for the v2 marker returns `qa5-tk-idx/alpha.md` with `Ref: QA5-TK-7-<run>-v2` (`evidence/j7-5-search.png`).
- Attempts: 3 runs. 12141329 FAIL (spec: the editor agent's `update_file` on `main` was refused, "You're attempting to commit directly to the main branch, which is protected", so alpha.md stayed v1; my `poll()` check passed on timeout. The counter locator also picked the wrong card. Moved the journey to branch `qa5-tk-j7`; screenshots in `evidence/attempts/j7-12141329/`). 12141345 PASS (before the D4 check was added). 12141403 KNOWN.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 ([#3680](https://github.com/elitea-ng/elitea-platform/issues/3680)) | Low | J2 · The Test pane result of a toolkit tool has **no copy control**. The old app has Copy markdown and Copy text with a "Text copied to clipboard." toast (TMS ELITEA-4758, critical). Workaround: select the text by hand. | `evidence/j2-3.png`, `old/j2-3-result.png`, `old/j2-4-copy.png`, step 3 of `evidence/j2.json` |
| D2 ([#3684](https://github.com/elitea-ng/elitea-platform/issues/3684)) | Medium | J3 · **Create new** in the agent's + Toolkit menu does not return to the agent and does not attach the new toolkit. The menu sends `return_url`/`source_application_id`, but the create page ignores them (`CreateToolkit.tsx:124-127`, "NOT YET PORTED"). Old app: back on the agent with the toolkit attached. Workaround: go back to the agent and pick the toolkit from the menu. Same pattern as Skills #3480 (closed). | `evidence/j3-5.png`, `evidence/j3-4-after-save.png`, `old/j3-5-returned.png` |
| D3 ([#3694](https://github.com/elitea-ng/elitea-platform/issues/3694)) | High | J6 · Two toolkits on one agent that share a tool name (GitHub + Artifact both have `read_file`, `delete_file`) make **every** chat of the agent fail: "Request refused by policy" `MODEL_REQUEST_REJECTED`, even for "say hello". The old app answers and calls the right toolkit. Common in real setups (GitHub/GitLab/Bitbucket/ADO Repos/Artifact share file tool names). Workaround: don't combine such toolkits, or deselect the shared tool in one. Related: #983 (same for MCP, closed). | `evidence/j6-6-overlap.png`, `old/j6-0-overlap.png`, `notes/diag-policy.json` |
| D4 ([#3703](https://github.com/elitea-ng/elitea-platform/issues/3703)) | Low | J7 · The index History message of a **manual** Reindex says "Successfully reindexed by schedule" and shows `{ "reindexed": 1, "indexed": undefined }`. Schedule is off. The history entry of a finished run has `total`, not `indexed`, and the text is hard-coded (`useIndexHistory.hooks.ts:136-138`, origin/main `b1a8f5a0a`). Misleading: the user reads it as a scheduled run and a broken count. The notifications text already drops "by schedule" for manual runs (`notifications/lib/legacyText.ts:84`). | `evidence/j7-5-history.png`, `bugs/d4-body.md` |
| D5 ([#3704](https://github.com/elitea-ng/elitea-platform/issues/3704)) | High | J4 · Chat + → Toolkits → **Create Toolkit**: the side editor has no credential field (GitHub: no Github Configuration) and **Create does nothing**: no request, no message, the editor stays open. Creating a toolkit from the chat is impossible; the old app creates it and adds it to the chat. Cause: `ToolkitEditorParts.tsx:211` renders `ToolkitForm` without `slots.renderCredentialPicker`. | `evidence/j4-2-fields.png`, `evidence/j4-2-created.png`, `old/j4-4-form.png`, `old/j4-5-created.png` |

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
| 4 | `specs/j4-chat-toolkit.js` | 0–5 | same as J1 + a chat model | D5 (step 2) | `12141517` `KNOWN` |
| 5 | `specs/j5-least-privilege.js` | 0–6 | same as J1 + a chat model | — | `12141535` `PASS` |
| 6 | `specs/j6-sensitive-writes.js` via `specs/j6.sh` | 0–6 | J1 vars + Confluence credential `CONF_CRED` (project secret `qa5_tk_atlassian_key`), Guardrails policy as above, the QA's `.env` for the wrapper | D3 (step 6) | `12141312` `KNOWN` |
| 7 | `specs/j7-index-reindex.js` | 0–5 | J1 vars, GitHub branch `qa5-tk-j7` with `qa5-tk-idx/` (alpha.md, beta.md, gamma.txt), an embedding model | D4 (step 5) | `12141403` `KNOWN` |

## Parity differences (by design / docs, not defects)

- J1 · **docs drift**: old docs (`menus/toolkits.mdx`) say the toolbar has **+ Add**; the new UI shows **+ New toolkit** (`evidence/j1-1.png`).
- J1 · label: the old **Discard** is **Cancel** in the new app; same behaviour (reverts unsaved edits, no dialog).
- J1 · the old app keeps an unsaved toolkit edit across a reload as a local draft (`old/j1-5-dirty.png`); not checked in the new app (not part of the journey).
- J1 · the new create form has no **Pgvector Configuration** field (the old one has it, `old/j1-1-form.png`). It matters for indexing, J7/J8.
- J6 · the toolkit **Test pane can't run write or sensitive tools**: writes are refused (`effectful_tool_unavailable`, "this route only runs read-only tools"), sensitive ones answer "needs a confirmation this route cannot ask for, so it was not run". The old Test page runs any tool. Safe by design (`toolkitrun/response.go`), but the new docs (`test-toolkit-tools.mdx`) still say to "move on to testing the write tools you actually plan to use" there: **docs drift**.
- J2 · **Run history keeps conversations, not Test runs**: in the old app, toolkit Run History lists each Test run with its parameters and output (`old/j2-5-history.png`, `old/j2-6-run.png`; TMS ELITEA-3981). The new app shows "No runs yet … Attach it to a chat to start its history", and the new docs (`how-tos/credentials-toolkits/test-toolkit-tools.mdx`) say: "There's no history of individual Test tools runs to come back to". This is by design (`evidence/j2-5.png`).
- J7 · old: indexing runs from the toolkit's Test page (Index data → Run Test) and the report is JSON in the results (`old/j7-2-index-result.png`). New: an **Indexes** tab with index cards (reindexed / total), Run / Configuration / History and a formatted summary. Both re-process only changed files on reindex.

## Corrected along the way

- Expectations changed mid-round (old value → new value, why).

## Test data left on https://demo.elitea.ai project 16

- Project secret `qa5_tk_atlassian_key` (the Atlassian key from the QA's `.env`) and credential `qa5-tk-conf-cred` (id 110, Confluence, space SD): J6 preconditions. Credential `qa5-tk-cred-check` (id 118). Per Samvel (2026-12-14) everything is test data; leftovers from aborted runs are not removed.
- Project secret `qa5_tk_github_token` (GitHub token from the QA's `.env`; the precondition for J1 and the later journeys).
- GitHub `SPEC_VARS.REPO` (private), file `qa5-tk/marker.md` on `main` (`Marker: QA5-TK-4101`).
- GitHub branch `qa5-tk-j7` of the same repo with `qa5-tk-idx/alpha.md|beta.md|gamma.txt` (J7). J7 runs keep their toolkit, credential, editor toolkit, agent and 2 indexes (last run: toolkit 90, credential 124).
- J1, J2 and J3 runs delete their own toolkit and credential; checked after the PASS run: no `qa5-tk-cred-*` or `qa5-tk-j1-*` left in project 16.

- dev.elitea.ai project 13 (old app, J2 walk): secret `qa5_tk_github_token`, credential `qa5-tk-cred-old` (id 197), toolkit `qa5-tk-j2-old` (id 552), agent `qa5-tk-j3-old` (id 484, with toolkits 552 and `qa5-tk-j6-art-old` 554 over bucket `qa5-tk-j6-old`). Toolkit `qa5-tk-j3-new-old` (553) deleted.
- dev.elitea.ai project 13: toolkit `qa5-tk-j7-old` (id 555, GitHub + `elitea-pgvector`) with index `qa5oldall` (J7 walk).
- dev.elitea.ai project 13: toolkit `qa5-tk-j4-old` (made from the chat), toolkit `qa5-tk-j5-old` (557) and agent `qa5-tk-j5-old-ag` (485).

Filed in elitea-ng/elitea-platform: #3680 (D1), #3684 (D2), #3694 (D3), #3703 (D4), #3704 (D5); type Bug and labels for the owners.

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
| F10 | verify §2 (run.sh, Windows) | `verdict.py summarize` crashed reading the run output (`open()` defaults to cp1252; byte 0x8f in a Spanish "Goal" line), so a 12-minute J6 run lost its verdict and JSON | 1 full run | tool | `run.sh`: `export PYTHONUTF8=1` too, so `open()` reads UTF-8, in `_shared/harness/run.sh` (F4 fixed only the console) | applied |
| F11 | verify (fixtures) | The new app's `test_tool` route runs **read-only tools only** (`effectful_tool_unavailable`), so a spec can't seed GitHub files or Confluence pages through a toolkit. The fixtures moved into a wrapper `specs/j6.sh` that calls GitHub/Confluence directly with the QA's `.env` | 3 calls | gotcha | `_shared/references/ui-gotchas.md` | applied |
| F8 | verify §2 (Test pane) | The Test pane's Tool menu does not close on Escape; a spec that closes it and then clicks the combobox again times out | 1 run | gotcha | `_shared/references/ui-gotchas.md` | applied |
| F12 | verify (spec helpers) | `poll()` returns the last value on timeout instead of throwing, so `poll(...).then(() => true)` reported "changed" when the file never changed; one J7 run went to the wrong root cause | 1 run | gotcha | `_shared/references/ui-gotchas.md`: test `poll()`'s return value | applied |
| F13 | verify (fixtures) | The GitHub toolkit refuses `update_file`/`create_file` on the protected `main` ("create a new branch"); seed a work branch for journeys that edit the source | 1 run | gotcha | `_shared/references/ui-gotchas.md` | applied |
| F14 | verify (harness) | `_helpers.js` falls back to `page.goto(BASE + '/app')`, which answers **404** on demo (`/app/` and the bare base URL work); Samvel spotted it | 1 call | tool | `_helpers.js` and `envcheck.sh`: go to `${BASE}/` (redirects to `/app/`) → `_shared/harness/lib/_helpers.js` | applied |
| F15 | verify (session) | A side editor left dirty (by a diag) puts a `beforeunload` "leave page?" dialog on the next navigation; every later run then dies at its first `goto` with only "Modal state" in the error. Accept the dialog (`playwright-cli dialog-accept`) and go to `about:blank` before a run; specs that open editors register `page.on('dialog', d => d.accept())` | 4 runs | gotcha | `_shared/references/ui-gotchas.md` | applied |

- **Write a row for:** a step that cost ≥3 extra calls, a retry, a wrong expectation, a missing source or tool, a payload
  found by trial, a UI trap, or a rule that was unclear, wrong or ignored. No friction at all → one row
  `| F1 | — | none | | | | applied |`.
- **Cost:** extra calls / minutes / what it put at risk (e.g. "6 calls", "J4 not observed", "false FAIL avoided by the control").
- **Type:** `fact`, `gotcha`, `payload`, `mapping` (a `sources.py` keyword), `rule`, `budget`, `tool`.
- **Status:**
  - `applied`: already added during this round. Only `fact`/`gotcha`/`payload`/`mapping` get applied directly, as a line
    in the named reference file stamped `(✔ <date> SamvelSimonyan)`.
  - `open`: a proposal. `rule`/`budget`/`tool` changes are not edited into SKILL.md during a round.
