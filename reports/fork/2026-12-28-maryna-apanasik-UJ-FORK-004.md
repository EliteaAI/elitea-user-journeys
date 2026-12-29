# fork: UJ-FORK-004 on demo.elitea.ai (2026-12-28)

Scope: one journey, UJ-FORK-004 — fork a pipeline with a nested pipeline and agents, run it in the target, independent of the source.
Dev (https://dev.elitea.ai, QA's own project, fork target "Bugs & Features") is the source of truth; NG = https://demo.elitea.ai, the QA's private project.
QA: maryna-apanasik · Build: demo.elitea.ai as of 2026-12-28 (no version in the UI; code read at elitea-platform 948ad1b8c)

Filed: 2026-12-29: D1 [#4953](https://github.com/elitea-ng/elitea-platform/issues/4953) (open) · D2 is the symptom of [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open) (filed from UJ-FORK-001)

## Summary

- **Status:** Partial (blocked)
- **Completion:** 3 of 9 steps executed (33 %: 0 seed, 2 Fork dialog, 8 clean up) · 6 of 9 blocked (67 %: step 1 usage budget used up, step 3 no second project, steps 4–7 depend on step 3) · checks 11 of 19 passed (run `12280950`)
- **Defects found:**
  - [Major] D1: the NG Fork dialog has no "Nested entities" section; dev lists every agent and pipeline that will be copied. Step 2. Evidence: run `12280950` step 2, `evidence/UJ-FORK-004-2.png`; `ForkEntityDialog.tsx` renders only the main entity and notes. Filed as [#4953](https://github.com/elitea-ng/elitea-platform/issues/4953) (open).
  - [Minor] D2: Fork stays enabled before a project is picked (dev: disabled). Step 2. Evidence: run `12280950` step 2. Same symptom as [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (filed from UJ-FORK-001).
- **Severity scale:** Critical / Major / Minor here = High / Medium / Low in the defects table below.
- **Confidence:** Low for the journey as a whole: the fork itself, running the forked tree and the independence check (steps 3–7) never ran on NG. High for D1 and D2 alone: both are seen in the UI and confirmed by the code.
- **Reason for Partial:** not a Pass because the core of the journey (fork the tree, run it in the target, check it is independent of the source) was not shown. Not a Fail because nothing that was blocked failed: the steps stopped on the environment (one project on the account, usage budget used up), not on the product. Needed to finish: a second writable project and a budget reset, then `RUN_VARS="TARGET:'<name>'" ./run.sh UJ-FORK-004`.

## Verdict

| # | Journey | Verdict | Run | Notes |
|---|---|---|---|---|
| J4 | Fork a pipeline with nested pipelines and agents (UJ-FORK-004) | **BLOCKED** · run FAIL (steps 2: D1 + D2 reproduce; 1, 3-7 BLOCKED) | `12280950` · evidence/UJ-FORK-004-FAIL.webm | old app WORKS |

Steps (NG): 0 seed PASS · 1 source run BLOCKED (usage budget used up) · 2 Fork dialog: title and main entity PASS, nested entities section MISSING (D1), Fork not disabled (D2), project list "Select project" only · 3 fork BLOCKED (no second project) · 4-7 not run (depend on 3) · 8 clean up PASS.

## Old app (dev), observed 2026-12-28, project of the QA, target "Bugs & Features"
- Tree: main (pipeline v2) → a1 (agent v2), → p2 (pipeline v2) → a2 (agent v2). Test Pipeline reply `Ref: QA5-<run>-MAINV2`; thinking steps list a1, p2, p2 ▸ a2.
- ⋮ → Fork: "Fork parameters": PROJECT, MAIN ENTITY (Type: pipeline), NESTED ENTITIES (a1, p2, a2), Fork disabled until a project is chosen; the picker offers one project.
- "Fork Complete": FORKED: 2 Pipelines (main, p2), 2 Agents (a1, a2). Got it opens the fork in the target: version `base`, tools a1 and p2 on `base`.
- Fork run: same marker and tool calls as the source. After editing the source (marker `-EDITED`) the source prints it, the fork does not. Pipeline cards in the target show "Forked from - Original pipeline".
- Screens: round folder `old/j4-*.png` (not published). Fixtures deleted afterwards (8 entities).

## Defects

| # | Severity | Symptom | Evidence |
|---|---|---|---|
| D1 | Medium (parity) | NG Fork dialog has no "Nested entities" section; dev lists every agent and pipeline that will be copied | run 12280950 step 2; `ForkEntityDialog.tsx` renders only the main entity and notes · [#4953](https://github.com/elitea-ng/elitea-platform/issues/4953) (open) |
| D2 | Low | Fork stays enabled before a project is chosen (dev: disabled); `onConfirm` ignores the click | run 12280950 step 2 · [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open) |

## Blocked, and what is needed
- **No second project.** `GET /projects/project/default/<public>` and the Fork picker list only the QA's private project; the picker shows only "Select project". Needed: an account (or membership) with a second writable project on demo, then `RUN_VARS="TARGET:'<name>'" RUN_PID=<private> ./run.sh UJ-FORK-004`.
- **No run possible in the QA's project.** Control `ctrl-fk4-run` (run 12280942): a one-node LLM pipeline answers "The usage budget for this work is used up"; a pipeline with an agent node, and one with a nested pipeline, answer "This agent turn requires the current execution path." (not isolated: budget or product). Needed: budget reset or another project, then re-run steps 1, 6, 7.

## Not covered by this journey
Fork of an agent, of a published (Catalog) agent, of a toolkit; table view of "Forked from" and its link target; field-by-field comparison of the copy (ELITEA-5013 field list); re-fork into the same project (duplicate names); fork permission (PERM-029); credentials left behind; model fallback in the target.

## Test data left
None (sources and forks deleted over the API; first-run leftovers deleted by hand).

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | verify §0 / envcheck | The demo private project id differs from the dev one for the same account; a `round.env` copied from another round carried the dev id and the page showed it until the project was set | 3 calls | gotcha | state in `ui-gotchas.md`: read `el.project.id` from the logged-in page first | open |
| F2 | verify, blocked precondition | `blocked()` that throws crashes the whole spec, so cleanup never ran (4 fixtures leaked on run 1); a failing `expect` keeps later steps and the cleanup | 1 run + manual delete | gotcha | `_shared/harness/README.md` / `_template.js`: use a non-throwing blocked helper | open |
| F3 | verify, controls | An exhausted project budget looks like a product error; a one-node control pipeline tells budget from agent-node errors | 1 control run | gotcha | `verdict-rules.md`: add "usage budget used up" to the ENV markers | open |
| F4 | document §3 old app | `opw` has no `mouse-click`; use `mousemove` + `mousedown` + `mouseup`; the version switch asks "Leave" (unsaved changes) | 4 calls | gotcha | `old-app-exploration.md` | open |
| F5 | old API | Updating a pipeline version: GET version, edit `instructions`, drop `author/created_at/is_forked/instructions_sha256/status`, PUT works on dev (201) | 2 calls | payload | `ng-api.md` | open |
