---
id: "UJ-FORK-003"
title: "Fork and the Viewer role"
priority: "1"
area: "fork"
feature: "fork"
round_journey: "J3"
spec: "specs/fork/journeys/UJ-FORK-003-fork-viewer-role.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-3733, ELITEA-3734, ELITEA-4234, ELITEA-4237, ELITEA-4236, ELITEA-0676"
written: "2026-12-30 maryna-apanasik"
report: "reports/fork/2026-12-30-maryna-apanasik-UJ-FORK-003.md"
---

# UJ-FORK-003 — Fork and the Viewer role

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Fork and the Viewer role — I fork an agent and a pipeline into a project where I am only a Viewer and am refused with "Access denied" and nothing is created there; the Fork dialog's target list never offers the source project; the same fork into a project where I am Editor or Admin works with no error |
| Old app path | agent / pipeline → ⋮ → **Fork** → "Fork parameters" → PROJECT list → **Fork** → "Fork Complete" → **Got it**; a refused fork: toast "Access denied: you don't have permission to fork into the \"<project>\" project" (HTTP 403 `access_denied`) |
| Old TMS / auto cases | ELITEA-3733, ELITEA-3734, ELITEA-4234, ELITEA-4237, ELITEA-4236, ELITEA-0676 |
| NG app equivalent | agent / pipeline editor → ⋮ → `fork-entity-dialog` (`fork-target-project`, `fork-error`, `lifecycle-notice`); Catalog = Marketplace listing → **Hire** split button (`marketplace-hire`, `marketplace-hire-fork`) |
| Spec | [`UJ-FORK-003-fork-viewer-role.js`](../../specs/fork/journeys/UJ-FORK-003-fork-viewer-role.js) · `./run.sh UJ-FORK-003` from `specs/fork/` |
| Evidence (latest run) | [UJ-FORK-003 evidence](../../evidence/fork/UJ-FORK-003.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/fork.md) |

