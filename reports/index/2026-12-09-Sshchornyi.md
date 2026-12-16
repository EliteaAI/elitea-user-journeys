> Published 2026-12-09 by Sshchornyi. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/index/`](../../evidence/index/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-index`.

# indexes — J1, J2 verified on demo.elitea.ai (2026-12-09 / 2026-12-10)

Scope: does the new platform (https://demo.elitea.ai, project 17) deliver J1 of the old ELITEA indexes feature (dev.elitea.ai)? **J1–J4** were tested in this pass; J5–J6 are not run. Journeys and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`.
Fixtures were created over the API; **every verdict below was observed in the UI** and comes from a recorded run of the
journey's repro spec (`specs/j1-create-index.js`: video, a screenshot per step and a JSON result in `evidence/`).
Fixtures carry a unique marker line (`Ref: IDX-…`).

QA: Sshchornyi · started 2026-12-09 · Build: not shown in the UI
Filed: elitea-ng/elitea-platform #3428 (D1, D2; filed by the user)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J1 | Create an index and see it complete | **PASS** | Yes. An index is created from an Artifact toolkit, runs, and ends with 2 files indexed and 1 skipped, as in the old app. Completion is shown only as card counters (parity difference P1). | `PASS` · `evidence/j1-PASS.webm` (run 12091613) |
| J2 | Watch progress, stop a run | **FAIL (known D1, D2)** | **No.** The run can be watched (In Progress + Stop), but Stop does not stop it: after confirming, the run is still In Progress, also after a page reload. | `KNOWN` · `evidence/j2-KNOWN.webm` (run 12101042) |
| J3 | Search an index | **PASS** | Yes. After indexing, the index page has a Run tab (Search Index, Cut Off 0.1, Search Top 10, Filter, Query) and a chat pane. The query `IDX-1002 beta vector search` returns the `qa5-beta.md` chunk with `Ref: IDX-1002` as the top hit. | `PASS` · `evidence/j3-PASS.webm` (run 12101116) |
| J4 | Reindex safely | **PARTIAL (known D3)** | Mostly. A normal reindex works: new run, same counters, the marker `IDX-1002` is still found after it. A **failed** reindex is shown clearly (Failed + reason), but the index page then disables the Run/search tab, so nothing in the index can be searched until a reindex succeeds. | `KNOWN` · `evidence/j4-KNOWN.webm` (run 12111130) |
| J5 | Save vs Save & Reindex | not run | | |
| J6 | Indexing summary and history | **PARTIAL (known D5, D6)** | Mostly: History lists runs with a categorised summary and reports renamed files as failed, but files are not named, a new index logs two entries (empty Created + run), and the run message shows raw JSON with `undefined`. | `KNOWN` · `evidence/j6-KNOWN.webm` (run 12141109) |
| J7 | Chunk size follows the per-type config | **PASS** | Yes. The Chunking Config is accepted and saved, and one index run chunks each type by its own limit: docx 13-16 words (limit 100 tokens), md 38-58 (300), xlsx 73-93 (600). The ordering docx < md < xlsx holds. Earlier D7 (docx/xlsx skipped) no longer reproduces. | `PASS` · `evidence/j7-PASS.webm` (run 12161520) |
| J8 | A schedule really runs, unattended, and the result is searchable | **FAIL (known D8)** | **No.** The schedule can be set (Advanced cron, Apply, switch on) but it never runs: 6 minutes after the set time the counter is still 0 / 1, History has no second run and Search does not find the new file `qa5-sched.txt`. A manual Reindex finds it, so the index is fine; only the schedule does not fire. Apply also saves the schedule switched off (parity difference). | `evidence/j8-KNOWN.webm` (run 12161327) |

## Evidence per journey

**J1. Create an index and see it complete** — spec `specs/j1-create-index.js`, run `12091613` → `PASS`, video `evidence/j1-PASS.webm`, result `evidence/j1.json`
- Step 0 → bucket `qa5-idx-12091613` with 3 files uploaded (201 ×3) and an Artifact toolkit with `index_data` + search tools selected (`evidence/j1-0.png`).
- Step 1 → New Index form is shown; **Index button is disabled until a name is typed** (`evidence/j1-1.png`).
- Step 2 → after typing the name and clicking Index, the card appears and shows **In Progress** with a Stop button (`evidence/j1-2.png`).
- Step 3 → In Progress ends after about 9 s. The card shows `0 / 2` indexed and a skipped counter of `1` (`evidence/j1-3.png`).
- Step 4 → a 40-character name is cut to 32 characters (`evidence/j1-4.png`).
- Control: the control run (index data run directly from the toolkit test tool, and the "Indexing is not available" gate) was **not walked**. No defect is claimed, so none was needed.
- Attempts: 3 FAILs, then PASS. Try 1 and try 2 were spec bugs: the spec expected the old app's "Index is ready" banner and a stale `Index` button locator. Both were fixed in the spec. Run 12091602 passed, and run 12091613 re-recorded it with video (FFmpeg had been missing). Earlier runs are archived in `evidence/attempts/`.

**J2. Watch progress, stop a run** — spec `specs/j2-stop-run.js`, run `12101042` → `KNOWN`, video `evidence/j2-KNOWN.webm`, result `evidence/j2.json`; control `specs/ctrl-j2-finish.js`, run `12101045` → `FAIL`, `evidence/ctrl-j2-finish-FAIL.webm`
- Step 0 → bucket `qa5-big-12101042` with 240 files (uploaded 240/240) and an Artifact toolkit with the index tools (`evidence/j2-0.png`).
- Step 1 → index `qa5-j2b-12101042` shows **In Progress**, a spinner and a red **Stop** button (`evidence/j2-1.png`). Old app also showed live log text; the new card shows only the spinner and `0 / 0`.
- Step 2 → Stop opens a "Warning" dialog "Are you sure to stop the indexing process?" with **Cancel** and **Discard** (`evidence/j2-2-dialog.png`). The dialog itself is expected (old app confirms too); the button labels are D2.
- After Discard the card is still **In Progress** with Stop, History stays disabled, no "Stopped" status and no Reindex button (`evidence/j2-2-after-discard.png`, `evidence/j2-2.png`). After a page reload it is still In Progress (D1).
- Control: the same 240-file index with no Stop is also still In Progress after 4 min (`evidence/ctrl-j2-finish-2.png`). So large runs are slow or stuck on this server. That does not explain D1: cancel must set the state to cancelled at once.
- Server view (not a verdict, root-cause aid): `DELETE /elitea_core/index_cancel/prompt_lib/17/{toolkit}/{index}/{task}` answers **204**, and `index_meta` still reports `in_progress` with the same `task_id` several minutes later. A repeated cancel by hand gave the same result.
- Attempts: 6 runs. Spec bugs fixed along the way: unanswered confirm dialog (run 1), a "Cancel" text match on the disabled form button giving a false pass, and a reload check that read the page before the card rendered. Earlier runs were deleted on request.

**J3. Search an index** — spec `specs/j3-search-index.js`, run `12101116` → `PASS`, video `evidence/j3-PASS.webm`, result `evidence/j3.json`
- Step 0 → bucket `qa5-srch-12101116` (3 files, 201 ×3), toolkit `QA5-idx-tk-12101116` (id 21), index `qa5-j3-12101116` built through the form; the card shows `0 / 2` and 1 skipped (`evidence/j3-0.png`).
- Step 1 → clicking the index card opens the Run tab with a **Query** field and a chat pane: "Welcome! Configure search parameters and start searching the index" (`evidence/j3-1.png`).
- Step 2 → Tool is preselected to **Search Index** (`search_index`); Cut Off 0.1, Search Top 10, Filter, Extended Search and Output Fields are present, equivalent to the old app's fields (`evidence/j3-2.png`).
- Step 3 → Run with `IDX-1002 beta vector search`: the chat shows the tool result with `qa5-beta.md`, `page_content "# QA5 beta\nRef: IDX-1002\nBeta document about vector search."`, score 0.68, ahead of `qa5-alpha.txt` at 0.45 (`evidence/j3-3.png`).
- Step 4 (control) → query `IDX-1003 broken` (marker of the skipped `qa5-broken.bin`): the result has only the alpha and beta chunks, no `IDX-1003` (`evidence/j3-4.png`).
- Not verified: whether the Tool dropdown offers **Stepback Search Index** and **Stepback Summary Index**. The spec read the dropdown only in its closed state (0 labels found), so J3 covers Search Index only. Search Top and Cut Off were not varied. The first search took ~70 s in the run (not measured separately from the answer wait). Result is shown as the raw tool JSON in chat, as in the old app (`page_content`, `key`).
- Attempts: 1 (PASS first run). A diag run (`./run.sh diag j3`) found the Query/Run locators.

**J4. Reindex safely** — spec `specs/j4-safe-reindex.js`, run `12111130` → `KNOWN`, video `evidence/j4-KNOWN.webm`, result `evidence/j4.json`
- Step 0 → bucket `qa5-rei-12111130` (3 files, 201 ×3), toolkit `QA5-idx-tk-12111130` (id 24), index built through the form: `0 / 2`, 1 skipped. Control search before the reindex finds `IDX-1002` (`evidence/j4-0.png`).
- Step 1 → Reindex lives on the index's **Configuration** view (disabled on Run/History). It opens "Reindex confirmation — Are you sure to reindex the … index? This will replace all current index data and can't be undone once started." with Cancel / Reindex (`evidence/j4-dialog.png`). After confirming, the run finishes and the card shows `0 / 2` again, no Failed text, Reindex available (`evidence/j4-1.png`). Same dialog as the old app.
- Step 2 → Run tab, query `IDX-1002 beta vector search`: the chat returns the `qa5-beta.md` chunk with `Ref: IDX-1002` (score 0.68) (`evidence/j4-2.png`).
- Step 3 → source broken by deleting the bucket (API, fixture of this run only), then Reindex + confirm: status **Failed**, chat message "Indexing failed (2 s) … the bucket '…' was not found or is not readable" (`evidence/j4-3-failed.png`). **The Run tab is disabled**; tooltip "Not valid index state for running tools" (`evidence/j4-3.png`). The old content therefore cannot be searched from the UI (D3).
- Control: step 0's search before the reindex, and step 2 after a successful one, both work. A disabled Run tab after a failed run is not an environment effect: it only appears in the Failed state.
- Not verified: whether the old vectors still exist after the failed run (the UI gives no way to search). The old app never showed a failed reindex, so parity for step 3 is judged against the journey expectation ("old content still searchable"). Server view: `index_meta` reports `state: failed`, history `created, completed, completed, failed`.
- Attempts: run 1 failed on a wrong tab locator (the index page uses a Run/Configuration/History button group, not tabs), run 2 passed steps 0–2 and showed the Run tab disabled in step 3; run 3 tags D3 → `KNOWN`.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | High | **Stop does not stop the run.** After confirming, the index stays In Progress with a Stop button, also after a reload; the server still reports `in_progress` and the same `task_id`. No Stopped status, no Reindex. Old app: banner "Stopped … Click Reindex" (`old/j2-5.png`). Repro 4/4 runs. Code: `elitea_core/api/v2/index_cancel.py:66` should set the row to `cancelled` (`application_tools.py:2405`) and answers `{"ok":true,"cancelled":…}` with 200. The server answers an empty 204, so the deployed build differs from this checkout or the request is handled elsewhere. Not confirmed. UI side: `indexesApi.ts:129` sends the DELETE and only invalidates the query. | `evidence/j2-2-after-discard.png`, `evidence/j2-KNOWN.webm`, `evidence/ctrl-j2-finish-2.png` |
| D2 | Low | **Stop confirmation has two negative buttons.** The dialog "Are you sure to stop the indexing process?" offers **Cancel** and **Discard**. Neither says Stop or Yes, and "Cancel" next to a "Stop" action is ambiguous: users cannot tell which one stops the run. | `evidence/j2-2-dialog.png` |
| D3 | Medium | **After a failed reindex the index cannot be searched.** The index state becomes `failed`, and the Run tab is disabled ("Not valid index state for running tools"), so a user whose source broke loses search on content that was indexed before. Journey expectation: failed reindex, old content still searchable. Repro 3/3 runs. Code: `computeDisableRunTabReason` (`IndexDetails.helpers.ts:14`) allows Run only for `RUNNABLE_INDEX_STATUSES` = completed/partly_indexed (`indexDetails.constants.ts:59`). Whether the vectors survive a failed run is not verified. | `evidence/j4-3.png`, `evidence/j4-3-failed.png`, `evidence/j4-KNOWN.webm` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another
env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). How to re-run and read the result: `specs/README.md`. On Windows run it with
`PYTHONUTF8=1` (see Skill feedback F2).

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 1 | `specs/j1-create-index.js` | 0–4 | embedding model `text-embedding-3-small`, PgVector | none | `12091613` `PASS` |
| 2 | `specs/j2-stop-run.js` | 0–2 | same | D1, D2 | `12101042` `KNOWN` |
| 3 | `specs/j3-search-index.js` | 0–4 | same | none | `12101116` `PASS` |
| 4 | `specs/j4-safe-reindex.js` | 0–3 | same | D3 | `12111130` `KNOWN` |
| 6 | `specs/j6-summary-history.js` | 0–3 | same | D5, D6 | `12141109` `KNOWN` |
| ctrl | `specs/ctrl-j2-finish.js` | 0–2 | same | none | `12101045` `FAIL` (run never finishes in 4 min) |

