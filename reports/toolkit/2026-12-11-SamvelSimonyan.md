> Published 2026-12-11 by SamvelSimonyan. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/toolkit/`](../../evidence/toolkit/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-toolkit`.

# toolkits — top-10 user journeys on demo.elitea.ai (2026-12-11 → )

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project 16, model: the project default) deliver the business value of the
old ELITEA toolkits feature (dev.elitea.ai)? Plan: `JOURNEYS-PLAN-TOP10.md` (approved 2026-12-14). Journeys and sources: `JOURNEYS.md`, `SOURCES.md`. Journeys are tested one per session; this report fills in as they finish.
Fixtures were created over the API; **every verdict below was observed in the UI** and comes from a recorded run of the
journey's repro spec (`specs/jN-*.js`: video, a screenshot per step and a JSON result in `evidence/`).
Fixtures carry a unique marker line (`Ref: …`) so the UI reply proves which text the product applied.

QA: SamvelSimonyan · started 2026-12-11 · Build: …
Filed: not yet

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J1 | UJ-TOOLKIT-001 Connect a system once | **PASS** | yes: a GitHub toolkit with a credential created from inside the form (token from a project secret), 2 tools, saved, reopened unchanged, Raw JSON agrees, Cancel reverts, and the Test pane reads the repo marker | `PASS` · `evidence/j1-PASS.webm` |
| J2 | | | |
| J3 | | | |
| J4 | | | |
| J5 | | | |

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

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | **High** | **Bold one-line symptom.** Repro count (n/m, on k fixtures), control result, root cause in code (`path:line`), what the docs promise, business impact. | `./run.sh 1` (step k, check tagged D1); `evidence/j1-k.png`, `evidence/j1-KNOWN.webm`; control `evidence/ctrl-…png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another
env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). How to re-run and read the result: `specs/README.md`. Verdicts: PASS ·
KNOWN (only defect-tagged checks failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 1 | `specs/j1-<slug>.js` | 0–k | chat model | D1 (step k) | `<RUN>` `<VERDICT>` |

## Parity differences (by design / docs, not defects)

- J1 · **docs drift**: old docs (`menus/toolkits.mdx`) say the toolbar has **+ Add**; the new UI shows **+ New toolkit** (`evidence/j1-1.png`).
- J1 · label: the old **Discard** is **Cancel** in the new app; same behaviour (reverts unsaved edits, no dialog).
- J1 · the old app keeps an unsaved toolkit edit across a reload as a local draft (`old/j1-5-dirty.png`); not checked in the new app (not part of the journey).
- J1 · the new create form has no **Pgvector Configuration** field (the old one has it, `old/j1-1-form.png`). It matters for indexing, J7/J8.

## Corrected along the way

- Expectations changed mid-round (old value → new value, why).

## Test data left on https://demo.elitea.ai project 16

- Project secret `qa5_tk_github_token` (GitHub token from the QA's `.env`; the precondition for J1 and the later journeys).
- GitHub `SPEC_VARS.REPO` (private), file `qa5-tk/marker.md` on `main` (`Marker: QA5-TK-4101`).
- J1 runs delete their own toolkit and credential; checked after the PASS run: no `qa5-tk-cred-*` or `qa5-tk-j1-*` left in project 16.

Nothing filed. Tracker for elitea-ng defects: *ask the user*.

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
| F1 | | | | | | |

- **Write a row for:** a step that cost ≥3 extra calls, a retry, a wrong expectation, a missing source or tool, a payload
  found by trial, a UI trap, or a rule that was unclear, wrong or ignored. No friction at all → one row
  `| F1 | — | none | | | | applied |`.
- **Cost:** extra calls / minutes / what it put at risk (e.g. "6 calls", "J4 not observed", "false FAIL avoided by the control").
- **Type:** `fact`, `gotcha`, `payload`, `mapping` (a `sources.py` keyword), `rule`, `budget`, `tool`.
- **Status:**
  - `applied`: already added during this round. Only `fact`/`gotcha`/`payload`/`mapping` get applied directly, as a line
    in the named reference file stamped `(✔ <date> SamvelSimonyan)`.
  - `open`: a proposal. `rule`/`budget`/`tool` changes are not edited into SKILL.md during a round.