Goal: *"I may put a copy of an agent or pipeline only into a project I can edit; a project where I am a Viewer refuses it and stays unchanged."*

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): agent `qa5-fk3-agent-<run>` (`Ref: FK3-AGENT`) and pipeline `qa5-fk3-pipe-<run>` (one printer node) in the source project | agent and pipeline in the private project, opened by `/app/<pid>/agents/all/<id>/<versionId>?viewMode=owner&name=<name>` (a bare `/agents/all/<id>` answers "Page not found") (`j3-b.png`) | both exist; the agent opens | `j3-0.png` |
| 1 | Agent → ⋮ → **Fork** | "Fork parameters": PROJECT select shows "Select project", MAIN ENTITY = name + "Type: agent", **Fork** disabled; the list holds only the team project with edit rights — the source project is not in it, and the read-only project is not in it either (`j3-1-dialog.png`, [`j3-2-options.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j3-2-options.png)) | same title and entity; Fork disabled until a project is picked; source project not in the list | [`j3-1.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-1.png), `j3-1-options.png` |
| 2 | Viewer: fork the agent into the Viewer project | the Viewer project is **not selectable** (not in the list, as ELITEA-3733 step 4 allows); the UI toast text exists in the code (`buildAccessDeniedMessage`: "Access denied: you don't have permission to fork into the "<project>" project") but cannot be reached with this account; API `POST /elitea_core/fork/prompt_lib/<viewer>` → **403** `{"error":"access_denied","required":["models.applications.fork.post"]}` | if the project is offered and picked, Fork is rejected in the dialog with "Access denied", no "A copy was created", no Got it | `j3-2.png`, [`j3-2-rejected.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-2-rejected.png) |
| 3 | Viewer: the same for the pipeline | same route and same answer for a pipeline (the fork route is one for agents and pipelines) | same as step 2 for the pipeline | `j3-3.png` |
| 4 | Nothing created in the Viewer project; the account has no create permission there | the project's agent count is unchanged (23 before and after) after the 403; the control request with an empty body into the team project answers 400 (not 403), so the 403 is the permission and not the body | no copy of either entity in the Viewer project; a direct create there answers 403 | [`j3-4.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-4.png) |
| 5 | SIMULATED refusal: the dialog words a refused fork (stub returns the real 403 body shape; a real refusal does not happen on NG, see D4) | not applicable (toast, see step 2) | the dialog shows the refusal as an error, no success notice | `j3-5.png`, [`j3-5-simulated-403.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-5-simulated-403.png) |
| 6 | Editor/Admin: fork the agent into a project with edit rights | pick the team project → **Fork** → "Fork Complete: 1 Agents: <name>" → **Got it** opens the copy in the team project (`/app/agents/all/<copy>`), no error ([`j3-3-picked.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j3-3-picked.png), `j3-4-after.png`, [`j3-5-landed.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/old-j3-5-landed.png)) | fork works with no error ("Access denied" never appears); a "Fork Complete" with Got it; the copy exists in the target | `j3-6.png`, [`j3-6-forked.png`](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-6-forked.png) |
| 7 | Editor/Admin: the same for the pipeline | "Fork Complete: 1 Pipelines: <name>" → Got it (`j3-8-pipe-options.png`, `j3-9-pipe-complete.png`) | same as step 6 for the pipeline | `j3-7.png`, `j3-7-forked.png` |
| 8 | Catalog: fork a published agent | Agents → **Discover** → card → preview → ⋮ (Export / Fork / Share) → "Fork parameters" whose list holds **Private** and the team project (no read-only project) → "Fork Complete" (`j3-11-discover.png`, `j3-13-catalog-fork-options.png`, `j3-14-catalog-fork-complete.png`) | Marketplace listing → **Hire** split button enabled where the account can create agents, menu offers **Fork**; in a Viewer project Hire is disabled | `j3-8.png`, `j3-8-hire-menu.png` |
| 9 | Clean up (API) | copies and sources deleted | fixtures deleted | `j3-9.png` |

Step numbers are stable: the spec's `step(n, …)` blocks use the same numbers and titles. A step changes in both places at once.

Docs vs observed:
- TMS 3733 / 3734 / 4234 / 4237 allow two outcomes: the Viewer project is not selectable, or it is rejected with "Access denied". Dev shows the first (the list holds only projects where the account may create); the second is only reachable when the project is offered.
- TMS 4234 expects HTTP 403 with body `access_denied`: dev answers exactly that (with the required permission `models.applications.fork.post` named). NG answers 403 `{"error":"insufficient permissions"}` for a project of another team and for a direct create in the Viewer project; its fork route answers success for the Viewer (D4).
- TMS 4236 expects "Got it" to open the copy; NG has no Got it (UJ-FORK-001, D2).
- The ids ELITEA-4234, 4236 and 4237 each name two case files in the TMS (the fork case and an unrelated skill-run case, duplicates by id): the fork cases in `export-import` are the ones used here.

Check that the 403 is the permission: the same fork with an empty body into the team project answers 400 on dev (permitted, nothing to copy), the Viewer project answers 403: the refusal comes from the permission, not from the request.

#### TMS cases checked (dev = source of truth; NG run 12301429)
Cases in plan: 6 · Run: 26 · Same: 11 · Differs: 12 · Blocked: 0 · Not run: 3

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-0676 | Fork wizard in fork mode: steps 1-2 open Fork, check title | Wizard opens; title "Fork parameters" | WORKS | SAME | none (spec step 1, [j3-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-1.png)) | none |
| ELITEA-0676 | Fork wizard in fork mode: steps 3-4 project list, source excluded | List filled; source project not in it | WORKS | SAME | Source project is not offered (spec step 1, j3-1-options.png) | none |
| ELITEA-0676 | Fork wizard in fork mode: step 5 pick a target, Fork becomes active | Fork button becomes active after the pick | WORKS | DIFFERS | Fork is enabled before any project is picked (spec step 1, check tagged D1); known from UJ-FORK-001 | [#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open) |
| ELITEA-0676 | Fork wizard in fork mode: step 6 button label | Button reads "Fork" | WORKS | SAME | none | none |
| ELITEA-3733 | Fork agent as Viewer: steps 1-3 log in, open the agent, ⋮ → Fork | Fork wizard opens | WORKS | SAME | none (spec steps 0-1) | none |
| ELITEA-3733 | Fork agent as Viewer: step 4 destination list | Viewer project not listed, or listed and not selectable | WORKS | DIFFERS | The Viewer project is offered AND selectable in the Fork list (spec step 1, [j3-2-options.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-2-options.png)); dev does not offer its Viewer-shaped project | [draft](bugs/BUG-J3-1-viewer-can-fork.md) |
| ELITEA-3733 | Fork agent as Viewer: step 5 select the Viewer project and Fork | Rejected with a permission-denied message; no success state, no Got it | PARTLY RUN: the project is not selectable on dev, so the toast was not reached; the fork route answers 403 access_denied for it | DIFFERS | The fork is NOT refused: the dialog closes with "A copy was created in the chosen project." and the copy exists (spec step 2, [j3-2-rejected.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-2-rejected.png)) | [draft](bugs/BUG-J3-1-viewer-can-fork.md) |
| ELITEA-3733 | Fork agent as Viewer: step 6 direct API request for the Viewer project | API returns 403, no entity created | WORKS | DIFFERS | The route is gated by fork.post, which the Viewer holds; a direct create answers 403 {"error":"insufficient permissions"} (spec step 4) but the fork creates the copy | [draft](bugs/BUG-J3-1-viewer-can-fork.md) |
| ELITEA-3733 | Fork agent as Viewer: step 7 Viewer project has no copy | No agent named like the source in the Viewer project | WORKS | DIFFERS | A copy of the agent exists in the Viewer project and the Viewer cannot delete it (DELETE 403) (spec step 4) | [draft](bugs/BUG-J3-1-viewer-can-fork.md) |
| ELITEA-3733 | Fork agent as Viewer: step 8 Editor project fork works | Fork succeeds, confirms only the Viewer project is blocked | WORKS | DIFFERS | Works, but no "Fork Complete" and no Got it, only the notice "A copy was created in the chosen project." (spec step 6, [j3-6-forked.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-6-forked.png)) | [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open) |
| ELITEA-3734 | Fork pipeline as Viewer: steps 1-3 open the pipeline, ⋮ → Fork | Fork wizard opens | WORKS | SAME | none (spec steps 0 and 3) | none |
| ELITEA-3734 | Fork pipeline as Viewer: steps 4-5 destination list, select the Viewer project, Fork | Not listed, or rejected with a permission error; no Got it | PARTLY RUN: the project is not selectable on dev; the pipeline fork has the same route as the agent fork | DIFFERS | Viewer project offered and selectable; the pipeline fork is not refused (spec step 3, [j3-3-rejected.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-3-rejected.png)) | [draft](bugs/BUG-J3-1-viewer-can-fork.md) |
| ELITEA-3734 | Fork pipeline as Viewer: steps 6-7 API 403 and no pipeline or dependency created | 403; nothing created, no nested entity | PARTLY RUN: the 403 was seen with an empty body, not with a pipeline body; the count of entities in the Viewer project did not change | DIFFERS | The pipeline copy is created in the Viewer project (spec step 4) | [draft](bugs/BUG-J3-1-viewer-can-fork.md) |
| ELITEA-3734 | Fork pipeline as Viewer: step 8 Editor project fork works | Fork succeeds | WORKS | DIFFERS | Works, but no Fork Complete / Got it (spec step 7, j3-7-forked.png) | [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open) |
| ELITEA-4234 | Fork into a Viewer project: steps 1-2 open the project, start Fork for an entity | Fork dialog opens with a target selector | WORKS | SAME | Agent and pipeline rows run; skill and master-agent rows not run (see below) | none |
| ELITEA-4234 | Fork into a Viewer project: steps 3-4 try to select the Viewer project, Fork, "Access denied" in the message | Not selectable, or rejected with an error containing "Access denied" | PARTLY RUN: not selectable on dev, so no message was shown | DIFFERS | Selectable and not rejected: no "Access denied" at all (spec steps 2, 3) | [draft](bugs/BUG-J3-1-viewer-can-fork.md) |
| ELITEA-4234 | Fork into a Viewer project: steps 5-6 message wording, no success state or Got it | Permission wording, no raw HTML/JSON; no Got it | PARTLY RUN: no message shown on dev (project not offered) | PARTLY RUN: no refusal message exists to read (the fork succeeds); a simulated 403 shows the plain text "insufficient permissions" (spec step 5) | none | none |
| ELITEA-4234 | Fork into a Viewer project: step 7 network response 403 access_denied | 403 with body access_denied | WORKS | DIFFERS | No 403: the fork request succeeds for the Viewer (the stub run, spec step 5, only simulates a 403) | [draft](bugs/BUG-J3-1-viewer-can-fork.md) |
| ELITEA-4234 | Fork into a Viewer project: step 8 skill and master agent with nested entities | Same result for every row | NOT RUN: skills are UJ-FORK-006 and nested trees UJ-FORK-004; not repeated here | NOT RUN: skills are UJ-FORK-006 and nested trees UJ-FORK-004; not repeated here | none | none |
| ELITEA-4234 | Fork into a Viewer project: step 9 second account sees no new entity | Nothing created in the Viewer project | PARTLY RUN: counted with the Viewer account's own read access (list unchanged), no second account | PARTLY RUN: the Viewer account itself lists the copies in the Viewer project (spec step 4); no second account | Copies exist (D4) | [draft](bugs/BUG-J3-1-viewer-can-fork.md) |
| ELITEA-4237 | Fork from Catalog into a project without edit rights: step 1 find a published agent | Entity details shown | WORKS | SAME | Dev: Agents → Discover → card preview; NG: Marketplace listing (spec step 8) | none |
| ELITEA-4237 | Fork from Catalog into a project without edit rights: steps 2-3 Fork, pick the Viewer project | Not selectable, or "Access denied"; no success state | WORKS | SAME | Catalog Hire is disabled in the Viewer project (spec step 8, [j3-8-viewer-hire.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-003-8-viewer-hire.png)), so no Catalog fork can be started there. NG has no target picker in the Catalog (design, user call #2) | user call |
| ELITEA-4237 | Fork from Catalog into a project without edit rights: step 4 nothing in the Viewer project | No forked entity there | WORKS | SAME | Nothing is created through the Catalog (Hire disabled); the dialog route is D4 | none |
| ELITEA-4237 | Fork from Catalog into a project without edit rights: steps 5-6 fork into the Editor project, "Forked from" | Fork completes; the entity shows "Forked from" | WORKS | PARTLY RUN: Hire is enabled and its menu offers Fork in the editable project (spec step 8); the wizard was not walked to the end (creates a copy) | Dev: Fork Complete for the Catalog agent; copy deleted afterwards | none |
| ELITEA-4236 | Editor or Admin can fork: step 1 open the entity, start Fork (agent, pipeline) | Fork dialog opens | WORKS | SAME | none | none |
| ELITEA-4236 | Editor or Admin can fork: step 2 pick the Editor/Admin project, Fork | Succeeds; no "Access denied" or error toast | WORKS | SAME | Agent and pipeline: no error toast, copy created (spec steps 6-7). The account's role in the target is read from its permission set (all 158 permissions), not from a role name | none |
| ELITEA-4236 | Editor or Admin can fork: steps 3-4 Got it opens the copy, "Forked from" | Got it opens the new entity; "Forked from" shown | WORKS | DIFFERS | No Got it; the browser stays on the source (spec steps 6-7) | [#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open) |
| ELITEA-4236 | Editor or Admin can fork: steps 1-5 skill and master agent rows, Admin rows | Same result for every row | NOT RUN: skills (UJ-FORK-006) and nested trees (UJ-FORK-004) are other journeys; Editor and Admin are not told apart on the account | NOT RUN: skills (UJ-FORK-006) and nested trees (UJ-FORK-004) are other journeys; Editor and Admin are not told apart on the account | none | none |
| ELITEA-4236 | Editor or Admin can fork: steps 6-9 import combinations | Import enabled, succeeds, redirects to the entity | NOT RUN: import is not part of this journey | NOT RUN: import is not part of this journey | none | none |

#### Extra features in NG and notes (not defects)

- The Fork menu item is hidden in the source project when the account lacks `models.applications.fork.post` there; the permission in the TARGET project is only checked by the server, and the server checks `fork.post`, which the Viewer role holds: this is why a Viewer can fork into the project (D4, [#4975](https://github.com/elitea-ng/elitea-platform/issues/4975)).
- The Fork dialog lists every project the account belongs to except the source, Viewer projects included; the old app did not offer its read-only project at all.
- A copy made in a Viewer project cannot be deleted by the Viewer (DELETE answers 403): it stays until someone with edit rights removes it.
- Catalog: NG has no Fork dialog on a Catalog agent; the Marketplace listing has a **Hire** split button (Install / Fork) that copies into the current project and is disabled without the create permission (disabled in the Viewer project: checked). The old Catalog offers a project list.
- A personal agent also offers "Copy to project" next to Save As Version (a separate NG feature, not used here).
- The old app's refusal is only reachable over the API (403 `access_denied`, names the missing permission `models.applications.fork.post`); a refusal wording on NG could not be observed because the fork is not refused (a stub shows "insufficient permissions").
- Fork enabled with no project picked (#4950) and no Fork Complete / Got it (#4951) from UJ-FORK-001 reproduce here too.
- Not covered: skills and master agents in the permission cases, import, telling Editor from Admin (the account shows no role name).