## Parity differences (by design / docs, not defects)

- **P1.** Old app shows a banner "Index is ready! 2 files indexed, 1 file not indexed. The index is ready to search." (`old/j1-3.png`). The new app shows no banner on the Run tab. Completion is only the card counters `0 / 2` and the skipped `1`, and the In Progress state disappears. The wording in JOURNEYS.md step 3 already expected "Completed/Partially indexed"; it is now stated as counters in the spec.
- **P2.** Old docs say Index Name `max_length=7`. Both apps allow 32 characters (docs error, already recorded in JOURNEYS.md).
- **P3.** JOURNEYS.md warned that `index_data` is listed in `unavailable_tools` for the demo toolkits 1, 4, 5. A toolkit created over the API with `index_data` in `selected_tools` (toolkit 12) indexed fine, so the warning applies to the existing toolkits only (they are missing it in their selected tools), not to the product.

## Corrected along the way

- J1 step 2/3 expectation: "Completed / Partially indexed status" and "Index is ready" banner → In Progress state, then card counters `0 / 2` and skipped `1`. Why: the new UI has no status text or banner for a finished run.

## Test data left on https://demo.elitea.ai project 17

- Toolkit `QA5-idx-tk-12091602` (id 12) and `QA5-idx-tk-12091613`, each with index `qa5-j1-<stamp>`; buckets `qa5-idx-12091602` and `qa5-idx-12091613`. Earlier attempts also left `QA5-idx-tk-12091555` and `QA5-idx-tk-12091559` with their buckets.
- J2: toolkit `QA5-idx-tk-12101042` (id 19, index still In Progress) with bucket `qa5-big-12101042`; control toolkit `QA5-idx-tk-12101045` (id 20) with bucket `qa5-ctl-12101045`. Kept as evidence; delete with `DELETE /elitea_core/tool/prompt_lib/17/{id}` and `DELETE /artifacts/buckets/17/{bucket}`. Earlier J2 fixtures were deleted.
- J3: toolkit `QA5-idx-tk-12101116` (id 21) with index `qa5-j3-12101116` and bucket `qa5-srch-12101116`.
- J4: toolkit `QA5-idx-tk-12111130` (id 24) with index `qa5-j4-12111130` (state failed); bucket `qa5-rei-12111130` was deleted by the spec. Earlier J4 attempts left toolkits 22, 23 and their indexes.

