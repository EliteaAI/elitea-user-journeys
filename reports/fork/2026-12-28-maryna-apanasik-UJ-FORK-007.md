# UJ-FORK-007 — Fork safeguards: round report 2026-12-28 (maryna-apanasik)

Journey: [UJ-FORK-007](../../journeys/fork/UJ-FORK-007-fork-safeguards.md) · env: demo.elitea.ai (project `<RUN_PID>`, the QA's private project; the account has no second project) · old app: dev.elitea.ai 2.0.8 (private project, fork target "Bugs & Features") · build: not exposed in the UI · code read at elitea-platform main 948ad1b8c.

Filed: 2026-12-29: D3 [#4954](https://github.com/elitea-ng/elitea-platform/issues/4954) (open) · D1 is [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open) · D2 is [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open) (both filed from UJ-FORK-001)

## Summary

- **Status:** Partial (this same-project run; the cross-project rerun is summarised in the [2026-12-29 report](2026-12-29-maryna-apanasik-UJ-FORK-007.md))
- **Completion:** 6 of 7 steps executed (86 %) · 1 of 7 not run (14 %: step 6, over-limit fork, needs an admin to lower the skill limit) · 3 of 7 steps passed with no defect (43 %), steps 1, 3, 5 hit defects · checks 24 of 27 passed (run `12281049`, `FORCE=1` after three spec-side failures)
- **Defects found:**
  - [Major] D3: the Fork dialog has no Skills section: no count, no limit line, no per-skill choice (dev: `50 of 50 skills selected …` with ticks). The copy keeps all 50 skills, so no data is lost. Step 5. Evidence: run `12281049` step 5; `ForkEntityDialog.tsx`. Filed as [#4954](https://github.com/elitea-ng/elitea-platform/issues/4954) (open).
  - [Minor] D1: the PROJECT field is blank, Fork is enabled, and the fork goes into the source project. Step 1. Evidence: run `12281049` step 1. Same cause as [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950).
  - [Minor] D2: after Fork there is no "Fork Complete" dialog and no jump to the copy, only a one-line notice. Step 3. Evidence: run `12281049` step 3. Same as [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951).
- **Severity scale:** Critical / Major / Minor here = High / Medium / Low in the defects table below.
- **Confidence:** Medium. All three defects are seen in the UI and confirmed by the code, and Cancel, X and the second fork pass. But the account had one project, so every fork went into the source project. Cancel or fork into another project, and the over-limit message (step 6), were not shown.
- **Reason for Partial:** the safeguards that were checked work: Cancel and X create nothing, a second fork makes an independent copy, and the 50-skill copy keeps all skills. So it is not a Fail. It is not a Pass because the dialog misses the Skills section (D3), the project prompt (D1) and the completion step (D2), and step 6 was not run.

## Verdict

| # | Journey | Verdict | Run | Notes |
|---|---|---|---|---|
| J7 | Fork safeguards (UJ-FORK-007) | **PARTIAL** · run KNOWN (D1, D2, D3 reproduce; every other check passes) | `12281049` · evidence/UJ-FORK-007-KNOWN.webm | old app WORKS. Minor deviations from TMS; step 6 NOT RUN |

Steps (NG): 0 seed PASS · 1 Cancel PASS, blank PROJECT field D1 · 2 X PASS · 3 Fork PASS, no Fork Complete dialog D2 · 4 second fork PASS · 5 fork at the 50-skill limit PASS (copy keeps 50/50), no Skills section D3 · 6 NOT RUN (needs an admin to lower the skill limit, as on dev).
The first three spec runs failed on spec problems (see Skill feedback); the fourth ran with the user's `FORCE=1`.

## Old app (dev), observed 2026-12-28
- Cancel and X leave nothing in the target; the user stays on the agent.
- A second fork of the same own agent into the same target is accepted: a second copy, same name, new id, no "already existed" message. "Re-forking" in the old docs is right; "Some items have already existed" did not appear.
- The source project is not offered as a target ("forking to the same project is not supported" is right).
- Dialog for a 50-skill agent: `50 of 50 skills selected (the target project allows at most 50 per agent)`, one tick per skill; Fork Complete lists the agent and 50 skills; the copy keeps all of them. The env limit is 50 per agent (TMS 4141 assumes 10, EliteaSkills 5).
- Not run: the over-limit message ([#7233](https://github.com/EliteaAI/elitea_issues/issues/7233) (closed)) needs an admin to lower `max_skills_per_agent`; rapid parallel forks (ELITEA-4315).

## Defects (cross-project rerun: [2026-12-29 report](2026-12-29-maryna-apanasik-UJ-FORK-007.md))

| # | Severity | Symptom | Root cause / evidence |
|---|---|---|---|
| D1 | Low | The Fork dialog's PROJECT field is blank and offers no project when the account has one project; Fork is enabled and forks into the source project. Dev shows "Select project" and excludes the source | `ForkEntityDialog.tsx` seeds the select with `defaultProjectId` (the source project) which `useForkTargetProjects.ts` removes from the options ([#954](https://github.com/elitea-ng/elitea-platform/issues/954) (closed)); run 12281049 step 1 · [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open) |
| D2 | Low | After Fork there is no "Fork Complete" dialog and no jump to the copy, only a one-line notice; the user stays on the source. NG docs say the user is taken to the copy | `EntityLifecycleControls.tsx` onFork success branch; run step 3 · [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open) |
| D3 | Medium | The dialog has no Skills section: no count, no limit line, no per-skill choice (dev: `50 of 50 skills selected …`, ticks). The copy keeps all 50 skills, so no data is lost | `ForkEntityDialog.tsx` renders the main entity and editor notes only; run step 5 · [#4954](https://github.com/elitea-ng/elitea-platform/issues/4954) (open) |

Parity manifest items API-002 forkAgent, PERM-029, ACT-042, ACT-044 are still `todo`; this journey exercises the first and the last by UI.

## Not covered / not run
- A fork target other than the source project: the QA account sees no second project on demo, so the cross-project cancel and fork are unproven.
- Over-limit message ([#7233](https://github.com/EliteaAI/elitea_issues/issues/7233) (closed)), rapid parallel forks, Viewer permission, toolkits and pipelines (see UJ-FORK-004), fork of a published listing.
- Video frames of the dialog also show the sidebar and user name: redact (`redact_frames.py`) before the Release upload; none are in this PR.

## Test data
Demo project `<RUN_PID>`: 5 `qa5-fk007-*` agents and 100 `qa5-fk007-full-*` skills of this run (and of the earlier failed runs) deleted by id. Dev: one agent in the private project and, in "Bugs & Features", 3 forks and 50 forked skills, deleted by id. Nothing left.

## Skill feedback

| Phase / step | Friction | Change → file | Status |
|---|---|---|---|
| verify | `const L = {…}` in a spec is invisible to `loc()` (the spec is wrapped in `try{}`): run 1 died with "no element for loc". The template should say `var L` | `harness/templates/spec.js` | open |
| verify | `resetUi()` presses Escape: after a dialog is open it closes the dialog (run 2). Say so in the helper comment | `harness/lib/_helpers.js`, `ui-gotchas.md` | open |
| verify | The Agents list search is the button "Search and filter", which opens a side-panel textbox "Search agents"; the panel state persists across loads. `agent-summary-search` is the button | `ui-gotchas.md` | open |
| verify | A PROJECT combobox's text is a zero-width space; `.trim()` keeps it, so a "not blank" check passed falsely: strip `\u200b` | `ui-gotchas.md` | open |
| verify | Three spec-bug FAILs used the whole retry cap before any product step ran; a `./run.sh diag` of each new locator before run 1 would have saved them | `verify-ng-application/SKILL.md` | open |
| verify | Forking an agent in the same project also copies its skills (50 new skills with the same names); cleanup by prefix + run id, and print the list before deleting (auto mode refuses a delete list built at run time) | `ng-api.md`, `round-files.md` | open |
| old walk | Old fork dialog: source project not offered, Fork Complete modal, per-skill ticks with "n of 50 skills selected"; delete = `/elitea_core/application/prompt_lib/{pid}/{id}`, skill `/elitea_core/skill/...` | `old-app-exploration.md` | open |
| verify | `shot(name, dialogLocator)` of a modal captures the whole page (sidebar, user name): not safe for the public repo without redaction | `ui-gotchas.md` | open |
