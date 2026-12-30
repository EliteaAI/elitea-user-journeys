> Published 2026-12-30 by maryna-apanasik. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/fork/`](../../evidence/fork/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-fork`.

# fork — UJ-FORK-003 on demo.elitea.ai (2026-12-30)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai) keep the old ELITEA rule that only a user who can edit a project may fork an agent or pipeline INTO it: a Viewer is refused with "Access denied" and nothing is created there, the Fork dialog never offers the source project, and an Editor or Admin forks with no error? Journey and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`. Fixtures were created over the API; **every verdict below was observed in the UI** (the 403 probes and the "nothing created" counts are API reads, stated as such) and comes from a recorded run of the journey's repro spec (video, a screenshot per step, a JSON result in `evidence/`).

QA: maryna-apanasik · started 2026-12-30 · Build: not exposed in the UI (code read at the local elitea-platform checkout, 2026-12-30)
Filed: not filed (no GitHub issues from this round). Known and already filed from UJ-FORK-001: D1 [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open), D2 [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open)

## Summary

- **Status:** Partial
- **Completion:** 7 of 10 steps executed (70 %) · 3 of 10 steps blocked (30 %: steps 2, 3, 4; the Viewer half of step 8 is blocked too) · 3 of 10 steps passed with no defect (30 %: 0, 8, 9), steps 1, 5, 6, 7 hit known or candidate defects · checks 14 of 18 passed (run `12301339`)
- **Defects found:**
  - [Major] D1 (known, [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950)): Fork is enabled with no project picked; the dialog preselects the source project invisibly. Step 1. Evidence: `evidence/j3-1.png`, `evidence/j3-1-options.png`.
  - [Major] D2 (known, [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951)): after a permitted fork there is no "Fork Complete" and no Got it, only the notice "A copy was created in the chosen project." Steps 6 and 7. Evidence: `evidence/j3-6-forked.png`, `evidence/j3-7-forked.png`, old `old/j3-4-after.png`, `old/j3-5-landed.png`.
  - [Minor] D3 (candidate, not filed): a refused fork shows the server sentence "insufficient permissions", not the old "Access denied: you don't have permission to fork into the <project> project"; seen with a SIMULATED 403 (no Viewer project on demo), so it needs a confirmation with a real Viewer account. Step 5. Evidence: `evidence/j3-5-simulated-403.png`, old toast text in `IWModalForkButton.jsx:290`.
  - Info (no defect): I1 the dev Fork list does not offer the read-only project at all, so on dev the refusal can only be reached over the API (403 `access_denied`); I2 the Catalog fork on NG has no project picker (Hire / Fork copies into the current project, Hire is disabled without the create permission).
- **Severity scale:** Critical / Major / Minor here = High / Medium / Low in the defects table below.
- **Confidence:** Medium. The Editor path (agent and pipeline), the dialog and the source-exclusion were observed in the UI on both apps, and D1/D2 reproduced again. The core claim of the journey, a Viewer is refused and nothing is created, was NOT observed on demo (no Viewer project for this account), and on dev only as an API answer (403 `access_denied`, requires `models.applications.fork.post`, nothing created).
- **Reason for Partial:** the Viewer steps (2, 3, 4) are BLOCKED on demo: the precondition "a project where the account has only the Viewer role" does not exist for this account (two projects, both with the full permission set of 158). Everything that could run did: the dialog, the source exclusion, the simulated refusal, the Editor/Admin fork of an agent and of a pipeline, the Catalog (Marketplace) Hire / Fork entry. It is not a Fail: nothing contradicts the rule, and the server route is gated by `models.applications.fork.post` (code).

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J3 | UJ-FORK-003 Fork and the Viewer role | **PARTIAL** (D1, D2, D3 candidate; Viewer steps BLOCKED) | Editor/Admin forks of an agent and a pipeline work with no error and the dialog hides the source project. The refusal for a Viewer could not be seen on demo (precondition missing); a simulated 403 shows only "insufficient permissions" (D3) | `KNOWN` · `evidence/j3-KNOWN.webm` |

Source = the account's private project (`RUN_PID`), target with edit rights = a second team project (`RUN_VARS="TARGET:'<name>'"`), no Viewer project. Session `fj3-demo`.

## Evidence per journey