Filed by the user as #3428 (D1, D2). Nothing filed by Claude.

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | verify-ng · fixtures | Index fixtures had no payload in `ng-api.md`. Found by trial: `POST /artifacts/buckets/{pid} {name}`; upload `POST /artifacts/objects/{pid}/{bucket}?overwrite=true` multipart field `file`; toolkit `POST /elitea_core/tools/prompt_lib/{pid} {name,type:'artifact',settings:{bucket,embedding_model,selected_tools:[…]}}` → 201. Delete: `DELETE /elitea_core/tool/prompt_lib/{pid}/{id}`, `DELETE /artifacts/buckets/{pid}/{bucket}` → 204. | 5 calls | payload | `_shared/references/ng-api.md` | applied |
| F2 | run.sh on Windows | The summary printer crashed on `✔` under Python cp1252; the run itself and the JSON were fine. Fix: `PYTHONUTF8=1 ./run.sh N`. | 1 call, 1 wasted run | gotcha | `_shared/references/ui-gotchas.md` | applied |
| F3 | run.sh on Windows | (fixed 2026-12-10: `OUT="$(pwd -W)"` in `run.sh`) `OUT="$PWD"` is a Git Bash style path (drive letter as a folder); the node process wrote the screenshots to a doubled `c` folder next to the drive root instead of `evidence/`. The JSON and the video are fine. Workaround: copy `jN-*.png` back from that doubled folder. Proper fix: use `pwd -W` in `run.sh` on Windows. | 4 calls | tool | `_shared/harness/run.sh` | applied in the round copy; port to `_shared` open |
| F4 | run.sh video | `video-start` failed silently because FFmpeg was not installed (the runner discards its output), so the run had no video. Fix: `npx @playwright/cli install-browser ffmpeg`. The runner should check that the video file exists and print a warning. | 5 calls, 1 extra run with FORCE=1 | gotcha | `_shared/references/ui-gotchas.md`; `_shared/harness/run.sh` | applied (gotcha) / open (tool) |
| F5 | spec writing | The old app's wording ("Index is ready", banner) was assumed in the first spec; the new UI shows card counters (`aria-label` "reindexed / total indexed", "total skipped during indexing"). Two spec fixes before a PASS used up the retry cap, so the video re-run needed `FORCE=1`. | 2 failed runs | fact | `_shared/references/ui-gotchas.md` | applied |
| F6 | JOURNEYS.md | Header note says "J1 control: index_data in unavailable_tools for toolkits 1, 4, 5", which suggests J1 might be blocked; it isn't when `index_data` is in the toolkit's selected tools. | 0 | fact | `JOURNEYS.md` | applied |
| F7 | spec writing | Stop opens a confirm dialog (Cancel / Discard) that J2 in JOURNEYS.md did not list. A text match on `/cancel/` hits the form's disabled Cancel button and gives a false pass: match on `In Progress` gone and the Reindex button instead. After `page.reload()` wait for the index card before reading status. | 3 failed runs | gotcha | `_shared/references/ui-gotchas.md` | open |

