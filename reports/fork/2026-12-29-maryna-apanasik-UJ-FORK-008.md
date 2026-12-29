# UJ-FORK-008 — What travels with a fork: round report 2026-12-29 (maryna-apanasik)

Journey: [UJ-FORK-008](../../journeys/fork/UJ-FORK-008-fork-keeps-settings.md) · env: demo.elitea.ai, cross-project: source `<SOURCE_PROJECT>` (`<RUN_PID>`), fork target `<TARGET_PROJECT>` (both writable) · old app: see the [2026-12-28 report](2026-12-28-maryna-apanasik-UJ-FORK-008.md) · build: not exposed in the UI.

## Verdict

**NG run: KNOWN** (run `12292118`, run approved by the QA after the retry cap; two earlier runs of the day were spent fixing the spec, see Skill feedback). Journey verdict **PARTIAL (D0, D1, D2, D3, D5)**: everything the fork should carry arrives, five defects reproduce.

| Step | NG (run 12292118, source -> `<TARGET_PROJECT>`) | Product / spec |
|---|---|---|
| 0 seed | source with 8 starters, notes, welcome, a missing model; target resolved by name | pass |
| 1 source editor | 8 starters in order, notes, avatar Still "Own file" saved; no Auto-discovery switch | D1 ([#4955](https://github.com/EliteaAI/elitea_issues/issues/4955)), product |
| 2 Fork dialog | name, type, editor notes; PROJECT field blank before choosing, options "Select project" + the target, the source project is not offered | D0 ([#4950](https://github.com/EliteaAI/elitea_issues/issues/4950)), product; with a real target in the list the blank preselection still shows |
| 3 Fork | notice "A copy was created in the chosen project."; exactly one copy in the target, none in the source; the app stays on the source | D2 ([#4951](https://github.com/EliteaAI/elitea_issues/issues/4951)), product |
| 4 starters, welcome, notes | all 8 starters in order, notes equal; no wrong "Forked from" banner | pass |
| 5 model | editor shows the project default; API: the stored model name is still the missing one | info (kept as observation) |
| 6 Auto-discovery | no switch on the fork | D1 |
| 7 avatar | Still travelled ("Own file") | pass |
| 8 fork answers | reply is `MODEL_REQUEST_REJECTED` ("The model service rejected this request"), not the source's marker | D5, product (new, not filed); the budget message of earlier days did not appear |
| 9 notes A -> B -> C | dialog right after Save shows A's notes; after a reload B's; C (fork of B back into the source project) carries B's notes, A unchanged | D3 ([#4956](https://github.com/EliteaAI/elitea_issues/issues/4956)), product |
| 10 cleanup | source, fork B (target) and fork C (source project) deleted by id after a name check; none left | pass |

## Defects

| ID | Severity | What | Status |
|---|---|---|---|
| D0 | Low | Fork dialog PROJECT field blank before a project is chosen (see #4950); re-checked with a real second project | [#4950](https://github.com/EliteaAI/elitea_issues/issues/4950) |
| D1 | Medium | No Auto-discovery switch on the agent editor (source or fork); old app keeps it OFF under General (TMS 5721) | [#4955](https://github.com/EliteaAI/elitea_issues/issues/4955) |
| D2 | Low | No "Fork Complete" and no jump to the copy | [#4951](https://github.com/EliteaAI/elitea_issues/issues/4951) |
| D3 | Low | Fork dialog shows the Editor notes as loaded, not as just saved, until reload (TMS 3767 step 21) | [#4956](https://github.com/EliteaAI/elitea_issues/issues/4956) |
| D5 | Medium (to confirm) | A fork of an agent whose model is missing keeps the stored missing model name (editor shows the project default) and chat then ends in `MODEL_REQUEST_REJECTED`; the old app falls back to the first model of the target's list and answers. Not confirmed with a control fork on a listed model in the same project, so the cause could also be the target project's model setup | new, not filed |

## Not covered / not run

- Starters above the limit: NG keeps all 8; the old limit (4) cannot be exceeded without an admin. Save As Version, Public fork, restore of the limit: not run.
- Skills in the fork dialog: no Skills section ([#4954](https://github.com/EliteaAI/elitea_issues/issues/4954)), not this journey's subject.
- Control for D5 (a fork of an agent on a model the project lists answers with the marker): not run, one verdict run only.

## Test data

Per run: one source agent in `<RUN_PID>`, fork B in `<TARGET_PROJECT>`, fork C in `<RUN_PID>`; the spec's cleanup step deletes them by id after matching the run name. The first (crashed) run left a source and a fork that were deleted by id after the same name check. Nothing is left in either project.

## Skill feedback

| Phase / step | Friction | Change -> file | Status |
|---|---|---|---|
| verify | `page.getByText(/auto-discovery/i)` matched the run's own step banner (it contains the step title), so an absence check passed by mistake; exclude the banner (`hasNotText` on the journey id) or avoid control names in step titles | `ui-gotchas.md` | open |
| verify | The browser's stored project name goes stale after the harness switches the project id in storage; read project names by id from `/projects/project/default/1` instead | `ng-api.md` | open |
| verify | A forked agent lives in the target project and the Fork dialog does not offer its own project: a chain A -> B -> C must fork C back into the source project | `ng-api.md` | open |
| verify | `openApp()` always returns to `RUN_PID`: pages of the target project need an `openAt(pid, ...)` helper (as in UJ-FORK-007) | `harness/lib` | open |