**J3. Fork and the Viewer role** - spec `specs/j3-fork-viewer-role.js`, run `12301339` -> `KNOWN` (known D1, D2 and candidate D3 reproduced), video `evidence/j3-KNOWN.webm`, result `evidence/j3.json`
- Step 0 -> agent and pipeline seeded; the agent opens (`evidence/j3-0.png`).
- Step 1 -> "Fork parameters", main entity + "Type: agent"; the list holds `Select project` and one team project, so **the source project is excluded** (PASS); **Fork is enabled with nothing picked** (D1) (`evidence/j3-1.png`, `evidence/j3-1-options.png`).
- Steps 2, 3 -> **BLOCKED**: no Viewer project (`VIEWER`, `VIEWER_PID` not given). The spec records the exact precondition in the result.
- Step 4 -> **BLOCKED** (needs `VIEWER_PID`).
- Step 5 -> SIMULATED 403 (the fork request is answered by a stub with the body shape read from a real 403): the dialog shows the error "insufficient permissions" next to the form and the same text in the page header, no success notice; the real body of a foreign project is `{"error":"insufficient permissions"}` (`evidence/j3-5-simulated-403.png`). The wording lacks "Access denied" and the project name (D3).
- Step 6, 7 -> the agent and the pipeline are forked into the team project: no error, notice "A copy was created in the chosen project.", the copy exists under the same name; no Fork Complete / Got it (D2) (`evidence/j3-6-forked.png`, `evidence/j3-7-forked.png`).
- Step 8 -> Marketplace listing: Hire is enabled and its menu offers Fork (`evidence/j3-8-hire-menu.png`); the Viewer half (Hire disabled) is BLOCKED; the Hire / Fork wizard was not walked to the end.
- Step 9 -> copies and sources deleted over the API (HTTP 204 x4).
- Old app (dev.elitea.ai) walked first, 2026-12-30: `old/j3-*.png`; summary in `JOURNEYS.md` section J3. The Editor path works end to end (agent, pipeline, Catalog agent): "Fork Complete" + Got it. The read-only project is not in the Fork list (so the toast cannot be reached); the fork route answers **403 `access_denied`**, `required: models.applications.fork.post`, and the project's agent count stays 23. Control: the same route with an empty body into the team project answers 400, so 403 = the permission.
- Attempts: run 1 `KNOWN` (no spec repair was needed).

**Viewer precondition, how another QA reproduces it.** Ask a project admin to add your account to a team project with the Viewer role (the spec never changes memberships). Check it: `GET /auth/permissions/prompt_lib/<id>` must not contain `models.applications.fork.post` / `models.applications.applications.create`. Then: `RUN_PID=<own project> RUN_VARS="TARGET:'<editable project>',VIEWER:'<viewer project name>',VIEWER_PID:'<id>'" ./run.sh UJ-FORK-003`.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | **Medium** | **Fork is enabled with no project picked (known, [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950), open).** Reproduced again in this journey (1/1): the dialog preselects the source project invisibly. | `./run.sh 3` step 1 (check tagged D1); `evidence/j3-1.png` |
| D2 | **Medium** | **No Fork Complete / Got it after a permitted fork (known, [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951), open).** Reproduced for an agent and a pipeline (2/2). TMS 4236 step 3 expects Got it to open the copy. | `./run.sh 3` steps 6, 7 (checks tagged D2); `evidence/j3-6-forked.png`, `evidence/j3-7-forked.png`; old `old/j3-5-landed.png` |
| D3 | **Low** | **A refused fork reads "insufficient permissions" instead of "Access denied" with the project name (candidate, SIMULATED 403, not filed).** Old app: toast "Access denied: you don't have permission to fork into the "<project>" project". NG shows the server sentence (`serverErrorSentence`, `useEntityLifecycle.ts:99-104`); when the body has none the fallback reads "Publishing is not permitted for you on this deployment." (a publish sentence on a fork). TMS 4234 / 4237 expect "Access denied". Needs one run with a real Viewer account before filing. | `./run.sh 3` step 5 (check tagged D3); `evidence/j3-5-simulated-403.png`; `bugs/user-call.md` #1 |
| I1 | Info | The dev Fork list does not offer the read-only project, so the TMS option "not listed" applies; the 403 is only reachable over the API. | `old/j3-2-options.png`, `old/j3-13-catalog-fork-options.png` |
| I2 | Info | NG Catalog: Hire / Fork has no target picker; the copy lands in the CURRENT project and Hire is disabled without `applications.create` (`HireButton.tsx`). NG hides the Fork menu item in the SOURCE project without `fork.post`; the target's permission is only checked by the server. | `evidence/j3-8-hire-menu.png`; `bugs/user-call.md` #2 |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or a documented rule is not enforced · Low = friction, cosmetic, recoverable · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`).

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 3 | `specs/j3-fork-viewer-role.js` | 0-9 | a source project (`RUN_PID`) and a second project with edit rights (`TARGET`); for steps 2-4 and 8 a Viewer project (`VIEWER`, `VIEWER_PID`) | D1 (step 1), D3 (step 5), D2 (steps 6, 7) | `12301339` `KNOWN` |

## Parity differences (by design / docs, not defects)

- Parity manifest `PERM-029` (fork permission) is "todo"; the route itself is gated (`router.go:6205`).
- NG Catalog = Marketplace Hire (Install / Fork) into the current project; old Catalog = Fork dialog with a project list.

## Corrected along the way

- Plan: the TMS cases 4234, 4236 and 4237 each exist twice (a fork case and a skill-run case with the same id); the fork cases under `export-import` are used.
- The first idea "reach the Access denied toast on dev" was dropped: the read-only project is not in the dev Fork list; the refusal was checked over the API instead.

## Test data left

- None: dev fixtures (`qa5-fk3-*` in the private project, their forks and the forked Catalog agent in the team project) and the demo fixtures were deleted. `fj3-old` / `fj3-demo` browser sessions are mine.

Nothing filed. Tracker for elitea-ng defects: *ask the user*.

## Not covered by this journey (seen or known)

- Skill and master-agent rows of ELITEA-4234 / 4236, the import combinations of 4236, and a second account checking the Viewer project (UJ-FORK-006, UJ-FORK-004 and the import journeys cover parts).
- Telling Editor from Admin: the account's role name is not shown anywhere; the permission set is identical in both of its projects.
- A real Viewer fork on NG (blocked).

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
