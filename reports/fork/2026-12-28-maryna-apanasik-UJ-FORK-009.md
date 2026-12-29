# UJ-FORK-009 — Fork my own skill into another project: round report 2026-12-28 (maryna-apanasik)

Journey: [UJ-FORK-009](../../journeys/fork/UJ-FORK-009-fork-own-skill-to-another-project.md) · env: demo.elitea.ai (project `<RUN_PID>`, the QA's private project; the account has no second project) · old app: dev.elitea.ai 2.0.8 (private project, "Bugs & Features" as fork target) · build: not exposed in the UI · code read at elitea-platform main 948ad1b8c.

Filed: 2026-12-29: D1 [#4957](https://github.com/elitea-ng/elitea-platform/issues/4957) (open) · D2, D3 (code read) and the disabled Publish button are not filed

## Summary

- **Status:** Fail
- **Completion:** 3 of 10 steps executed (30 %: 0 seed, 1–2 Fork item and dialog, both FAIL on D1) · 7 of 10 not run (70 %: step 3 Publish stopped on a disabled button, steps 4–9 not run because the retry cap was reached) (run `12281656`, run 3 of 3)
- **Defects found:**
  - [Critical] D1: a skill has no Fork item and no project picker (checked in the editor toolbar, the editor ⋮ menu and the list card actions); Fork parameters, Fork Complete and Got it do not exist for skills. Dev has them in the VERSION menu. Steps 1–2. Evidence: `UJ-FORK-009-1.png`, `UJ-FORK-009-hand-editor-menu.png`, `UJ-FORK-009-hand-card.png`, `UJ-FORK-009-2.png`; dev `old/j9-1-fork-dialog.png`, `j9-2-fork-projects.png`, `j9-3-fork-complete.png`. Filed as [#4957](https://github.com/elitea-ng/elitea-platform/issues/4957) (open).
  - [Major] (cause not isolated): in the "Publish skill" dialog the Publish button stayed disabled for 30 s with every field filled. Step 3. Evidence: `UJ-FORK-009-3-error.png`. It could be the spec or the environment; the retry cap left no run to tell.
  - [Minor] D2 (code read, not run): a skill copy shows no "Forked from" link and no fork mark on its card; dev shows both. Step 6. Evidence: dev `old/j9-9-copy-information.png`, `j9-11-bf-list-forks.png`; code `SkillTrustPanel`.
  - [Minor] D3 (code read, not run): the Marketplace skill listing has no Export; dev's Discover preview has ⋮ → Export (ELITEA-4918 step 3). Step 8. Evidence: dev `old/j9-13-discover-preview.png`; code `SkillListing.tsx`.
- **Severity scale:** Critical / Major / Minor here = High / Medium / Low in the defects table below.
- **Confidence:** High for the Fail: D1 was checked in every UI place a Fork could be (toolbar, ⋮ menu, card actions) and the code has no skill fork path. Low for steps 3–9 and for D2 and D3, which are code-read expectations not confirmed by a run.
- **Reason for Partial:** not applicable (Fail). The journey's core action, forking my own skill into another project, does not exist in NG, so the business value is not delivered at any step.

## Verdict

| # | Journey | Verdict | Run | Notes |
|---|---|---|---|---|
| J9 | Fork my own skill into another project (UJ-FORK-009) | **FAIL** (parity gap) · run KNOWN (D1 reproduces; steps 3–9 not run) | `12281656` | old app WORKS |

**NG: FAIL (parity gap), run KNOWN (D1).** Run `12281656` (run 3 of 3, source project `<RUN_PID>` = a team project; the QA account's private demo project has the usage-budget problem and was not used). Runs 1 and 2 failed on the spec (icon dialog locator, then the Publish dialog having no Continue step); run 3 reproduces **D1** and then stops at step 3: the **Publish** button in the "Publish skill" dialog stayed disabled for 30 s although name, category and notes were filled. The retry cap (1 run + 2 retries) is used, `FORCE` is the user's call, so steps 3-9 were **not run**.

| Step | NG result | Evidence |
|---|---|---|
| 0 Seed (agents, ZIP import, icon, v2 with licence Apache-2.0 and tag) | PASS | `evidence/UJ-FORK-009-0.png` |
| 1 A Fork item on the skill | **FAIL (D1)**: editor toolbar New version / Set default / Compare versions / Restore / Delete version / Discard / Save / Test skill / Publish / Export / Delete; editor ⋮ menu "Share skill link, Copy link"; list card actions Try / Export / Delete / drag / pin / move to folder. No Fork | `UJ-FORK-009-1.png`, by hand `UJ-FORK-009-hand-editor-menu.png`, `UJ-FORK-009-hand-card.png` |
| 2 Fork parameters, Fork Complete, Got it | **FAIL (D1)**: not reachable, no project picker anywhere for a skill | `UJ-FORK-009-2.png` |
| 3 Publish v2 | NOT RUN to the end: Publish button disabled in the dialog (spec or env cause not isolated, cap reached) | `UJ-FORK-009-3-error.png` |
| 4-9 Add to an agent, copy contents (text, tags, licence, extra key, icon), lineage (D2), second agent reuses the copy, Export on the listing (D3), edit independence | NOT RUN (cap) | none |

D2 and D3 are code-read expectations only (`SkillTrustPanel` and no `ForkedFromRow` for skills; `SkillListing.tsx` has no Export); they are **not** confirmed by a run. Fork failure cases (target without the model, partial 207) were not arranged.

Two projects are visible to the account now, but the product still offers no way to choose a target project for a skill, so the cross-project fork cannot be walked on NG at all.

## Old app (dev), observed 2026-12-28 (run id `12281049`)

- **Fork of my own skill, version v2** (VERSION dropdown → ⋮ → **Fork**): "Fork parameters" with PROJECT "Select project" (Fork disabled until chosen). The list holds only **Bugs & Features**: the current project (Private) is left out. MAIN ENTITY: name, "Type: skill", **Show details** (description and the **v2** instructions). **Fork** → "Fork Complete: FORKED: 1 Skills: <name>" → **Got it** opens the copy and switches the project to the target.
- **The copy of v2**: one version **base** with the v2 text; tags of v2 (qa5, fk9-v2); frontmatter of v2 (licence Apache-2.0, custom key `fk9-extra` with the v2 value, compatibility); no icon (the icon belongs to the version and v2 has none). Editable.
- **The copy of the base version** (second fork): icon, tags (qa5, fk9-lic) and licence MIT kept; text of base.
- **Lineage**: on the copy, Information → **Forked from:** `<original name>` (link "Go to original skill", opens the original in the source project); Skills list cards carry a **fork mark**; the API meta holds `parent_entity_id`, `parent_project_id`, `parent_version_id` (the forked version) and `parent_author_id`.
- **Same skill twice** into one project: two skills with the **same name** (two ids), both marked forked; no name clash message. Editing one copy leaves the other copy and the source unchanged.
- **Discover**: the preview of a published skill has ⋮ **Export / Fork / Share / Run History**. Export downloads `<name>.v10.md` (a skill with no files is one SKILL.md with a metadata header, not a ZIP). **Add to Agent** opens "Add a skill to your agent(s)" with an **Agents** list; after Add the agent carries the skill, and the project got **no new copy** (the project's existing copy was attached).
- The dev UI has **no licence field**: the licence is a key in the SKILL.md header and travels in the version's frontmatter.
- The **icon is editable only on the default version** view (on v2 the avatar did not open the picker).
- Not walked: publish on dev (it fails on `user_token`, as in UJ-FORK-006), fork failures (target without the model, partial result 207): not arrangeable with this account.
- Screens: round folder `fork-j9/old/j9-*.png` (not published).

## Defects (D1 filed; D2, D3 and the Publish button not filed)

| # | Severity | Symptom | Evidence |
|---|---|---|---|
| D1 | High (parity gap) | A skill has no Fork item and no project picker (editor toolbar, editor ⋮ menu and list card actions checked in the UI); Fork parameters / Fork Complete / Got it do not exist for skills. Dev has them in the VERSION menu | run 12281656 steps 1-2; dev `old/j9-1-fork-dialog.png`, `j9-2-fork-projects.png`, `j9-3-fork-complete.png` · [#4957](https://github.com/elitea-ng/elitea-platform/issues/4957) (open) |
| D2 | Low (code read, not run) | A skill copy shows no "Forked from" link and no fork mark on its card; dev shows both | dev `old/j9-9-copy-information.png`, `j9-11-bf-list-forks.png` |
| D3 | Low (code read, not run) | The Marketplace skill listing has no Export; dev's Discover preview has ⋮ → Export (ELITEA-4918 step 3) | dev `old/j9-13-discover-preview.png`; code `SkillListing.tsx` |
| ? | Medium (unexplained) | "Publish skill" dialog: the Publish button stayed disabled with every field filled (step 3, runs 2 and 3) | `UJ-FORK-009-3-error.png` |

## Test data

- NG: project `<RUN_PID>`: per run two agents `QA5-Fork9-A/B-<run>` and the skill `qa5-fk9-<run>`; the spec's `finally` deleted them, and a probe skill `qa5-fk9-manual-1` was deleted by hand. A name search of skills and agents for `qa5-fk9` / `QA5-Fork9` returns nothing. Other fixtures in that project were not touched.
- Dev (all created in this round, deleted by id after listing them): project "Private": skills 149 `qa5-fk9-12281049`, 150 `qa5-fk9-lic-12281049`, agent 23 `qa5-fk9-agent-12281049`; project "Bugs & Features": forks 220 and 221 (`qa5-fk9-lic-12281049`). Re-checked by name: nothing `qa5-fk9` is left on dev. Other rounds' leftovers (`qa5-fk6-*`, `code-reviewer` copies) were not touched.

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | document-user-journeys, old walk | The old app keeps the **selected project** in the browser: after a fork "Got it" the session is in the target project, and `goto /app/skills/all/<id>` then opens the skill with that id **in the target project**, i.e. another skill (id 150 was "design-critique" in Bugs & Features). Two mouse clicks landed on it (nothing was changed, checked by API). Always `goto /app/<pid>/skills` and click the card, and read the project from the sidebar before clicking by coordinates | 3 calls | gotcha | `old-app-exploration.md` | open |
| F2 | old walk | Licence, compatibility and custom frontmatter keys have no field in the old UI; the way to make a skill with them is to import a SKILL.md/ZIP (API `skill_import` multipart works with a PAT) and read `version_details.meta.frontmatter`. The icon lives in the version meta and its picker opens by a **mouse click on the avatar** (a snapshot ref click only shows the pencil) | 6 calls | payload | `old-app-exploration.md`, `ng-api.md` | open |
| F3 | login | A new playwright-cli session has no login and the "Sign in with EPAM" button leads to a Microsoft sign-in that asks for the e-mail: an agent cannot finish it; the round waited ~40 min and the user logged in the reopened session later | long wait | gotcha | `README` of the round: log in the session **before** starting the agent | open |
| F4 | old walk | Fork list for **my own** skill leaves the current project out (as UJ-FORK-006 F7); a **second fork of the same skill** is allowed and gives a same-name copy; "Add to Agent" from Discover reuses the project's existing copy | 2 calls | gotcha | `old-app-exploration.md` | open |
| F5 | NG UI | The "Publish skill" dialog is one step now (no Continue); the Publish button stayed disabled with all fields filled (cause not isolated); the icon picker of a team project lists that project's uploaded icons plus one default letter, so pick `img.first()` rather than a fixed index | 2 runs | gotcha | `ui-gotchas.md` | open |
| F6 | NG UI | Skill editor menus: toolbar buttons plus a ⋮ "More actions" menu (Share skill link, Copy link); list card actions are `aria-label` buttons (Try / Export / Delete / Pin / Move); look there before writing "NG has no X" | 2 calls | gotcha | `ui-gotchas.md` | open |
| F7 | verify | The three-run cap was used by two spec-authoring failures before any check ran (see also the UJ-FORK-006 report F3) | 2 runs | gotcha | `run.sh` | open |
