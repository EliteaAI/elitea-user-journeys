> Published 2026-12-09 by maryna-apanasik. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/skill/`](../../evidence/skill/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-skill`.

# skills: UJ-SKILL-008 on demo.elitea.ai (2026-12-09)

Scope: J8 = UJ-SKILL-008 only. Does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project <RUN_PID>, the project's default model) deliver the old ELITEA value of **Build a skill with AI and improve it with Edit with AI**? Journey and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`.
The fixture (one agent) was created over the API. Both skills were created by the journey in the UI. **Every verdict below was observed in the UI** and comes from a recorded run of `specs/j8-build-with-ai.js` (video, a screenshot per step, JSON in `evidence/`). The prompts carry run-stamped markers (`Seal: J8-GEN-<run>`, `Ref: J8-EDIT-<run>`, `Ref: J8-AIEDIT-<run>`), so the UI proves which text the product used.
Runs in parallel with UJ-SKILL-007 (`../skills-j5/`) in separate browser sessions (`demo8`, `old8`).

QA: maryna-apanasik · started 2026-12-09 · Build: elitea-platform origin/main 027bc175 (code read). Old app: dev.elitea.ai 2.0.8, project 824
Filed: elitea-ng/elitea-platform#3480 (D1) · elitea-ng/elitea-platform#3481 (D2)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J8 | Build a skill with AI and improve it with Edit with AI | **PARTIAL** | Partly. Generating a skill from a description, adjusting the draft, surviving a failed generation, and improving a skill with Edit with AI all work and persist. A skill made from an agent is **not attached** to the agent, and the user is not brought back (D1). The workaround is to attach it by hand. A stale error stays under a good draft (D2) | `12101450` `KNOWN` · `evidence/j8-KNOWN.webm` |

## Evidence per journey