## J5 — Save vs Save & Reindex: KNOWN (D4 reproduces)

Spec `specs/j5-save-reindex.js` · video `evidence/j5-KNOWN.webm` · result `evidence/j5.json`.

| Step | Result | Evidence |
|---|---|---|
| 0 Seed, build index | PASS: 2 indexed, 1 skipped | `evidence/j5-0.png` |
| 1 Clean form | PASS: only Reindex; no Save, no Save & Reindex | `evidence/j5-1.png` |
| 2 Progress Step 10 → 20 (slider, keyboard) | PASS: Save and Save & Reindex appear | `evidence/j5-2.png` |
| 3 Save | PASS: no run started, history unchanged, value 20 after reload | `evidence/j5-3.png` |
| 4 30 + Save & Reindex | PARTIAL: saved first, run completed (2 indexed), history gained a run, 30 persisted. **No confirmation dialog (D4)** | `evidence/j5-4.png` |

- **D4 (Low, parity).** The old app asks "Reindex confirmation — This will replace all current index data and can't be undone" before Save & Reindex (`old/j4-4.png`). In the new app the plain Reindex button asks (`IndexActionsParts.tsx:193`), but Save & Reindex (`:270`) starts the run at once, so a destructive replace happens with one click.
- Control: reload after Save keeps the value (step 3). Save does not touch history.
- Spec notes: the "Save" in the toolkit header is a different, disabled button; the spec counts only enabled buttons.
- Test data left: toolkits `QA5-idx-tk-12111307`…`QA5-idx-tk-12111330` (ids 25–29 and later), each with a `qa5-j5-*` index and `qa5-sr-*` bucket.

