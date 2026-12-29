> Published 2026-12-28 by maryna-apanasik. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/fork/`](../../evidence/fork/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-fork`.

# fork — UJ-FORK-001 on demo.elitea.ai (2026-12-28)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai) deliver the old ELITEA fork story: copy the chosen
(non-latest) version of my own agent into a second project and keep working on it there? Journey and sources: `JOURNEYS.md`,
`FEATURE.md`, `SOURCES.md`. Fixtures were created over the API; **every verdict below was observed in the UI** and comes from a
recorded run of the journey's repro spec (video, a screenshot per step, a JSON result in `evidence/`).

QA: maryna-apanasik · started 2026-12-28 · Build: not exposed in the UI (code read at elitea-platform@948ad1b8c, main 2026-12-24)
Filed: 2026-12-29: D1 [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open) · D2 [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open)

## Summary

- **Status:** Partial
- **Completion:** 8 of 8 steps executed (100 %) · 0 of 8 blocked or not run (0 %) · 5 of 8 steps passed with no defect (63 %), steps 2, 3, 4 hit known defects · checks 28 of 31 passed (run `12281705`)
- **Defects found:**
  - [Major] D1: Fork is enabled with no project picked. The dialog preselects the source project but the select looks blank, so Fork copies into the source project. Step 2. Evidence: `evidence/j1-2.png`, `evidence/ctrl-fork-no-project.png`, old `old/j1-4.png`. Filed as [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950).
  - [Major] D2: there is no "Fork Complete" view and no Got it. The browser stays on the source and the user is not taken to the copy. Steps 3–4. Evidence: `evidence/j1-3.png`, `evidence/ctrl-fork-same-project-3.png`, `-4.png`, old `old/j1-7.png`, `old/j1-8.png`. Filed as [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951).
  - Info (no defect): I1 the forked version keeps its name `v2` (old app: `base`); I2 "Forked from" is a clickable link in the table view.
- **Severity scale:** Critical / Major / Minor here = High / Medium / Low in the defects table below.
- **Confidence:** High. Both defects reproduced in 5 of 5 runs (the two-project run and the controls), the causes were found in the code (`EntityLifecycleControls.tsx`, `ForkEntityDialog.tsx`), and every other check passed in a real second project.
- **Reason for Partial:** the main value works: the v2 copy lands in the other project with one version, its config and Editor notes, "Forked from" is shown, and renaming the copy leaves the source alone. So this is not a Fail. It is not a Pass because two documented safeguards are missing: Fork without a picked project (D1) and the Fork Complete / Got it step (D2).

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J1 | UJ-FORK-001 Copy my agent's chosen version into a team project and keep working on it there | **PARTIAL** (D1, D2) | Yes, with two deviations: the v2 copy lands in the other project with exactly one version, config and Editor notes preserved, "Forked from" in card and table, rename leaves the source alone. But Fork is enabled with no project picked (D1) and there is no "Fork Complete" / "Got it", so the user is not taken to the copy (D2) | `KNOWN` · `evidence/j1-KNOWN.webm` |

Source = project <RUN_PID> "QA TEAM" (`RUN_PID`), target = project <RUN_PID> "project_user_65" (`RUN_VARS="TARGET:'project_user_65'"`), session `fk009-demo`. The earlier BLOCKED result (account with one project) is superseded by this run.

## Evidence per journey