**J8. Build a skill with AI and improve it with Edit with AI**: spec `specs/j8-build-with-ai.js`, run `12101450` → `KNOWN` (D1, D2 reproduced), video `evidence/j8-KNOWN.webm`, result `evidence/j8.json`
- 0 → agent `qa5-j8-agent-12101450` (id 6) seeded over the API (`evidence/j8-0.png`).
- 1 → `/skills/create` > **Generate with AI** opens "Generate skill with AI" with "What should this skill do?", Cancel and Generate (`evidence/j8-1.png`).
- 2 → empty description: "Describe the skill you want to create.", no draft (`evidence/j8-2.png`). Old: Generate Draft is disabled while empty.
- 3 → mocked 503: "Failed to generate a skill draft.", the prompt is kept and Generate is enabled (`evidence/j8-3.png`). Old: alert with the server's text, prompt kept (`old/j8-18-fail.png`).
- 4 → retry: draft with Name `qa5-j8-gen-12101450`, Description, Instructions ending `Seal: J8-GEN-12101450`, plus 4 generated tags. **The error "Failed to generate a skill draft." is still shown under the draft** (D2, `evidence/j8-4.png`).
- 5 → edited Description + **Use draft**: the New Skill form holds the name and `Ref: J8-EDIT-…` (`evidence/j8-5.png`).
- 6 → **Save** opens `/skills/all/35` with the name and the edited Description (`evidence/j8-6.png`). Old: **Create Skill** in the dialog creates and opens it in one click (`old/j8-7-created.png`).
- 7 → **Edit with AI** ("Edit instructions with AI") > Generate draft: proposed Name/Description/Instructions with the new rule "Nothing to review" and `Ref: J8-AIEDIT-…` highlighted, **Refine prompt / Cancel / Apply** (`evidence/j8-7.png`). Old: per-section CURRENT/SUGGESTED with an **Apply changes** checkbox (`old/j8-9-general.png`).
- 8 → Apply + Save + reload: Instructions keep the rule and the marker (`evidence/j8-8.png`). Old: Save / Save as Version on the Summary step (`old/j8-10-summary.png`, `old/j8-11-saved.png`).
- 9 → agent > **+ Skill** > **Create new** opens a **new browser tab** with a blank `/app/skills/create` (no return or agent link) (D1, `evidence/j8-9.png`). Old: same tab, `/skills/create?source_application_id=1&return_url=agents/…` (`old/j8-14-createnew.png`).
- 10 → Generate + Use draft + Save in that form: the user lands on the new skill page `/skills/all/36`, not on the agent (D1, `evidence/j8-10.png`). Old: back on the agent with `1/50 skills added.` (`old/j8-16-back-in-agent.png`).
- 11 → reopen the agent: **`0/50 skills added.`** (D1, `evidence/j8-11.png`). Old: still attached after reopen (`old/j8-17-reopen.png`).
- 12 → control: picking `qa5-j8-agentgen-12101450` by hand in the same picker attaches it (`1/50 skills added.`, `evidence/j8-12.png`). Attaching works, so only the automatic attach after Create new is missing.
- Attempts: 3 runs. Try 1 `12091738` FAIL at step 4: the real `generate_skill_draft` answered **502** after ~2 min. A direct probe right after answered 200 in 6–7 s, so it was a transient gateway timeout (ENV), not a product verdict (archived in `evidence/attempts/`). Run `12091805` KNOWN, then `12101450` KNOWN with the same result. The only change was scrolling the D2 alert and the agent's Skills counter into the screenshots.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | **Medium** | **A skill created from an agent's Skills picker is not attached to the agent, and the user is not returned to it.** 2/2 runs (+1 manual walk). **Create new** opens a blank `/skills/create` in a new tab. After Save the user is on the skill page, and the agent shows `0/50 skills added.` Control: picking the same skill by hand attaches it, so attach works. Root cause: `apps/elitea-web/src/pages/agents/lib/useSkillNav.ts:24` `createNew: () => openInTab(router.buildLocation({ to: '/skills/create' }))` passes no agent context. `pages/skills/CreateSkill.tsx:44-57` always navigates to the new skill. Parity items PARAM-088..093 (`newSkillId`, `return_url`, `source_application_id` on /skills) are `todo`, not waived. Old app and TMS ELITEA-1999 (high): redirect back + auto-attach + persists. NG docs (agents.mdx:34) only say Create new "takes you to that resource's own creation form". Impact: the agent author leaves the agent, finds the new tab, then must go back and attach by hand. The value "make it from the agent and it is attached" is lost; a workaround exists. | `./run.sh 8` steps 9–11 (checks tagged D1); `evidence/j8-9.png`, `j8-10.png`, `j8-11.png`, `j8-KNOWN.webm`; control `evidence/j8-12.png`; old `old/j8-14-createnew.png`, `old/j8-16-back-in-agent.png`, `old/j8-17-reopen.png` |
| D2 | Low | **After a failed generation the error stays under the successful draft.** 2/2 runs. After "Failed to generate a skill draft." (step 3), a successful retry shows the draft while the same error is still displayed at the bottom of the dialog. The same happens with "Describe the skill you want to create." after an empty try (manual walk, `notes/ng-draft.png`). Root cause: `apps/elitea-web/src/features/skills/ui/GenerateSkillModal.tsx:43-53`: `handleConfirm` sets `error` on failure but never clears it before a new Generate or when `setDraft` succeeds. It is rendered at `:99`. Impact: a working draft looks like a failure, so the user may discard it. Old app: the error disappears on retry (`old/j8-19-retry.png`). | `./run.sh 8` step 4 (check tagged D2); `evidence/j8-4.png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround, or a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

The journey replays with `./run.sh 8` from this folder (log in to the `demo8` browser session first; another env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). How to re-run and read the result: `specs/README.md`.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 8 | `specs/j8-build-with-ai.js` | 0–12 | a default chat model (draft + Edit with AI) | D2 (step 4), D1 (steps 9–11) | `12101450` `KNOWN` |

## Parity differences (by design / docs, not defects)

- **Create from the dialog → Use draft + Save.** Old **Create Skill** creates the skill from the dialog and opens it. NG **Use draft** fills the New Skill form, and the user saves it on the page. One more click, nothing lost (`evidence/j8-5.png`, `j8-6.png`).
- **No "Back to prompt".** Old keeps the prompt and lets the user rewrite it after seeing the draft (`old/j8-5-back.png`). NG's draft step has only Cancel and Use draft. Closing loses the prompt (`GenerateSkillModal.tsx:34-40` resets on close). This is a usability gap; the value is reachable by generating again. Parity COPY-236 is `todo`.
- **Edit with AI: one review + Apply, instead of steps with per-section checkboxes and Save / Save as Version.** NG shows the proposed Name/Description/Instructions (editable) with a highlighted diff and **Apply**. The user saves (or makes a version) on the page. Selective apply is done by editing the proposal, not by unticking a section (`evidence/j8-7.png` vs `old/j8-9-general.png`).
- **NG draft also proposes tags** (4 tags in every run); old drafts had none.
- **Empty description:** old disables Generate Draft; NG keeps it enabled and shows "Describe the skill you want to create." Both block generation.
- Docs drift (old): old docs describe Edit with AI review steps as **General / Instructions / Summary**, but the old app shows only the changed sections + Summary ("1. Instructions", "2. Summary").
- Docs: NG docs name the button **Generate with AI** and the UI matches.

## Corrected along the way

- FEATURE §4 / first orientation: the "Generate with AI" control looked unnamed in the playwright-cli snapshot (`button [ref]`), so I suspected an a11y gap. The screenshot and `innerText` show the label "Generate with AI". This is a snapshot quirk, not a finding (F5).

## Test data left on https://demo.elitea.ai project <RUN_PID>

- Skills: `qa5-j8-gen-12091205` (31), `qa5-j8-agentgen-12091205` (32), `qa5-j8-gen-12091805` (33), `qa5-j8-agentgen-12091805` (34), `qa5-j8-gen-12101450` (35), `qa5-j8-agentgen-12101450` (36, attached by hand to agent 6).
- Agents: `qa5-j8-probe-agent-12091205` (1), `qa5-j8-agent-12091738` (4), `qa5-j8-agent-12091805` (5), `qa5-j8-agent-12101450` (6).
- Old app dev.elitea.ai project 824: skills `qa5-j8-edit-12091205` (8), `qa5-j8-gen-12091205` (10), `qa5-j8-agentgen-12091205`; agent `qa5-j8-agent-12091205` (1).

Filed: elitea-ng/elitea-platform#3480 (D1, P2 / Medium), elitea-ng/elitea-platform#3481 (D2, P3 / Low), both type Bug, through `file-ng-bug` after the user's yes. No duplicates found (`gh issue list --repo elitea-ng/elitea-platform --state all`: "skill create new agent attach", "generate skill"; #3391 is the agent's Build with AI suggested skills, a different defect).

## Skill feedback

Add a row **when the friction happens**, in any phase, not from memory at the end. Rows survive context compaction here. At round close, `feedback.py collect` copies them to the team's `FEEDBACK.md`.

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | investigate §0 (`init.sh`) | A second round of the same feature in parallel (J7 in `skills-j5/`) cannot use `init.sh`: it always writes `demo-elitea/<feature>-j5`, and its envcheck/sessions default to `demo`/`old`. The folder `skills-j8/` was scaffolded by hand with `PW_SESSION=demo8`, `OLD_SESSION=old8` | 4 calls | tool | `init.sh`: optional `--round <suffix>` (folder `<feature>-<suffix>`) and sessions `demo-<suffix>`/`old-<suffix>` → `_shared/scripts/init.sh` | open |
| F2 | journeys §2 (`old-open.sh`) | `old-open.sh` writes its PAT browser config to a fixed `/tmp/elitea-ng-old/cli.config.json`, shared by parallel rounds | 1 call | tool | derive the dir from `OLD_SESSION` (`/tmp/elitea-ng-$OLD_SESSION`) → `_shared/scripts/old-open.sh` (patched locally in this round) | open |
| F3 | verify §2 (`run.sh`) | Same as skills-j10 F1: the round's `run.sh` copy predates the `pwd -W` fix. PNGs went to `C:\c\Users\…`; the run had a video and JSON but no step screenshots. Moved the PNGs, patched `OUT=` | 3 calls | tool | already fixed in `_shared/harness/run.sh` | applied |
| F4 | journeys §3 (old walk) | `opw network-state-set offline` killed the headless old session (`browser 'old8' is not open`). Simulate a failing endpoint with `opw route '**/generate_skill_draft/**' --status 503 --body …` (then `unroute`); in specs with `page.route(…)` + `page.unroute` | 4 calls + reopen | gotcha | `old-app-exploration.md` / `ui-gotchas.md` §Network | applied |
| F5 | investigate §4 / verify §1 | playwright-cli snapshots list some NG toolbar buttons with text as bare `button [ref]` (no name: New Skill Save, Generate with AI, Edit with AI). The a11y name exists (screenshot, `innerText`). Locate by `locator('button', { hasText: /^Label$/ })` or `eval` on `innerText` | 3 calls, 1 false a11y suspicion | gotcha | `ui-gotchas.md` §Locators | applied |
| F6 | verify §1 | NG skill draft endpoint body is `{user_description}` (`{description}` → 400 "user_description is required"): `POST /elitea_core/generate_skill_draft/prompt_lib/{pid}` → 200 `{name, description, instructions, tags}` in 6–7 s | 1 call | payload | `ng-api.md` | applied |
| F7 | journeys §3 | A fresh old-app session shows a release-notes modal ("Got it") that swallows the first click (`'target' argument … undefined`) | 2 calls | gotcha | already handled by `dismiss()` in NG specs; for `opw`: click **Got it** first → `old-app-exploration.md` | applied |
| F8 | verify §4.5 (`publish.py`) | Three one-journey rounds of one QA on one day (J10 published as PR #65, J7, J8). `publish.py` names the report `reports/<area>/<date>-<qa>.md` with no round suffix, so J8's dry-run shows `M reports/skill/2026-12-09-maryna-apanasik.md`: publishing would overwrite J10's report. `--branch` only renames the branch | J8 not published until decided; decided 2026-12-11: J8 is published with a report name suffix set by hand (`<date>-<qa>-UJ-SKILL-008.md`), the script fix stays open | tool | add the journey ids or `--branch` suffix to the report name (e.g. `<date>-<qa>-UJ-SKILL-008.md`) → `_shared/scripts/publish.py:130` | open |