## J6 — Read the indexing summary and history: KNOWN (D5, D6 reproduce) → PARTIAL

Spec `specs/j6-summary-history.js` · run `12141109` · video `evidence/j6-KNOWN.webm` · result `evidence/j6.json`. Attempt 1 (run `12141106`) FAILed on my expectations only (I expected an "Indexed" row; the UI shows "Created" + "Reindexed"); fixed after reading the run text, tagged D5/D6.

| Step | Result | Evidence |
|---|---|---|
| 0 Seed, build index (toolkit 34) | PASS: 2 indexed, 1 skipped | `evidence/j6-0.png` |
| 1 History view | PARTIAL: Event/Date table with rows **Created** and **Reindexed**; the first run is labelled "Reindexed", never "Indexed" (D6). No Duration column (old app had one) | `evidence/j6-1.png` |
| 2 Open latest entry | PARTIAL: formatted summary "✅ 2 documents indexed / ⚠️ 1 document not indexed / Unsupported format (1)" — not raw JSON; **but the skipped file name is missing** (old: `qa5-broken.bin`) (D5). The chat message beside it says "Successfully reindexed by schedule `{ "reindexed": 0, "indexed": undefined }`" for a manual run (D6) | `evidence/j6-2.png` |
| 3 Control: reindex | PASS: History gains a second "Reindexed" row; summary "Up to date — 2 documents unchanged / 1 document not indexed" | `evidence/j6-3.png` |

