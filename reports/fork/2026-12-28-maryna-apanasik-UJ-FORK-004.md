# fork: UJ-FORK-004 on demo.elitea.ai (2026-12-28)

Scope: one journey, UJ-FORK-004 — fork a pipeline with a nested pipeline and agents, run it in the target, independent of the source.
Dev (https://dev.elitea.ai, QA's own project, fork target "Bugs & Features") is the source of truth; NG = https://demo.elitea.ai, the QA's private project.
QA: maryna-apanasik · Build: demo.elitea.ai as of 2026-12-28 (no version in the UI; code read at elitea-platform 948ad1b8c)

Filed: D1 [#4953](https://github.com/elitea-ng/elitea-platform/issues/4953) (open) · D2 [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open) · D3 [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open). Rerun 2026-12-29 with a second writable project: source `<SOURCE_PROJECT>` (RUN_PID), target `<TARGET_PROJECT>` (picked by name in the Fork dialog).

## Summary

- **Status:** Partial
- **Completion:** 7 of 9 steps ran with checks (0, 2-6, 8; run `12292152`); step 1 and the run parts of step 7 NOT RUN (source project cannot answer); 3 known defects reproduce
- **Run history:** `12280950` (2026-12-28, BLOCKED: one project) -> `12292129`/`12292136`/`12292145` (spec fixes, not published) -> `12292152` (KNOWN, this report)
- **Defects found (all already filed, nothing new):**
  - [Major] D1 [#4953](https://github.com/elitea-ng/elitea-platform/issues/4953): the Fork dialog has no "Nested entities" section; the dev dialog lists a1, p2, a2. Step 2, still the same with a real target in the project list. Evidence: run `12292152` step 2.
  - [Minor] D2 [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950): Fork enabled and the PROJECT field blank before a project is picked (dev: disabled). Step 2.
  - [Major] D3 [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951): no "Fork Complete" (2 Pipelines, 2 Agents) and no Got it; a one-line notice "A copy was created in the chosen project." and the page stays on the source. Step 3.
- **Confidence:** High for the fork itself (copies, links, versions, stored content are read over the API and in the UI); no run comparison between source and fork was possible.
- **Reason for Partial:** the fork works and is independent (judged by stored content), but the three UI deviations from dev remain and the source run (step 1, step 7 run parts) could not be done.

## Verdict

| # | Journey | Verdict | Run | Notes |
|---|---|---|---|---|
| J4 | Fork a pipeline with nested pipelines and agents (UJ-FORK-004) | **PARTIAL** · run KNOWN (D1, D2, D3 reproduce; the rest passes) | `12292152` | old app WORKS |

Steps (NG, source `<SOURCE_PROJECT>` -> target `<TARGET_PROJECT>`):
- 0 seed PASS (4 entities, base + v2, v2 linked)
- 1 source run NOT RUN: reply "This agent turn requires the current execution path." (source project only; not isolated, not called a defect)
- 2 Fork dialog: title and main entity PASS; D2 (Fork enabled, PROJECT blank); D1 (no Nested entities); project list "Select project" + target
- 3 pick the target by name and Fork: Fork enabled after the pick PASS, success notice PASS; D3 (no Fork Complete)
- 4 PASS: main, p2, a1, a2 exist once each in the target, new ids, p2 is a pipeline, agents are not
- 5 PASS: the fork of main has exactly one version (`v2`, dev names it `base`); links point to the target copies (main -> a1, p2; p2 -> a2), each on the copy's own version; every copy stores the selected v2 content, never the base marker; the target pipelines list shows 2 "Forked from"
- 6 PASS: the fork run in the target prints `…-MAINV2`, never the base marker; "Worked for" lists the nested agent and the nested pipeline
- 7 PASS (stored content): after the source edit the source stores `…-MAINV2-EDITED` and the fork still stores `…-MAINV2`; the runs after the edit NOT RUN (source run cannot answer)
- 8 clean up PASS (8 deletes by exact run name, nothing remains in either project)

## Old app (dev), observed 2026-12-28, project of the QA, target "Bugs & Features"
- Tree: main (pipeline v2) → a1 (agent v2), → p2 (pipeline v2) → a2 (agent v2). Test Pipeline reply `Ref: `…-MAINV2`; thinking steps list a1, p2, p2 ▸ a2.
- ⋮ → Fork: "Fork parameters": PROJECT, MAIN ENTITY (Type: pipeline), NESTED ENTITIES (a1, p2, a2), Fork disabled until a project is chosen; the picker offers one project.
- "Fork Complete": FORKED: 2 Pipelines (main, p2), 2 Agents (a1, a2). Got it opens the fork in the target: version `base`, tools a1 and p2 on `base`.
- Fork run: same marker and tool calls as the source. After editing the source (marker `-EDITED`) the source prints it, the fork does not. Pipeline cards in the target show "Forked from - Original pipeline".
- Screens: round folder `old/j4-*.png` (not published). Fixtures deleted afterwards (8 entities).

## Defects

| # | Severity | Symptom | Evidence |
|---|---|---|---|
| D1 | Medium (parity) | NG Fork dialog has no "Nested entities" section; dev lists every agent and pipeline that will be copied | run 12280950 step 2; `ForkEntityDialog.tsx` renders only the main entity and notes · [#4953](https://github.com/elitea-ng/elitea-platform/issues/4953) (open) |
| D2 | Low | Fork stays enabled before a project is chosen (dev: disabled); `onConfirm` ignores the click | run 12280950 step 2 · [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open) |

## Defects

| # | Severity | Symptom | Evidence |
|---|---|---|---|
| D1 | Medium (parity) | NG Fork dialog has no "Nested entities" section; dev lists every agent and pipeline that will be copied | run 12292152 step 2 · [#4953](https://github.com/elitea-ng/elitea-platform/issues/4953) (open) |
| D2 | Low | Fork stays enabled and the PROJECT field is blank before a project is chosen (dev: disabled) | run 12292152 step 2 · [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open) |
| D3 | Medium (parity) | No "Fork Complete" view (2 Pipelines, 2 Agents) and no Got it: a one-line notice and the page stays on the source | run 12292152 step 3 · [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open) |

New defects not filed: none. Observation, not a defect: the same tree that cannot answer in the source project (step 1: "This agent turn requires the current execution path.") runs in the target project, and the one-node control in the target project earlier answered "The usage budget for this work is used up". The environment is inconsistent between the two projects; not isolated whether it is budget, model access or product, so it is not filed.

## Spec fixes made on the way (spec errors, not product)
- `openApp()` switches back to the run project, so steps 5-7 opened the source project on the fork's id: now `openAt(pid, …)` (set `el.project.id`, navigate directly).
- Tool links are read from `version_details.tools[].config.application_id` (not `settings`); the forked version is named `v2` (not `base`): the spec checks "exactly one version".
- The nested pipeline's `printer` node pauses the whole run ("How to proceed? To resume the pipeline - type anything"), so the fork never reached the main printer: the nested pipeline now ends with an `llm` node.
- NOT RUN handling for the budget / "current execution path" replies (info row, no failed check); the fork content and independence are judged over the API; cleanup by exact run name and a check that nothing remains (the spec crashed in step 5 on one attempt and left 8 entities; they were deleted by hand after verifying the run id in each name).
- "Forked from" is counted in the target pipelines list (card and table view); the "Fork Complete" check is tagged D3.

## Not run, and why
- **Source project run (step 1, step 7 run parts).** Reply "This agent turn requires the current execution path." in the source project; not isolated whether budget or product. The fork content and independence are judged over the API instead. Needed: a project where the source can answer, then re-run steps 1 and 7.
- **No target-side budget problem seen in this run:** the fork answered in the target project.

## Not covered by this journey
Fork of an agent, of a published (Catalog) agent, of a toolkit; table view of "Forked from" and its link target; field-by-field comparison of the copy (ELITEA-5013 field list); re-fork into the same project (duplicate names); fork permission (PERM-029); credentials left behind; model fallback in the target.

## Test data left

Nothing left: every test entity of this rerun (8: 4 sources in the source project, 4 forks in the target project) was deleted over the API by exact run name and a check confirmed none remain; the 8 entities of the attempt that crashed in step 5 were deleted by hand after verifying the run id in each name. The earlier non-mine fixtures in the source project were not touched.

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | verify §0 / envcheck | The demo private project id differs from the dev one for the same account; a `round.env` copied from another round carried the dev id and the page showed it until the project was set | 3 calls | gotcha | state in `ui-gotchas.md`: read `el.project.id` from the logged-in page first | open |
| F2 | verify, blocked precondition | `blocked()` that throws crashes the whole spec, so cleanup never ran (4 fixtures leaked on run 1); a failing `expect` keeps later steps and the cleanup | 1 run + manual delete | gotcha | `_shared/harness/README.md` / `_template.js`: use a non-throwing blocked helper | open |
| F3 | verify, controls | An exhausted project budget looks like a product error; a one-node control pipeline tells budget from agent-node errors | 1 control run | gotcha | `verdict-rules.md`: add "usage budget used up" to the ENV markers | open |
| F4 | document §3 old app | `opw` has no `mouse-click`; use `mousemove` + `mousedown` + `mouseup`; the version switch asks "Leave" (unsaved changes) | 4 calls | gotcha | `old-app-exploration.md` | open |
| F5 | old API | Updating a pipeline version: GET version, edit `instructions`, drop `author/created_at/is_forked/instructions_sha256/status`, PUT works on dev (201) | 2 calls | payload | `ng-api.md` | open |
| F6 | spec, second project | `openApp()` always switches back to RUN_PID; a page of the other project needs `el.project.id` set and a direct `page.goto` | 1 run | gotcha | `ui-gotchas.md` / `_helpers.js`: an `openAt(pid, route, ready)` helper in the harness | open |
| F7 | spec, pipelines | A `printer` node in a nested pipeline pauses the whole run; use an `llm` node there | 1 run | gotcha | `ng-api.md` | open |
