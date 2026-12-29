# fork: UJ-FORK-006 on demo.elitea.ai (2026-12-28)

Scope: one journey, UJ-FORK-006 — fork a Catalog skill to edit it: read-only until forked, the fork keeps its files and works in an agent.
Dev (https://dev.elitea.ai 2.0.8, QA's own project, fork target "Bugs & Features") is the source of truth; NG = https://demo.elitea.ai, the QA's private project.
QA: maryna-apanasik · Build: demo.elitea.ai as of 2026-12-28 (no version in the UI; code read at elitea-platform main, `features/skills`, `features/agent-lifecycle`)

Filed: 2026-12-29: D2 [#4959](https://github.com/elitea-ng/elitea-platform/issues/4959) (open) · D3 [#4958](https://github.com/elitea-ng/elitea-platform/issues/4958) (open) · D1 is [#4389](https://github.com/elitea-ng/elitea-platform/issues/4389) (closed, still reproduces)

## Summary

- **Status:** Partial
- **Completion:** 8 of 9 steps executed (89 %) · 1 of 9 blocked (11 %: step 8, usage budget used up) · 6 of 9 steps passed with no defect (67 %), steps 2 and 6 hit defects · checks 17 of 22 passed (run `12281010`, control `12281002`)
- **Defects found:**
  - [Critical] D3: Publish does not carry the package files into the published snapshot, so the copy has Files (0) and cannot follow its reference file. Step 6. Evidence: run `12281010` step 6, control `12281002` steps 1–2. Filed as [#4958](https://github.com/elitea-ng/elitea-platform/issues/4958) (open).
  - [Major] D2: Publish does not carry the run setting "Ignore project context" into the published snapshot; the copy has it off although the source had it on. Step 6. Evidence: run `12281010` step 6, control `12281002` steps 1–2. Filed as [#4959](https://github.com/elitea-ng/elitea-platform/issues/4959) (open).
  - [Major] D1 (known): a new skill version opens with Files (0). [#4389](https://github.com/elitea-ng/elitea-platform/issues/4389) is closed, but the fix is not on demo. Step 2. Evidence: run `12281010` step 2.
  - Environment, not a product defect: D4, the project's model usage budget is used up, so step 8 (agent reply) is blocked.
- **Severity scale:** Critical / Major / Minor here = High / Medium / Low in the defects table below.
- **Confidence:** Medium. D2 and D3 reproduce, and the control run puts the loss at Publish, not at the copy. But the dev side of publish was not walked (the dev publish wizard fails on `user_token`), so the parity is compared against forking my own skill on dev, not a published one. The agent reply (step 8) was not seen.
- **Reason for Partial:** the read-only Catalog listing, the copy made by "Add to an agent", the editable copy with the v2 text and the edit independence all work, so it is not a Fail. It is not a Pass because the copy loses its files (D3) and its run setting (D2), and the end-to-end check that the agent follows the copied rule file was blocked by the budget.

## Verdict

| # | Journey | Verdict | Run | Notes |
|---|---|---|---|---|
| J6 | Fork a Catalog skill to edit it (UJ-FORK-006) | **PARTIAL** · run KNOWN (D1, D2, D3 reproduce; step 8 blocked by D4) | `12281010` | old app WORKS |

Steps (NG): 0 seed PASS · 1 run setting PASS · 2 new version: files lost (D1, [#4389](https://github.com/elitea-ng/elitea-platform/issues/4389) (closed, still reproduces)) · 3 publish PASS · 4 Catalog listing PASS (text only, no input, hint "add it to your project") · 5 Add to an agent: copy created PASS · 6 copy: v2 text PASS, editable PASS, version `base` PASS, **Files (0)** (D3), **Ignore project context off** (D2) · 7 edit and independence PASS · 8 agent reply BLOCKED (usage budget used up, D4).
Control `ctrl-fork-base-files` (run `12281002`): the BASE version has Files (2) and the switch on, but its **published snapshot** already reads Files (0) and switch off, and so does the copy: the loss is at **Publish**, not at the copy.

## Old app (dev), observed 2026-12-28
- Skills has two tabs: **Yours** and **Discover**. A Discover card opens a preview: name, description, **INSTRUCTIONS** as text, buttons **Run** and **Add to Agent**, ⋮ menu **Export / Fork / Share / Run History**. No Run settings, no Save, no text box: nothing to edit until you fork.
- ⋮ → **Fork** → "Fork parameters": PROJECT (placeholder "Select project", Fork disabled until chosen), MAIN ENTITY (name, "Type: skill"), **Show details** (description, instructions). For a Catalog skill the project list holds **Private** and **Bugs & Features** (the current project is allowed); for your own skill only **Bugs & Features** (the current project is left out).
- **Fork Complete** "FORKED: 1 Skills: <name>" → **Got it** opens the copy in the target project (the project switches). The Catalog copy (`code-reviewer`) is editable, keeps its tags, has Files – 0 (the source has none).
- Own skill, version **v2** selected, ⋮ (VERSION menu) → Fork: the dialog's text is v2's. The copy in the target has one version **base** with the **v2 text**, **Files – 2** (`references/rules.md` opens), the run setting (`ignore_project_context: true`, model) and the lineage meta `parent_entity_id`, `parent_project_id`, `parent_version_id` (= v2). Editing the copy leaves the source v2 unchanged.
- Agent in the target with the copy: two "Skill: …" steps, answer "QA5 fork check complete." + seal of the edit + `-- FORK6-RULE --` (the rule from the copied `rules.md`).
- Not walked on dev: publish (the publish wizard fails there on `user_token` and the Catalog is shared). A published Catalog skill that is not mine (`code-reviewer`) was forked instead.
- Screens: round folder `fork-j6/old/j6-*.png` (not published).

## Defects

| # | Severity | Symptom | Evidence |
|---|---|---|---|
| D1 | Medium (known) | A new skill version opens with **Files (0)**; [#4389](https://github.com/elitea-ng/elitea-platform/issues/4389) is closed but the fix is not on demo | run 12281010 step 2 |
| D2 | Medium | **Publish** does not carry the run setting **Ignore project context** into the published snapshot; the copy has it off although the source had it on | run 12281010 step 6; control run 12281002 steps 1–2 · [#4959](https://github.com/elitea-ng/elitea-platform/issues/4959) (open) |
| D3 | High | **Publish** does not carry the package files into the published snapshot; the copy has **Files (0)** and cannot follow a reference file. Dev keeps both when you fork your own skill (not a published one: dev publish was not walked) | run 12281010 step 6; control run 12281002 steps 1–2 · [#4958](https://github.com/elitea-ng/elitea-platform/issues/4958) (open) |
| D4 | environment | the project's model usage budget is used up ("The usage budget for this work is used up."): no agent reply, step 8 BLOCKED (also UJ-FORK-004, same day) | run 12281010 step 8 |

## Skill-fork behaviours NOT covered by UJ-SKILL-005 / UJ-SKILL-010 / UJ-FORK-006

UJ-SKILL-005 lists Fork in its NG equivalent but never walks it; its step 5 (Add to agent from the listing) only checks the agent's card. UJ-SKILL-010 left fork out ("Not run: publish, export from Discover, fork, Add to Agent"). UJ-FORK-006 covers: read-only Catalog listing, the copy made by Add to an agent (editable, version `base`, v2 text, run setting, files, independence), the old-app Fork dialog and Fork Complete. Not covered by any of them:
1. **Fork into another project** (ELITEA-2602 steps 8–13, ELITEA-4918 step 4, ELITEA-2603 steps 8–11): NG has no Fork on a skill and no project picker; the QA account has one project on demo. Needs a second writable project.
2. The old Fork dialog's second half: MAIN ENTITY card contents (name, description, instructions), project list without the current project, **Fork Complete** and **Got it**, the project switch after Got it (walked on dev only; NG has no such dialog for skills).
3. **Lineage** (ELITEA-2602 step 17: parent entity, project, version) in the UI; and a "forked from" indicator on skill cards (agents and pipelines have one).
4. **Fork preserves icon, licence, several tags** (ELITEA-2602 steps 14–16) and the v2's tags, extra frontmatter keys (ELITEA-2603 step 14).
5. **Permissions**: no fork permission (the Fork menu item or "Add to an agent" hidden/disabled, the listing's `skills.public.noFork` text), a second user as Catalog consumer (ELITEA-4196 as written: User A publishes, User B forks; needs two accounts).
6. **Re-fork** the same Catalog skill twice into one project (docs: independent copies; NG code: "a copy the project already holds is reused"), duplicate names and the "already existed" case.
7. **Export from Discover** (ELITEA-4918 step 3) and **Add to Agent from Discover** on dev.
8. **Add to a conversation** (fork-only attach, `forkPublicSkill`) and "Try it / Use in a chat" on a listing, which run untrusted without making a copy.
9. Fork failures: partial result (HTTP 207), target without the model, publish validation errors for a skill with files.
10. Run settings that exist only on dev (model, reasoning, max tokens) in the copy; NG has only **Ignore project context**.
11. Nested skills inside an agent fork (agent side: the "Skills" section of the fork wizard) — belongs to the agent fork journeys.
12. Whether editing the Catalog original after the copy reaches the copy (docs: no link); only the copy-side edit was checked.

## Blocked, and what is needed
- **Second project** for a cross-project skill fork: needs the QA account added to another demo project with write access (or a seeded team project), and then a Fork on a skill must exist in NG first.
- **Model budget** of the demo project: step 8 (and any chat) needs the usage budget reset or another project; then `RUN_PID=<project> ./run.sh UJ-FORK-006`.

## Test data left
- NG: none (the spec's `finally` unpublished the version and deleted the agent, the copy and the original; first-run leftovers deleted by hand).
- Dev (not deleted: the auto-mode safety check blocked the delete call and the clean-up is left to the QA): in the QA's private project the skills `qa5-fk6-12280530` and the fork `code-reviewer` (made on 2026-12-28 05:32 UTC, source "Catalog"); in "Bugs & Features" the fork `qa5-fk6-12280530`, the agent `qa5-fk6-agent-12280530` and the chat "Run QA5 fork check using…".

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | init / round layout | `init.sh <feature>` scaffolds `<feature>-j5/` with `specs/lib`; a round for a new area in the published layout needs `run.sh`, `harness/`, `journeys/`, `controls/` copied by hand from `specs/<area>/` | 6 calls | gotcha | state in `round-files.md`: copy `specs/skill/{run.sh,harness}` | open |
| F2 | verify §0 / login | A new playwright-cli session has no login; copying `Local State`, `Default/Network/Cookies`, `Default/Local Storage`, `Default/Session Storage` from the closed `ud-demo-chrome` profile into `ud-<session>-chrome` gave a logged-in session | 3 calls | gotcha | `ui-gotchas.md` | open |
| F3 | verify, run.sh | `run.sh` counts spec-authoring failures as FAILs and refuses the 4th run; the authoring attempts had to be moved out of `evidence/attempts/` by hand | 2 calls | gotcha | `harness/README.md`: separate "spec crashed before a check" from product FAIL | open |
| F4 | NG API | `GET …/skills/prompt_lib/<pid>`: `limit` is ignored (20 rows), paging is `page`+`page_size` (≤100), order is not stable; look a skill up by `query=<name>`, never by position | 4 calls | payload | `ng-api.md` | open |
| F5 | NG UI | The Import skill dialog shows the skill name, so `getByText(name)` is true before the import; poll the API for the row and wait for the dialog to close | 2 runs | gotcha | `ui-gotchas.md` | open |
| F6 | NG UI | Publish refuses a skill with no tag ("No tags defined"): ZIP-imported skills have none; the tag input is `skill-tags-input`. The run-setting switch is the `<input role=switch data-testid=skill-ignore-project-context-switch>` itself: `isChecked()` on it | 3 runs | gotcha | `ui-gotchas.md`, `_ng.js` | open |
| F7 | old app | Fork dialog differs for a Catalog skill (current project listed) and an own skill (current project left out); the VERSION menu holds Fork; Import dialog has a PROJECT picker; `opw run-code` with a file chooser leaves the CLI blocked until `opw upload <abs path>` | 5 calls | gotcha | `old-app-exploration.md` | open |
| F8 | old app, edit | Editing the instructions in the dev `</>` editor: click the line, `End`, arrow keys, `Backspace`, `type`; count the characters you delete (a miscount left `FORKEDIT-…`) | 1 call | gotcha | `old-app-exploration.md` | open |
| F9 | process | In auto mode a `DELETE` of an entity made in the same session was refused ("not visibly created"), and a loop deleting by query was refused (unverifiable scope): write literal ids and show the create call before | 3 calls | process | `README` of the round: clean-up rule | open |
| F10 | verdict-rules | "The usage budget for this work is used up" in the reply is an environment block, not a product error (same as UJ-FORK-004) | 1 run | gotcha | `verdict-rules.md` | open |