Business value: **yes, mostly** — a user can see what ran, when, how many files were indexed and why one was skipped. Gaps below.

- **D5 (Medium).** The indexing summary doesn't say which files were skipped, not indexed or failed,. A user sees "Unsupported format (3)" and can't tell which files to fix. The old app listed up to 5 names per reason plus "… and N more" (e.g. "Unsupported format (3): 04_LLM Provider Tests (1).ppt, ITV.drawio, regular.doc"; "Could not be processed (6): corrupted.docx, … and 1 more"), file/files nouns (`item_labels`), the `partly_indexed` status with the banner "… The index is searchable, but some items are missing. Check History for details.", and an `errors` list. In the new app (J6 run `12141109`, toolkit 34) the report has `groups[].items` empty, nouns "documents", status `ok` despite 1 file not indexed, and no banner. Cause: the Rust indexing runtime records only counts per reason (`elitea-main/internal/application/indexregistry/report.go:36-38`; `ReportGroup` has no names sample; `ItemLabels` hard-coded at `:294`). The UI already renders names and "… and N more" (`IndexingReportSummary.tsx`), so the fix is on the worker/registry side: send a sample of names (5 per group + the remaining count). **Context: the new app is a few releases behind the old one in functionality, and this detailed indexing reporting is one of the missing functionalities** (old reference: `old/j6-1.png` and the old-app SharePoint report). The renamed-file control (`evidence/ctrl-j6-renamed-*-detail.png`) shows the same gap for **failed** files: "❌ 1 document failed / Could not be read (1)" and "⚠️ 1 document not indexed / The model refused the image (1)" never name `qa5-text-as-png.png`, `qa5-png-as-text.txt` or `qa5-real.png`, so with many files a user cannot tell which one failed. Reasons also differ from the old app's wording ("Could not be read" here, "Could not be processed" there). Not verified: a SharePoint index in the demo, which may be handled by the Python SDK indexer and send names.
- **D6 (Medium).** History records a new index as **two entries**: an empty **Created** row ("The index was created. No indexing run has finished yet.", "No documents to index") and a second row for the run that actually indexed the files and holds the results ("Reindexed", or "Partially Indexed" when something failed). Old app: a new index is **one** event ("Indexed") with the results, and only later reindexes are separate events (`old/j6-1.png`). Effects: the first run of a new index is never labelled as an indexing; with the run labelled "Reindexed" the user sees a reindex that never happened; the Created row is an empty entry that clutters the list. Also in the same view, the run message beside the summary is a raw template: `Successfully reindexed by schedule { "reindexed": 0, "indexed": undefined }` (literal `undefined`, raw JSON, "by schedule" for runs started by hand; seen in 5 runs: `12141106`, `12141109`, and the 3 renamed-file runs). Label strings: `indexDetails.constants.js:139`, `indexRunHistoryRow.helpers.js:24` (old UI); the server writes the history entries (`created` state first, then the run entry). The Created row repeats in every run (5/5, also for runs ending Partially Indexed), so it is not tied to one outcome. Server cause not traced. Spec checks tagged D6: `j6-summary-history.js` steps 1 and 2.
- **Control — renamed files** (`specs/ctrl-j6-renamed.js`, run `12141229` `PASS`, video `evidence/ctrl-j6-renamed-PASS.webm`; one index per file with one good `.txt` beside it): a text file renamed to `.png` → "✅ 1 document indexed / ❌ 1 document failed / Could not be read (1)" (`evidence/ctrl-j6-renamed-a-detail.png`); a PNG renamed to `.txt` → the same "failed / Could not be read (1)" (`…-b-detail.png`); a genuine 1×1 `.png` → "⚠️ 1 document not indexed / The model refused the image (1)" (`…-c-detail.png`). So renamed files are reported as **failed**, and the run is labelled "Partially Indexed". They are not named (D5), and the same D6 message `indexed: undefined` appears. In this run the first row is "Partially Indexed", not "Reindexed": the label follows the report status. Earlier, one 4-file run (a text-as-png, a png-as-txt, a real png and a good txt in one index) stayed In Progress for 10+ minutes while the server showed `in_progress` with no total; it did not reproduce when each file was indexed on its own (3/3 finished in ~50 s), so I can't pin it on a file type.
- Not checked: failed-run entry, schedule-initiated entries, toolkit-level run history, Duration. Control via API/`list_indexes` report categories was not run (spec asserts UI only).
- Test data left: toolkits `QA5-idx-tk-12141106` and `…09` (id 34 and later) with indexes `qa5-j6-*` and buckets `qa5-hs-*`; `specs/diag-hist.js` is a diag, not a verdict.

