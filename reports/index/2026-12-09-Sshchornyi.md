> Published 2026-12-09 by Sshchornyi. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/index/`](../../evidence/index/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-index`.

# indexes — J1 verified on demo.elitea.ai (2026-12-09)

Scope: does the new platform (https://demo.elitea.ai, project 17) deliver J1 of the old ELITEA indexes feature (dev.elitea.ai)? Only **J1** was tested in this pass; J2–J6 are not run. Journeys and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`.
Fixtures were created over the API; **every verdict below was observed in the UI** and comes from a recorded run of the
journey's repro spec (`specs/j1-create-index.js`: video, a screenshot per step and a JSON result in `evidence/`).
Fixtures carry a unique marker line (`Ref: IDX-…`).

QA: Sshchornyi · started 2026-12-09 · Build: not shown in the UI
Filed: not yet

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J1 | Create an index and see it complete | **PASS** | Yes. An index is created from an Artifact toolkit, runs, and ends with 2 files indexed and 1 skipped, as in the old app. Completion is shown only as card counters (parity difference P1). | `PASS` · `evidence/j1-PASS.webm` (run 12091613) |
| J2 | Watch progress, stop a run | not run | | |
| J3 | Search an index | not run | | |
| J4 | Reindex safely | not run | | |
| J5 | Save vs Save & Reindex | not run | | |
| J6 | Indexing summary and history | not run | | |

## Evidence per journey

**J1. Create an index and see it complete** — spec `specs/j1-create-index.js`, run `12091613` → `PASS`, video `evidence/j1-PASS.webm`, result `evidence/j1.json`
- Step 0 → bucket `qa5-idx-12091613` with 3 files uploaded (201 ×3) and an Artifact toolkit with `index_data` + search tools selected (`evidence/j1-0.png`).
- Step 1 → New Index form is shown; **Index button is disabled until a name is typed** (`evidence/j1-1.png`).
- Step 2 → after typing the name and clicking Index, the card appears and shows **In Progress** with a Stop button (`evidence/j1-2.png`).
- Step 3 → In Progress ends after about 9 s. The card shows `0 / 2` indexed and a skipped counter of `1` (`evidence/j1-3.png`).
- Step 4 → a 40-character name is cut to 32 characters (`evidence/j1-4.png`).
- Control: the control run (index data run directly from the toolkit test tool, and the "Indexing is not available" gate) was **not walked**. No defect is claimed, so none was needed.
- Attempts: 3 FAILs, then PASS. Try 1 and try 2 were spec bugs: the spec expected the old app's "Index is ready" banner and a stale `Index` button locator. Both were fixed in the spec. Run 12091602 passed, and run 12091613 re-recorded it with video (FFmpeg had been missing). Earlier runs are archived in `evidence/attempts/`.

## Defects / quality findings

None for J1.

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| — | — | no defect found in J1 | `./run.sh 1` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another
env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). How to re-run and read the result: `specs/README.md`. On Windows run it with
`PYTHONUTF8=1` (see Skill feedback F2).

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 1 | `specs/j1-create-index.js` | 0–4 | embedding model `text-embedding-3-small`, PgVector | none | `12091613` `PASS` |

## Parity differences (by design / docs, not defects)

- **P1.** Old app shows a banner "Index is ready! 2 files indexed, 1 file not indexed. The index is ready to search." (`old/j1-3.png`). The new app shows no banner on the Run tab. Completion is only the card counters `0 / 2` and the skipped `1`, and the In Progress state disappears. The wording in JOURNEYS.md step 3 already expected "Completed/Partially indexed"; it is now stated as counters in the spec.
- **P2.** Old docs say Index Name `max_length=7`. Both apps allow 32 characters (docs error, already recorded in JOURNEYS.md).
- **P3.** JOURNEYS.md warned that `index_data` is listed in `unavailable_tools` for the demo toolkits 1, 4, 5. A toolkit created over the API with `index_data` in `selected_tools` (toolkit 12) indexed fine, so the warning applies to the existing toolkits only (they are missing it in their selected tools), not to the product.

## Corrected along the way

- J1 step 2/3 expectation: "Completed / Partially indexed status" and "Index is ready" banner → In Progress state, then card counters `0 / 2` and skipped `1`. Why: the new UI has no status text or banner for a finished run.

## Test data left on https://demo.elitea.ai project 17

- Toolkit `QA5-idx-tk-12091602` (id 12) and `QA5-idx-tk-12091613`, each with index `qa5-j1-<stamp>`; buckets `qa5-idx-12091602` and `qa5-idx-12091613`. Earlier attempts also left `QA5-idx-tk-12091555` and `QA5-idx-tk-12091559` with their buckets.
- A J2 attempt (`evidence/j2.json`, run 12091603, FAIL) and its fixtures came from a spec not written in this pass; they are not judged here.

Nothing filed. Tracker for elitea-ng defects: *ask the user* (none needed for J1).

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | verify-ng · fixtures | Index fixtures had no payload in `ng-api.md`. Found by trial: `POST /artifacts/buckets/{pid} {name}`; upload `POST /artifacts/objects/{pid}/{bucket}?overwrite=true` multipart field `file`; toolkit `POST /elitea_core/tools/prompt_lib/{pid} {name,type:'artifact',settings:{bucket,embedding_model,selected_tools:[…]}}` → 201. Delete: `DELETE /elitea_core/tool/prompt_lib/{pid}/{id}`, `DELETE /artifacts/buckets/{pid}/{bucket}` → 204. | 5 calls | payload | `_shared/references/ng-api.md` | applied |
| F2 | run.sh on Windows | The summary printer crashed on `✔` under Python cp1252; the run itself and the JSON were fine. Fix: `PYTHONUTF8=1 ./run.sh N`. | 1 call, 1 wasted run | gotcha | `_shared/references/ui-gotchas.md` | applied |
| F3 | run.sh on Windows | `OUT="$PWD"` is a Git Bash style path (drive letter as a folder); the node process wrote the screenshots to a doubled `c` folder next to the drive root instead of `evidence/`. The JSON and the video are fine. Workaround: copy `jN-*.png` back from that doubled folder. Proper fix: use `pwd -W` in `run.sh` on Windows. | 4 calls | tool | `_shared/harness/run.sh` | open |
| F4 | run.sh video | `video-start` failed silently because FFmpeg was not installed (the runner discards its output), so the run had no video. Fix: `npx @playwright/cli install-browser ffmpeg`. The runner should check that the video file exists and print a warning. | 5 calls, 1 extra run with FORCE=1 | gotcha | `_shared/references/ui-gotchas.md`; `_shared/harness/run.sh` | applied (gotcha) / open (tool) |
| F5 | spec writing | The old app's wording ("Index is ready", banner) was assumed in the first spec; the new UI shows card counters (`aria-label` "reindexed / total indexed", "total skipped during indexing"). Two spec fixes before a PASS used up the retry cap, so the video re-run needed `FORCE=1`. | 2 failed runs | fact | `_shared/references/ui-gotchas.md` | applied |
| F6 | JOURNEYS.md | Header note says "J1 control: index_data in unavailable_tools for toolkits 1, 4, 5", which suggests J1 might be blocked; it isn't when `index_data` is in the toolkit's selected tools. | 0 | fact | `JOURNEYS.md` | applied |
