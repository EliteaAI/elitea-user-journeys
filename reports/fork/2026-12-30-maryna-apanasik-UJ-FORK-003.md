> Published 2026-12-30 by maryna-apanasik. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/fork/`](../../evidence/fork/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-fork`.

# fork — UJ-FORK-003 on demo.elitea.ai (2026-12-30)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai) keep the old ELITEA rule that only a user who can edit a project may fork an agent or pipeline INTO it: a Viewer is refused with "Access denied" and nothing is created there, the Fork dialog never offers the source project, and an Editor or Admin forks with no error? Journey and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`. Fixtures were created over the API; **every verdict below was observed in the UI** (the permission checks, direct-create probe and "nothing created" counts are API reads, stated as such) and comes from a recorded run of the journey's repro spec (video, a screenshot per step, a JSON result in `evidence/`).

QA: maryna-apanasik · started 2026-12-30 · Build: not exposed in the UI (code read at the local elitea-platform checkout, 2026-12-30)
Filed: D4 [#4975](https://github.com/elitea-ng/elitea-platform/issues/4975) (open, P1). Known and already filed from UJ-FORK-001: D1 [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open), D2 [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open)

## Summary

- **Status:** Fail
- **Completion:** 10 of 10 steps executed (100 %) · 0 of 10 blocked (0 %) · 4 of 10 steps passed with no defect (40 %: 0, 5, 8, 9), steps 1, 2, 3, 4, 6, 7 hit defects (D1, D4, D2) · checks 17 of 26 passed (run `12301429`)
- **Defects found:**
  - [Critical] D4 [#4975](https://github.com/elitea-ng/elitea-platform/issues/4975): **a Viewer can fork an agent and a pipeline into the project.** The Viewer project is offered and selectable in the Fork dialog, Fork succeeds with "A copy was created in the chosen project.", and the copy exists there, while a direct create in the same project answers 403 and the Viewer cannot delete the copy. TMS ELITEA-3733 / 3734 / 4234 expect a refusal ("Access denied", 403) and nothing created. Steps 2, 3, 4. Evidence: [`evidence/j3-2-rejected.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-2-rejected.png), [`evidence/j3-3-rejected.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-3-rejected.png), [`evidence/j3-4.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-4.png), `evidence/j3-KNOWN.webm`; draft `bugs/BUG-J3-1-viewer-can-fork.md`.
  - [Major] D1 (known, [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950)): Fork is enabled with no project picked; the dialog preselects the source project invisibly. Step 1. Evidence: [`evidence/j3-1.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-1.png), `evidence/j3-1-options.png`.
  - [Major] D2 (known, [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951)): after a permitted fork there is no "Fork Complete" and no Got it, only the notice "A copy was created in the chosen project." Steps 6, 7. Evidence: [`evidence/j3-6-forked.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-6-forked.png), `evidence/j3-7-forked.png`, old `old/j3-4-after.png`, [`old/j3-5-landed.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j3-5-landed.png).
  - Dropped: the earlier candidate D3 (wording "insufficient permissions" vs "Access denied") cannot be shown with a real refusal while D4 reproduces; recorded in `bugs/user-call.md` #2 to recheck after D4 is fixed.
  - Info (no defect): I1 the dev Fork list does not offer its read-only project, and its fork route answers 403 `access_denied` (needs `models.applications.fork.post`); I2 the Catalog fork on NG has no project picker (Hire / Fork copies into the current project; Hire is disabled in the Viewer project).
- **Severity scale:** Critical / Major / Minor here = High / Medium / Low in the defects table below.
- **Confidence:** High. D4 reproduced in 2 of 2 runs, for an agent and a pipeline each time, in the real Viewer project; the controls agree (the account lacks `applications.create` there, a direct create answers 403, the Editor/Admin fork works, Hire is disabled in the Viewer project); the cause is in the code (`router.go:6205` gate by `fork.post` only, create gated by `applications.create` at `router.go:5144`, `Handler.Fork` checks nothing else). One caveat: the role is judged from the permission set (78 permissions, no create), not from a role name, and I could not ask a second account to look at the project.
- **Reason for Partial:** not applicable (status is Fail, not Partial). It is a Fail because the journey's core rule, a Viewer cannot fork into the project and nothing is created, does not hold. The Editor/Admin fork, the dialog and the source exclusion work.

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J3 | UJ-FORK-003 Fork and the Viewer role | **FAIL** (D4; D1, D2 known) | No for the rule: a Viewer forks an agent and a pipeline into the project and the copy is created. Yes for the permitted path: Editor/Admin forks work with no error (D1, D2 aside) | `KNOWN` · `evidence/j3-KNOWN.webm` |

Source = the account's private project (`RUN_PID`), Editor/Admin target = a second team project (`RUN_VARS="TARGET:'<name>'"`), Viewer project given by `VIEWER` and `VIEWER_PID`. Session `fj3-demo`.

## Evidence per journey

**J3. Fork and the Viewer role** - spec `specs/j3-fork-viewer-role.js`, run `12301429` -> `KNOWN` (known D1, D2 and D4 reproduced), video `evidence/j3-KNOWN.webm`, result `evidence/j3.json`
- Step 0 -> agent and pipeline seeded; the agent opens (`evidence/j3-0.png`).
- Step 1 -> "Fork parameters", main entity + "Type: agent"; the list holds `Select project`, the Viewer project and one team project, so **the source project is excluded** (PASS) and **the Viewer project is offered**; **Fork is enabled with nothing picked** (D1) ([`evidence/j3-1.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-1.png), `evidence/j3-1-options.png`).
- Step 2 -> agent: the Viewer project is selected, Fork pressed: the notice "A copy was created in the chosen project." appears, no error, no "Access denied" (D4) ([`evidence/j3-2-rejected.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-2-rejected.png)). Step 3 -> the same for the pipeline ([`evidence/j3-3-rejected.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-3-rejected.png)).
- Step 4 -> role check: 78 permissions in the Viewer project, **no `models.applications.applications.create`**, but `models.applications.fork.post` is held; a direct create there answers 403 `{"error":"insufficient permissions"}` (control: creating is refused); the agent and pipeline copies exist in the Viewer project (D4) ([`evidence/j3-4.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-4.png)).
- Step 5 -> SIMULATED 403: the dialog shows the plain text "insufficient permissions" and no success notice. This only shows how the dialog words a refusal; no real refusal exists on NG ([`evidence/j3-5-simulated-403.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-5-simulated-403.png)).
- Steps 6, 7 -> the agent and the pipeline are forked into the team project: no error, notice "A copy was created in the chosen project.", the copy exists under the same name; no Fork Complete / Got it (D2) ([`evidence/j3-6-forked.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-6-forked.png), `evidence/j3-7-forked.png`).
- Step 8 -> Marketplace listing: Hire is enabled and its menu offers Fork in the team project; **in the Viewer project Hire is disabled** (`evidence/j3-8-hire-menu.png`, [`evidence/j3-8-viewer-hire.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-8-viewer-hire.png)); the Hire / Fork wizard was not walked to the end.
- Step 9 -> copies and sources deleted over the API where allowed (HTTP 204); the copies in the Viewer project answer 403 to DELETE and are left (see Test data left).
- Old app (dev.elitea.ai) walked first, 2026-12-30: `old/j3-*.png`; summary in `JOURNEYS.md` section J3. The Editor path works end to end (agent, pipeline, Catalog agent): "Fork Complete" + Got it. The read-only project is not in the Fork list; the fork route answers **403 `access_denied`**, `required: models.applications.fork.post`, and the project's agent count stays 23. Control: the same route with an empty body into the team project answers 400, so 403 = the permission.
- Attempts: run 1 (Viewer project given for the first time) FAIL, as designed: the spec expected a refusal; it also contained a probe that could not decide (a `{}` body answers 400 on NG because the Viewer holds `fork.post`) and a step 5 probe on the Viewer project itself (answers 200). Spec repaired: step 4 now checks the role (no create permission), a direct create (403) and the copies; step 5 probes a project of another team; D3 became an info row; the refusal checks are tagged D4. Run 2 (12301429, tagged) `KNOWN`. An earlier run on the same spec without a Viewer project (12301339) `KNOWN` with the Viewer steps blocked; superseded.

**Viewer precondition, how another QA reproduces it.** Ask a project admin to add your account to a team project with the Viewer role (the spec never changes memberships). Check it: `GET /auth/permissions/prompt_lib/<id>` must not contain `models.applications.applications.create`. Then: `RUN_PID=<own project> RUN_VARS="TARGET:'<editable project>',VIEWER:'<viewer project name>',VIEWER_PID:'<id>'" ./run.sh UJ-FORK-003`. Note: while D4 reproduces, each run leaves two copies in the Viewer project that the Viewer cannot delete.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D4 | **High** | **A Viewer can fork an agent and a pipeline into the project ([#4975](https://github.com/elitea-ng/elitea-platform/issues/4975), P1).** Repro 2/2 runs, agent and pipeline each time, real Viewer project (78 permissions, no `applications.create`, holds `fork.post`). The project is offered and selectable, Fork succeeds, the copy exists; a direct create answers 403; the Viewer cannot delete the copy (403). Old app: its Viewer-shaped project lacks `fork.post` and the fork route answers 403 `access_denied`. Cause: the route is gated by `projectPermission("models.applications.fork.post")` only (`router.go:6205`), create by `models.applications.applications.create` (`router.go:5144`), `Handler.Fork` (`handler.go:4362`) checks no create permission. Business impact: a read-only member can write entities into the project and cannot remove them. | `./run.sh 3` steps 2, 3, 4 (checks tagged D4); [`evidence/j3-2-rejected.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-2-rejected.png), [`evidence/j3-3-rejected.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-3-rejected.png), [`evidence/j3-4.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-4.png), `evidence/j3-KNOWN.webm`; `bugs/BUG-J3-1-viewer-can-fork.md` |
| D1 | **Medium** | **Fork is enabled with no project picked (known, [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950), open).** Reproduced again (2/2). | `./run.sh 3` step 1 (check tagged D1); [`evidence/j3-1.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-1.png) |
| D2 | **Medium** | **No Fork Complete / Got it after a permitted fork (known, [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951), open).** Reproduced for an agent and a pipeline (2 runs). TMS 4236 step 3 expects Got it to open the copy. | `./run.sh 3` steps 6, 7 (checks tagged D2); [`evidence/j3-6-forked.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-6-forked.png), `evidence/j3-7-forked.png`; old [`old/j3-5-landed.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j3-5-landed.png) |
| I1 | Info | The dev Fork list does not offer the read-only project, so the TMS option "not listed" applies on dev; NG lists the Viewer project (D4). | [`old/j3-2-options.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j3-2-options.png), `old/j3-13-catalog-fork-options.png`, [`evidence/j3-2-options.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-2-options.png) |
| I2 | Info | NG Catalog: Hire / Fork has no target picker; the copy lands in the CURRENT project and Hire is disabled without `applications.create` (`HireButton.tsx`), also in the Viewer project. | `evidence/j3-8-hire-menu.png`, [`evidence/j3-8-viewer-hire.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-8-viewer-hire.png); `bugs/user-call.md` #1 |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or a documented rule is not enforced · Low = friction, cosmetic, recoverable · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`).

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 3 | `specs/j3-fork-viewer-role.js` | 0-9 | a source project (`RUN_PID`) and a second project with edit rights (`TARGET`); for steps 2-4 and 8 a Viewer project (`VIEWER`, `VIEWER_PID`) | D1 (step 1), D4 (steps 2, 3, 4), D2 (steps 6, 7) | `12301429` `KNOWN` |

## Parity differences (by design / docs, not defects)

- Parity manifest `PERM-029` (fork permission) is "todo"; the route is gated by `fork.post` only (`router.go:6205`), which is the cause of D4.
- NG Catalog = Marketplace Hire (Install / Fork) into the current project; old Catalog = Fork dialog with a project list.

## Corrected along the way

- Plan: the TMS cases 4234, 4236 and 4237 each exist twice (a fork case and a skill-run case with the same id); the fork cases under `export-import` are used.
- First report (before the Viewer project existed) said Partial with the Viewer steps blocked and a D3 wording candidate; the real run replaced it: status Fail with D4, D3 dropped.
- The first idea "reach the Access denied toast on dev" was dropped: the read-only project is not in the dev Fork list; the refusal was checked over the API instead.

## Test data left

- **Left on demo in the Viewer project (cannot be deleted by the Viewer, DELETE 403): 4 entities, `qa5-fk3-agent-12301421`, `qa5-fk3-pipe-12301421`, `qa5-fk3-agent-12301429`, `qa5-fk3-pipe-12301429`.** Someone with edit rights in that project should delete them. Everything else is deleted: demo fixtures and copies in the private and team projects, dev fixtures and copies. `fj3-old` / `fj3-demo` browser sessions are mine.

Filed in elitea-ng/elitea-platform: D4 [#4975](https://github.com/elitea-ng/elitea-platform/issues/4975) (P1). D1 #4950 and D2 #4951 were filed in the UJ-FORK-001 round.

## Not covered by this journey (seen or known)

- Skill and master-agent rows of ELITEA-4234 / 4236, the import combinations of 4236, and a second account checking the Viewer project (UJ-FORK-006, UJ-FORK-004 and the import journeys cover parts).
- Telling Editor from Admin: the account's role name is not shown anywhere; the permission set is identical in both of its editable projects.
- The wording of a real refusal on NG (none occurs while D4 reproduces).

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | ng-parity-round / init.sh | Several journeys of one feature in parallel still need a hand-built round folder (`fork-j3/`); `init.sh` builds `<feature>-j5/` only (same as UJ-FORK-001 F1) | 4 calls | tool | init.sh: optional round-dir argument | open (recurring) |
| F2 | verify-ng-application / spec | A step that only records a BLOCKED info row is printed with ✔ and counted as passed (`s.ok` = all checks ok). The run verdict stays KNOWN, so a reader sees 3 blocked steps as green | 2 calls to write the workaround (`blockedSteps` list in the last step) | tool | `harness/lib/_helpers.js`: `blocked(step, why)` that sets `steps[].blocked` and a `BLOCKED` mark in run.sh output and verdict.py | open |
| F3 | investigate / environment | No way to know the account's role in a project: `GET /auth/permissions/prompt_lib/<id>` returns the permission set (158 in each demo project; 384 / 153 on dev) and is the only reliable Viewer test; `/projects/project/default/1` lists member projects | 6 calls | fact | `references/ng-api.md`: role check = compare the set for `models.applications.fork.post` and `applications.create` | open |
| F4 | document-user-journeys / old walk | Old app: opening `/app/<pid>/agents/all/<id>` directly says "Page not found"; the route needs the version id and `?viewMode=owner&name=<name>` (take it from the list link) | 4 calls | gotcha | `references/old-app-exploration.md` | open |
| F5 | document-user-journeys / old fixtures | Old `POST /elitea_core/applications/prompt_lib/<pid>` needs `versions[].llm_settings` (else 400 "Field required"), and a pipeline needs `type:'pipeline'`; building the JSON with python avoids shell escaping of the YAML | 3 calls | payload | `references/ng-api.md` (old payload) | open |
| F6 | document-user-journeys / TMS | The ids ELITEA-4234, 4236 and 4237 each exist in two folders (fork case and skill-run case); `journey_table.py plan` picked the right one only because `export-import` sorts first | 3 calls | tool | `journey_table.py`: warn when an id has two files (recurring, 151 ids) | open (recurring) |
| F7 | verify-ng-application / login | A new session name needs a login again; copying the closed `fk001-demo` browser profile to `ud-fj3-demo-chrome` before the first open worked (as in UJ-FORK-001 F7) | 3 calls | gotcha | `references/ui-gotchas.md` | open (recurring) |
| F8 | verify-ng-application / old session | Navigating the old app away from an open editor raises a "beforeunload" dialog that blocks `opw eval` ("run dialog-accept first") | 2 calls | gotcha | `references/ui-gotchas.md`: `./opw dialog-accept` | open |
| F9 | ng-parity-round / parallel rounds | Parallel journey agents share `OLD_PID` (one dev project); fixture prefixes (`qa5-fk3-`) keep them apart, but the old Agents list shows all of them | none | fact | `references/old-app-exploration.md` | open |
| F10 | verify-ng-application / cleanup | A fixture forked into a Viewer project cannot be deleted by the Viewer (DELETE 403), so the spec's cleanup leaves 4 copies there; a spec that may create entities in a project the account cannot edit must say so and list them for the project's owner | 2 runs, 4 leftovers | gotcha | `references/verdict-rules.md` §fixtures: "a defect run can leave data you cannot delete: name it in the report" | open |
| F11 | verify-ng-application / run.sh | `./run.sh 3 > file &` inside a background shell is killed with the shell, but the browser run continues and keeps the session lock: the next `./run.sh` says BUSY and a result appears minutes later with no output file; run it as the background command itself | 3 calls | gotcha | `harness/README.md` | open |
