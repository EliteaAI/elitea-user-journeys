> Published 2026-12-28 by maryna-apanasik. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/fork/`](../../evidence/fork/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-fork`.

# fork — UJ-FORK-001 on demo.elitea.ai (2026-12-28)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai) deliver the old ELITEA fork story: copy the chosen
(non-latest) version of my own agent into a second project and keep working on it there? Journey and sources: `JOURNEYS.md`,
`FEATURE.md`, `SOURCES.md`. Fixtures were created over the API; **every verdict below was observed in the UI** and comes from a
recorded run of the journey's repro spec (video, a screenshot per step, a JSON result in `evidence/`).

QA: maryna-apanasik · started 2026-12-28 · Build: not exposed in the UI (code read at elitea-platform@948ad1b8c, main 2026-12-24)
Filed: not filed (no GitHub issues from this round)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J1 | UJ-FORK-001 Copy my agent's chosen version into a team project and keep working on it there | **BLOCKED** (steps 3-6; step 2 FAIL, D1) | Not testable on this account: demo offers it **one** project (the source), so the Fork dialog's list is empty. Same journey into the invisibly preselected source project (control) reproduces the story: one version, v2 config and notes preserved, "Forked from" in both views, rename leaves the source alone; but no "Fork Complete" / "Got it" (D2) and Fork is enabled with no project (D1) | `FAIL (BLOCKED)` · `evidence/j1-FAIL.webm`; control `KNOWN` · `evidence/ctrl-fork-same-project-KNOWN.webm` |

## Evidence per journey

**J1. Copy my agent's chosen version into a team project** — spec `specs/j1-fork-chosen-version-to-team.js`, run `12280944` → `FAIL`
(step 3 stops with `BLOCKED: …a second project the account can write to is needed`), video `evidence/j1-FAIL.webm`, result `evidence/j1.json`
- Step 0 → three versions seeded, opens on v2 (`evidence/j1-0.png`).
- Step 1 → the open version is v2, not the latest v3; the page shows `Ref: FORK-V2` (`evidence/j1-1.png`).
- Step 2 → "Fork parameters" opens; main entity name + "Type: agent"; EDITOR NOTES of v2 shown as plain text, no input holds them; the project list holds only "Select project"; **Fork is enabled** with nothing picked (D1) (`evidence/j1-2.png`, `evidence/j1-2-options.png`). Source-project exclusion is not decidable (no other project to compare).
- Step 3 → **BLOCKED**: no target in the list; the spec removes its fixture and stops (`evidence/j1-3-error.png`). Steps 4-6 not run in the journey spec.
- Control `ctrl-fork-same-project` (run `12280942`, `KNOWN`, D1 + D2 reproduced; earlier run 12280940 FAIL = spec bug: read `is_forked` from the wrong field, fixed): same steps, forking into the preselected source project.
  - Step 3: Fork works with no pick; the dialog closes with the notice "A copy was created in the chosen project." and the page stays on the source (`evidence/ctrl-fork-same-project-3.png`).
  - Step 4: the copy has exactly one version named `v2` (old app names it `base`), `Ref: FORK-V2`, welcome `FORK-WELCOME`, starter, Editor notes equal to v2's, marked forked (`evidence/ctrl-fork-same-project-4.png`).
  - Step 5: card view shows the text "Forked from" (aria "Forked from another entity. Switch to the table view to open the original."); table view shows a "Forked from" link that opens the source (`evidence/ctrl-fork-same-project-5.png`, `evidence/ctrl-ng-list-card.png`, `evidence/ctrl-ng-list-table.png`).
  - Step 6: renaming the copy leaves the source's name unchanged (`evidence/ctrl-fork-same-project-6.png`).
- Interactive control, Fork with no project picked: `POST /elitea_core/fork/prompt_lib/<source project>` is sent, `GET export_import…?fork=true&follow_version_ids=<v2>` before it (`evidence/ctrl-fork-no-project.png`).
- Attempts on the journey spec: run 1 DRIFT (`loc()` cannot see a block-scoped `L`), run 2 FAIL (fixture reuse crash, see F2), run 3 FAIL/BLOCKED (final). Retry cap reached for `j1`.