## J7 — Chunk size follows the per-type config (UJ-INDEX-007) — run 12161520 (2026-12-16)

**Verdict: PASS.** Spec `specs/j7-chunking-config.js`, repro `./run.sh 7`, video `evidence/j7-PASS.webm`, result `evidence/j7.json`. The run verdict is `PASS` and the tagged defect D7 reports `not reproduced`.

| Step | Result | Evidence |
|---|---|---|
| 0 Seed bucket with docx/md/xlsx + toolkit | OK, 3 uploads 201 | `evidence/j7-0.png` |
| 1 Chunking Config defaults | OK, 512 for text types | `evidence/j7-1.png` |
| 2 Replace config, name, Index | OK, editor holds exactly the 3 types | `evidence/j7-2.png`, `evidence/j7-2-config.png` |
| 3 Wait for completion | OK, counter `0 / 3`, no Failed state | `evidence/j7-3.png` |
| 4 Configuration tab | OK, `.docx` 100, `.md` 300, `.xlsx` 600 kept | `evidence/j7-4.png` |
| 5 Search `docxword10x05` | OK, result from `qa5-chunk.docx` | `evidence/j7-5.png` |
| 6 Measure chunks (marker words per chunk) | docx 13-16 (avg 15), md 38-58 (avg 56), xlsx 73-93 (avg 80); docx < md < xlsx | `evidence/j7-6.png` |

Old app (`notes/chunks-old.json`): docx 13-23, md 39-68, xlsx 94 words. The new app matches within the same limits. xlsx chunks are smaller than in v1 (73-93 vs 94), still below the 600-token limit.