**J1. Copy my agent's chosen version into a team project** - spec `specs/j1-fork-chosen-version-to-team.js`, run `12281705` -> `KNOWN` (known D1, D2 reproduced), video `evidence/j1-KNOWN.webm`, result `evidence/j1.json`
- Step 0 -> three versions seeded; opens on v2 (`evidence/j1-0.png`). Step 1 -> open version is v2, not the latest v3; `Ref: FORK-V2` shown (`evidence/j1-1.png`).
- Step 2 -> "Fork parameters"; main entity + "Type: agent"; Editor notes of v2 shown as plain text (no input holds them); the project list holds `Select project` and `project_user_65` only, so **the source project is excluded** (PASS); **Fork is enabled with nothing picked** (D1) (`evidence/j1-2.png`, `evidence/j1-2-options.png`).
- Step 3 -> project picked, Fork: the dialog closes with the notice "A copy was created in the chosen project."; no "Fork Complete" view, no Got it (D2) (`evidence/j1-3.png`).
- Step 4 -> the browser stays on the source (D2). The copy in the target project (opened by id): one version named `v2` (old app: `base`), `Ref: FORK-V2`, welcome `FORK-WELCOME`, Editor notes equal to v2's, marked forked (`evidence/j1-4.png`).
- Step 5 -> card view shows the text "Forked from"; table view shows a "Forked from" link that opens the source (old app: non-clickable tooltip icon) (`evidence/j1-5.png`, `evidence/ctrl-ng-list-card.png`, `evidence/ctrl-ng-list-table.png`).
- Step 6 -> the copy renamed to `...-renamed`; the source keeps its name (`evidence/j1-6.png`). Step 7 -> both fixtures deleted (API).
- Controls: `ctrl-fork-same-project` (earlier, single-project account) forked into the invisibly preselected source project and reproduced D1 + D2 (`evidence/ctrl-fork-same-project-KNOWN.webm`); interactive Fork with nothing picked sent `POST /fork/...` into the source project (`evidence/ctrl-fork-no-project.png`).
- Attempts: run 1 DRIFT (`loc()` cannot see a block-scoped `L`); run 2 FAIL (fixture reuse crash, F2); run 3 FAIL/BLOCKED (one project); run 4 (FORCE=1, user's call) FAIL, spec error: `openApp()` always switched back to `RUN_PID`, so the copy was opened in the wrong project and step 6 timed out (F9, fixed with `openAt()`); run 5 (FORCE=1) `KNOWN`.

Old app (dev.elitea.ai) walked first, 2026-12-28: `old/j1-*.png`; summary in `JOURNEYS.md` section J1 "Old app - observed".

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | **Medium** | **Fork is enabled with no project picked; the dialog preselects the SOURCE project invisibly (select shows blank), so Fork copies into the source project.** Old app: nothing preselected, Fork disabled until a project is picked, the source project is not selectable. Docs (old and NG) say forking into the same project is not supported. Repro 5/5 (single-project controls and the two-project run 12281705, where the list holds only the target and Fork is still enabled). Cause: `EntityLifecycleControls.tsx:256` passes `defaultProjectId={projectId}` (the source) and `ForkEntityDialog.tsx:50-53` seeds the select with it, while `useForkTargetProjects.ts` filters the source out of the options. On a single-project account the user forks into the same project without noticing. | `./run.sh 1` step 2 (check tagged D1); `evidence/j1-2.png`; `evidence/ctrl-fork-no-project.png`; old `old/j1-4.png` · [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open) |
| D2 | **Medium** | **No "Fork Complete" view and no "Got it": after Fork the dialog closes with the notice "A copy was created in the chosen project." and the browser stays on the source; the user is not taken to the copy.** Old app: "Fork Complete" with the forked entity list and **Got it**, which opens the fork in the target project (TMS 0668, 1893, 0678 steps 4-5). Repro 2/2 (control runs). Cause: `EntityLifecycleControls.tsx:259-275` (`onSuccess` closes the dialog and sets a notice; no completion state). Parity manifest ACT-042 / API-002 are "todo". | `ctrl-fork-same-project` steps 3 and 4 (checks tagged D2); `evidence/ctrl-fork-same-project-3.png`, `-4.png`; old `old/j1-7.png`, `old/j1-8.png` · [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open) |
| I1 | Info | The fork's single version keeps the source version's name (`v2`); the old app renames it `base`. Config is identical. | `evidence/ctrl-fork-same-project.json` (info row step 4) |
| I2 | Info | "Forked from": old app = non-clickable tooltip icon in both views (tooltip names the source); NG = text "Forked from" in card (hint to use the table), clickable link in table that opens the source. NG is closer to TMS 0670 than the old app. | `evidence/ctrl-ng-list-*.png`; `old/j1-11h.png` |
| I3 | Info | Source exclusion works: with two projects the list holds only the other project (`evidence/j1-2-options.png`). |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or a documented
rule is not enforced · Low = friction, cosmetic, recoverable · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another env:
`RUN_BASE=… RUN_PID=… RUN_SESSION=…`).

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 1 | `specs/j1-fork-chosen-version-to-team.js` | 0-7 | two writable projects (source `RUN_PID`, target = a second one); `RUN_VARS="TARGET:'<name>'"` optional | D1 (step 2), D2 (steps 3, 4) | `12281705` `KNOWN` |
| ctrl | `specs/ctrl-fork-same-project.js` | 0-7 | one project | D1, D2 | `12281707` `KNOWN` (project <RUN_PID>) |

## Parity differences (by design / docs, not defects)

- Parity manifest items API-002 forkAgent, API-104, PERM-029, ACT-042 / ACT-044 are "todo" in `parity/manifest/agents.json`; fork itself works (POST fork with the chosen version id).
- NG docs `how-tos/agents-pipelines/forking.mdx`: "takes you to it there" after Fork — the UI shows a notice instead (D2); the Editor-notes read-only display matches.
- Old docs (`asp/forking.mdx`) show nested-entity / skill cards in the dialog; NG has none (UJ-AGENT-018 recorded this).

## Corrected along the way

- Journey step 5 expectation: first drafted from TMS 0670/0678 as "click navigates to the source" in both views; the old app does not do that (disabled link), so the expectation is "an indicator is shown in card and table"; NG's clickable table link is recorded as info.

## Test data left

- None: old fixtures and every NG `qa5-fork-*` agent of this round were deleted (spec step 7 and by hand). `fk001-old` closed; `fk009-demo` (not mine) left open.

Filed 2026-12-29: D1 [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open), D2 [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open).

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
| F9 | verify-ng-application / harness | `openApp()` always switches the project back to `RUN_PID` (`ensureProject`), so a spec that must open a page in ANOTHER project (a fork target) lands in the wrong project: marker checks fail and the next `openApp` times out. Spec-side fix: `setProject(pid)` + `page.goto` (`openAt`) | 1 FORCE run | tool | `harness/lib/_helpers.js`: `openApp(route, ready, { pid })` | open |
| F8 | verify-ng-application / controls | A control run for "no second project" is cheap: let the spec's step 3 click Fork without choosing (NG preselects the source project). Found only because the hidden preselect exists | 2 calls | fact | `references/verdict-rules.md` §control | open |