Old app (dev.elitea.ai) walked first, 2026-12-28: `old/j1-*.png`; summary in `JOURNEYS.md` §J1 "Old app — observed".

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | **Medium** | **Fork is enabled with no project picked; the dialog preselects the SOURCE project invisibly (select shows blank), so Fork copies into the source project.** Old app: nothing preselected, Fork disabled until a project is picked, the source project is not selectable. Docs (old and NG) say forking into the same project is not supported. Repro 3/3 (control clicks and the spec). Cause: `EntityLifecycleControls.tsx:256` passes `defaultProjectId={projectId}` (the source) and `ForkEntityDialog.tsx:50-53` seeds the select with it, while `useForkTargetProjects.ts` filters the source out of the options. On a single-project account the user forks into the same project without noticing. | `./run.sh 1` step 2 (check tagged D1); `evidence/j1-2.png`; `evidence/ctrl-fork-no-project.png`; old `old/j1-4.png` |
| D2 | **Medium** | **No "Fork Complete" view and no "Got it": after Fork the dialog closes with the notice "A copy was created in the chosen project." and the browser stays on the source; the user is not taken to the copy.** Old app: "Fork Complete" with the forked entity list and **Got it**, which opens the fork in the target project (TMS 0668, 1893, 0678 steps 4-5). Repro 2/2 (control runs). Cause: `EntityLifecycleControls.tsx:259-275` (`onSuccess` closes the dialog and sets a notice; no completion state). Parity manifest ACT-042 / API-002 are "todo". | `ctrl-fork-same-project` steps 3 and 4 (checks tagged D2); `evidence/ctrl-fork-same-project-3.png`, `-4.png`; old `old/j1-7.png`, `old/j1-8.png` |
| I1 | Info | The fork's single version keeps the source version's name (`v2`); the old app renames it `base`. Config is identical. | `evidence/ctrl-fork-same-project.json` (info row step 4) |
| I2 | Info | "Forked from": old app = non-clickable tooltip icon in both views (tooltip names the source); NG = text "Forked from" in card (hint to use the table), clickable link in table that opens the source. NG is closer to TMS 0670 than the old app. | `evidence/ctrl-ng-list-*.png`; `old/j1-11h.png` |
| I3 | Info | Fork list holds no project besides the source for this account on demo today (projects 18, 21, 23, 25, 35, 1 answer 403). Earlier rounds (UJ-AGENT-018) forked into other projects; access changed. | `evidence/j1-2-options.png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or a documented
rule is not enforced · Low = friction, cosmetic, recoverable · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another env:
`RUN_BASE=… RUN_PID=… RUN_SESSION=…`).

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 1 | `specs/j1-fork-chosen-version-to-team.js` | 0-7 | two writable projects (source `RUN_PID`, target = a second one); `RUN_VARS="TARGET:'<name>'"` optional | D1 (step 2) | `12280944` `FAIL` (BLOCKED at step 3) |
| ctrl | `specs/ctrl-fork-same-project.js` | 0-7 | one project | D1, D2 | `12280942` `KNOWN` |

## Parity differences (by design / docs, not defects)

- Parity manifest items API-002 forkAgent, API-104, PERM-029, ACT-042 / ACT-044 are "todo" in `parity/manifest/agents.json`; fork itself works (POST fork with the chosen version id).
- NG docs `how-tos/agents-pipelines/forking.mdx`: "takes you to it there" after Fork — the UI shows a notice instead (D2); the Editor-notes read-only display matches.
- Old docs (`asp/forking.mdx`) show nested-entity / skill cards in the dialog; NG has none (UJ-AGENT-018 recorded this).

## Corrected along the way

- Journey step 5 expectation: first drafted from TMS 0670/0678 as "click navigates to the source" in both views; the old app does not do that (disabled link), so the expectation is "an indicator is shown in card and table"; NG's clickable table link is recorded as info.

## Test data left

- None: old fixtures (agent 15 in the old source project, fork 1147 in the old target project) and every NG `qa5-fork-*` agent were deleted. No browser session left except `fk001-old`, `fk001-demo` (closed at the end).

Nothing filed. Tracker for elitea-ng defects: *ask the user*.

## Not covered by this journey (seen or known)

- Forking a pipeline or toolkit; forking a published Catalog agent; nested sub-agents / skills / toolkits in the dialog (UJ-AGENT-006/018, UJ-PIPELINE-010).
- No permission to fork (PERM-029): `forkHandler` hides Fork without `models.applications.fork.post` (`EntityLifecycleControls.tsx:314`); the old app shows Fork to everyone with the permission.
- 207 partial fork, model fallback in the target project, duplicate-name warning, credentials left blank on toolkits.
- Old app: the project switcher changes to the target after Got it; the URL has no project id (`/app/agents/all/<id>`).

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | ng-parity-round / init.sh | init.sh builds `demo-elitea/<feature>-j5/`; several journeys of one feature run in parallel need their own folder (`fork-j1/`). Passing a temp `ELITEA_ROOT` makes `sources.py` crash (needs `EliteaUI/src/routes.js` under the root) | 4 calls | tool | init.sh: optional round-dir argument; `sources.py` tolerates a missing `EliteaUI` | open |
| F2 | verify-ng-application / spec step 0 | `fixture()` returns the LIST row when the same `fresh()` name already exists in that minute (a re-run within one minute), a row without `version_details`/`versions` → spec crashed with "reading 'id'" | 3 calls, 1 retry burned | tool | `harness/lib/_helpers.js` `fixture()`: after a list hit, GET the detail; or `fresh()` with seconds | open |
| F3 | verify-ng-application / harness README | The README promises `const L = {…}` + `loc('key')`, but `L` declared inside the spec (a `try` block) is invisible to `loc()` in the wrapper: DRIFT "no element for loc('x'): not in the spec's L map" on the first run; no published spec uses it | 1 run | rule | `harness/README.md` + `_helpers.js`: declare `var L`/`globalThis.L` in the template, or make `loc` read from the spec scope | open |
| F4 | investigate / environment | The QA account on demo has exactly one project (<RUN_PID>); `GET /projects/project/default/1` returns only it, the others answer 403. Fork journeys (and any 2-project journey) cannot finish; no "second project" fixture exists | blocks J1 steps 3-6 | fact | `references/ng-api.md`: how to list projects (`/projects/project/default/1`); feature-backlog: fork needs 2 projects | open |
| F5 | document-user-journeys / old walk | Old "Forked from" is a disabled link (tooltip only) in card and table; TMS 0670 / 0678 say clickable. Old Fork Complete lands on `/app/agents/all/<id>` and the project selector switches to the target | 6 calls to find out | gotcha | `references/old-app-exploration.md` (old UI facts); TMS 0670/0678 outdated | open |
| F6 | verify-ng-application / NG payload | `POST /elitea_core/versions/prompt_lib/{pid}/{app}` ignores `notes` / `meta.notes`; a following `PUT /elitea_core/version/…/{versionId}` with `notes` and `meta.notes` sets them (Editor notes of a version) | 4 calls | payload | `references/ng-api.md` | open |
| F7 | verify-ng-application / login | A new session name needs its own login; the persistent profile of an older session (`ud-pj19-chrome`) copied to `ud-<new session>-chrome` before `open --persistent` came up already signed in (SSO) | 3 calls | gotcha | `references/ui-gotchas.md` (confirm with the user whether this is acceptable) | open |
| F8 | verify-ng-application / controls | A control run for "no second project" is cheap: let the spec's step 3 click Fork without choosing (NG preselects the source project). Found only because the hidden preselect exists | 2 calls | fact | `references/verdict-rules.md` §control | open |