### Defects
| # | Sev | Defect | Status |
|---|---|---|---|
| D7 | High | `.docx` and `.xlsx` skipped as "Unsupported format" in the new app (v1 indexed both). Filed as [elitea-ng/elitea-platform#3796](https://github.com/elitea-ng/elitea-platform/issues/3796). | **Fixed** (not reproduced on 2026-12-16, run 12161520). The issue is open; the owners close it. |

### History of this journey (same spec, same project)
| Date | Run | Result |
|---|---|---|
| 2026-12-15 | 12151108, 12151117, 12151119 | docx and xlsx skipped as "Unsupported format" (3 of 3 runs); only md indexed. Filed as D7, elitea-ng/elitea-platform#3796. Control with the default config failed the same way. |
| 2026-12-16 | 12161457 | All 3 files failed: History "Embedding failed (3) - 294 chunk(s) could not be embedded or stored", state "Partially indexed". Looks like an embedding-service fault, not chunking. |
| 2026-12-16 | 12161520 | PASS. docx and xlsx are indexed and chunked per type. |

D7 was reproduced 3 of 3 times on 2026-12-15 and no longer reproduces on 2026-12-16. I did not find what changed: the build is not shown in the UI, so a deployment between the two days is the likely cause. One passing run is not proof of a stable fix. The embedding failure of run 12161457 shows that the environment is not stable either.

Test data left in project 17: toolkits `QA5-chunk-tk-*` with indexes `qa5-chunk-*`, `qa5-chunkdef-*` and buckets `qa5-chunk-*`.

## J8 — A schedule really runs, unattended, and the result is searchable (UJ-INDEX-008): KNOWN (D8 reproduces)

Spec `specs/j8-scheduled-run.js` · video `evidence/j8-KNOWN.webm` · result `evidence/j8.json` · run 12161327 (2026-12-16). Control `specs/ctrl-j8-manual.js` (PASS, `evidence/ctrl-j8-manual-PASS.webm`). Repro `./run.sh 8` (about 6 min). Bug filed: [elitea-ng/elitea-platform#3940](https://github.com/elitea-ng/elitea-platform/issues/3940).
Attempts: 4 FAIL runs while the spec was fixed (spec bugs, listed under Corrected), then run 12161305 (FAIL on the product) and run 12161327 (KNOWN). The runs after the 3-run cap were done at the user's request.

| Step | Result | Evidence |
|---|---|---|
| 0 Seed; first run completes; `qa5-sched.txt` uploaded after it; marker not searchable | PASS (1 file indexed, marker absent) | `evidence/j8-0.png` |
| 1 Configuration sub-tab: switch and cog enabled, cog opens "Schedule settings" | PASS (also enabled on Run, disabled on History) | `evidence/j8-1.png` |
| 2 Advanced cron = now + 3 min (Europe/Kiev, same as the browser) | PASS | `evidence/j8-2.png` |
| 3 Apply, then turn the switch on | PASS; **Apply saves the schedule switched off** | `evidence/j8-3.png`, `evidence/j8-3-reopened.png` |
| 4 Away to Chat, wait past the time | PASS | `evidence/j8-4.png` |
| 5 Back on the index: reindexed by the schedule, "Last run … Success" | **FAIL, D8**: counter stays `0 / 1`, no last-run info | `evidence/j8-5.png` |
| 6 History lists a run by the schedule | **FAIL, D8**: only the first run's `Reindexed` and `Created` rows | `evidence/j8-6.png` |
| 7 Search the marker | **FAIL, D8**: only `qa5-alpha.txt` returned | `evidence/j8-7.png` |

Control (same index, manual Reindex): counter `0 / 2`, marker found from `qa5-sched.txt` (`evidence/ctrl-j8-manual-3.png`). The index can pick up the file; only the schedule did not run.

### Defect
| ID | Severity | Finding |
|---|---|---|
| D8 | High | **A schedule that is on and past its time never runs.** Filed as [#3940](https://github.com/elitea-ng/elitea-platform/issues/3940). Repro 2/2 (runs 12161305, 12161327): cron set to now + 3 min, switch on, waited about 6 min; no run in History, no change in the counter, marker not searchable. Old app: ran 26 s after the minute, "Last run … Success", marker found (`old/j11-3.png`, `old/j11-5.png`, `old/j11-6.png`). Root cause **not found**: the tick code looks right (`elitea_core/rpc/index_scheduling.py`; `utils/cron_utils.py:14` `is_cron_due`; `config.yml:64` `toolkit_index_scheduling_enabled: true`). To check on the server: tick logs for these indexes. |

### Parity differences and corrections
- **Apply leaves the schedule off.** Old: saving made the schedule Active. New: Apply saves `enabled:false`; the user must turn the switch on.
- **Modal:** Default / Advanced only. No name field and no card with "Last run / Next run" (old app had both).
- **Controls by sub-tab:** switch and cog are enabled on Run and Configuration, disabled on History (JOURNEYS.md said disabled on Run too). Reindex is enabled only on Configuration.
- Time zone: the modal saved `Europe/Kiev` (the browser's zone).
- Corrected in the spec: switch locator `input[role=switch]` (was a sibling checkbox); cron typed with `keyboard.type` (`fill()` left `__custom__`); step 2 checks the typed cron, not an "At HH:MM" preview; step 3 clicks the switch after Apply.

Test data left (project 17, `qa5-` names): toolkits `QA5-sch-tk-12151330`..`12161327` (ids 43-51), each with one `qa5-sch-*` index and bucket.
