# UJ-FORK-007 — Fork safeguards: cross-project rerun 2026-12-29 (maryna-apanasik)

Journey: [UJ-FORK-007](../../journeys/fork/UJ-FORK-007-fork-safeguards.md) · env: demo.elitea.ai, the QA's source project forking into a second project the same account can write to (fork target picked by NAME in the Fork dialog) · earlier same-project round: [2026-12-28 report](2026-12-28-maryna-apanasik-UJ-FORK-007.md) (the old-app walk and TMS table are there; unchanged) · build: not exposed in the UI.

## Verdict

| # | Journey | Verdict | Run | Notes |
|---|---|---|---|---|
| J7 | Fork safeguards (UJ-FORK-007) | **PARTIAL** · run KNOWN (D1, D2, D3 reproduce; every other check passes) | `12292053` (cross-project) | step 6 NOT RUN (needs an admin to lower the skill limit) |

Steps (NG, source project to a second project): 0 seed PASS · 1 Cancel PASS (nothing in the target, checked by API), D1 blank PROJECT field · 2 X PASS (nothing in the target) · 3 Fork PASS: the copy lands in the target, the source still has one agent, the copy shows "Forked from"; D2 no Fork Complete dialog · 4 second fork PASS: the target holds two different copies, no refusal · 5 fork at the 50-skill limit PASS (the copy in the target shows 50/50), D3 no Skills section · 6 NOT RUN · 7 cleanup PASS (nothing of the run left in either project).

## What this run settled
- The cross-project case that the 2026-12-28 report listed as unproven now runs: with a real target in the list the PROJECT select still shows blank until a project is picked, and the source project is not offered (D1 stands, options: "Select project" and the target).
- Cancel and X leave nothing in the target project (API listing of the target, not only the source).
- Fork into another project: the copy is in the target, the source list is unchanged, the second fork gives a second independent copy with a different id and the instructions marker.
- The 50-skill fork: the copy shows `50/50 skills added.`.

## Observation (not a defect)
Forking an agent creates NEW skill records for the copy in the target project: after the cross-project fork there were 50 skill records with the fixture names in the source project and 50 more in the target (in the same-project run of 2026-12-28 the source project held 100). Deleting the forked agent does not delete those records: the spec's cleanup removes them by exact run name.

## Defects (filed)

| # | Severity | Issue | Reproduced here |
|---|---|---|---|
| D1 | Low | [#4950](https://github.com/EliteaAI/elitea_issues/issues/4950): the PROJECT field of the Fork dialog is blank, Fork is enabled | step 1 |
| D2 | Low | [#4951](https://github.com/EliteaAI/elitea_issues/issues/4951): no "Fork Complete" dialog, no jump to the copy | step 3 |
| D3 | Medium | [#4954](https://github.com/EliteaAI/elitea_issues/issues/4954): no Skills section ("n of 50 skills selected") in the dialog | step 5 |

## Spec changes in this rerun (the earlier haiku verdict run 12292033 failed on spec errors, not product)
- The target is now read from `RUN_VARS="TARGET:'<project name>'"` and picked by name in the Fork dialog (no id in the spec; without TARGET the old same-project behaviour is kept).
- Counts and "Forked from" are view-agnostic: card view (`entity-card-name`, `entity-card-forked-from`) and table view (`entity-list-row`, `entity-row-forked-from`).
- Cancel and X also check the target project through the API.
- Cleanup removes the copies and the forked skill records in the target as well as the sources (exact run names; the skills list pages by 20 and reports `total`, so counts use `total`).

## Not covered / not run
- Over-limit message (#7233), rapid parallel forks, Viewer permission, toolkits and pipelines (UJ-FORK-004), fork of a published listing.

## Test data
Source and target projects: 5 `qa5-fk007-*` agents and 100 skill records of this run deleted by id after printing their names; earlier failed attempts' fixtures were deleted the same way. Nothing left.

## Skill feedback

| Phase / step | Friction | Change → file | Status |
|---|---|---|---|
| verify | A fork spec that never reads the target (RUN_VARS) silently becomes a same-project run; the template should read `ENV.VARS.TARGET` and pick it in the dialog | `harness/templates/spec.js` | open |
| verify | The skills list ignores `limit` above 20 and `offset`/`page`; use `total` for counts and delete-then-relist | `ng-api.md` | open |
| verify | Lists can be in table view (`?view=table`): count by both `entity-card-*` and `entity-list-row` | `ui-gotchas.md` | open |
