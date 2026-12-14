> Published 2026-12-14 by maryna-apanasik. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/skill/`](../../evidence/skill/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-skill`.

# skills — UJ-SKILL-013 on demo.elitea.ai (2026-12-14)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project `<RUN_PID>`, project default model GPT-5.6-Terra) deliver the business value of the
old ELITEA "create a skill by asking in chat" flow (dev.elitea.ai)? Journeys and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`.
The journey creates its own skills in the chat (no API fixtures); **every verdict below was observed in the UI** and comes from a
recorded run of the journey's repro spec (`specs/j13-create-skill-in-chat.js`: video, a screenshot per step and a JSON result in `evidence/`).

QA: maryna-apanasik · started 2026-12-14 · Build: demo.elitea.ai as of 2026-12-14 (chat module list still has **Skills Builder** / **Project Context Builder**, i.e. predates TMS 5181 / EliteaAI/elitea_issues#7383 unified Elitea Builder). Code read at elitea-platform origin/main 5d280bc8. Old app: dev.elitea.ai 2.0.8, project 824 · round scope: **J13 = UJ-SKILL-013 only**, browser sessions `demo8` (`demo10` was busy with the parallel round `skills-j12`) and `old13`.
Filed: D1 elitea-ng/elitea-platform#3695 · D2 elitea-ng/elitea-platform#3696 · Published: see `ROUNDS.md`

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J13 | Create a skill by asking in chat (UJ-SKILL-013) | **PARTIAL** | Mostly. With **Skills Builder** on, a full request creates the skill with the given name, description and instructions and no question; a too-short request gets a 3-question card, and the answers create the skill; with the module off nothing is created. But the skill link in the reply opens the Skills list, not the skill (D1), and in **To completion** mode the run check marks the created skill "Blocked" after 2 extra turns (D2). | `12141317` `KNOWN` |

Old status: WORKS (dev.elitea.ai 2.0.8, `old/j13-*.png`), with two old-app side effects noted in `JOURNEYS.md` (a matching existing skill is run instead of creating one; the chat keeps a spinner).

## Evidence per journey

**J13. Create a skill by asking in chat.** Spec `specs/j13-create-skill-in-chat.js`, run `12141317` → `KNOWN` (D1 reproduced), video `evidence/j13-KNOWN.webm`, result `evidence/j13.json`
- Step 0 → names `qa5-chlog-091744` and `qa5-nobuilder-091744` are free (`evidence/j13-0.png`).
- Step 1 → **+ → Modules** lists **Skills Builder** and **Ask User**, both off in a new chat; both switched on (✔, `evidence/j13-1-modules-on.png`). Old: one **Elitea Builder**, on by default.
- Step 2 → the reply names `qa5-chlog-091744` as a link, no question card, and the skill is in the Skills list (✔, `evidence/j13-2-full-request.png`, `evidence/j13-2-skills-list.png`). The run check then added 2 "Continue from where you stopped" turns and ended "Blocked on" → D2 (not asserted by the spec; [UJ-SKILL-013-d2-blocked.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-d2-blocked.png)).
- Step 3 → the link opens `/app/skills/58` in a new tab: the Skills list, not the skill → D1 (`evidence/j13-3-link-target.png`). Control: `/app/skills/all/58` opens the editor with the requested fields ([ctrl-d1-editor-route.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/ctrl-d1-editor-route.png)).
- Step 4 → side panel **Participants**: only the user; **Skills (0)** (✔, `evidence/j13-4-participants.png`).
- Step 5 → "Create a skill for onboarding" → card "Question 1 of 3" (skill name, audience, behaviour) with options and "Type another answer…"; answered → reply links **Onboarding Assistant**, the card does not come back, the skill is in the list (✔, `evidence/j13-5-card.png`, `evidence/j13-5-after-answers.png`).
- Step 6 → **Skills Builder** off → the reply says it has no skill-management tool and prints the definition; no link; `qa5-nobuilder-091744` is not in the list (✔, `evidence/j13-6-builder-off-reply.png`, `evidence/j13-6-skills-list.png`).
- Attempts: 4 (cap reached; the 4th ran with `FORCE=1` on the user's go-ahead). All 3 failures were spec bugs, not the product:
  - `12141133`: step 4 clicked the side-panel toggle that was already open (closed it).
  - `12141135`: step 5 picked a sidebar button as a card option (strict-mode violation).
  - `12141137`: step 6 matched the sidebar chat title "Create a skill called 'qa5-nobuilder-…'" as a skill.
  - `12141317`: KNOWN with every artifact.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | **Medium** | **[#3695](https://github.com/elitea-ng/elitea-platform/issues/3695): the Skills Builder link to the new skill opens the Skills list, not the skill.** 4/4 runs. The worker writes `/app/skills/<id>` (`services/elitea-worker-rust/src/agents/internal_tools.rs:766`, main 5d280bc8); the router reads `<id>` as a tab (`routes/_shell/skills/$tab.tsx`). Workaround: open the skill from the list. | `evidence/j13-3-link-target.png`, [ctrl-d1-editor-route.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/ctrl-d1-editor-route.png), `old/j13-9-canvas.png` |
| D2 | **Medium** | **[#3696](https://github.com/elitea-ng/elitea-platform/issues/3696): in To completion mode the run check marks a skill made by Skills Builder "Blocked" after it is saved.** 4/5 chats: "Not done yet" → 2 extra turns → "Blocked on: … no tool output …"; once the skill was written again ("Updated the skill"). The saved fields are correct in all 5. Probable cause: the tool result has only the name and link, and the check needs evidence in the transcript (`runbrief/prompts.go:35`). | [UJ-SKILL-013-d2-not-done-yet.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-d2-not-done-yet.png), [UJ-SKILL-013-d2-blocked.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-d2-blocked.png), [ctrl-d2-no-blocked-chat22.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/ctrl-d2-no-blocked-chat22.png) |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another
env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). How to re-run and read the result: `specs/README.md`. Verdicts: PASS ·
KNOWN (only defect-tagged checks failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 13 | `specs/j13-create-skill-in-chat.js` | 0–6 | a default chat model; **Skills Builder** (or **Elitea Builder**) and **Ask User** in chat Modules | D1 (step 3) | `12141317` `KNOWN` |

## Parity differences (by design / docs, not defects)

- **Module:** old one **Elitea Builder** (agents, pipelines, skills, project context), on by default; new build **Skills Builder** + **Project Context Builder** + **Elitea MCP Tools**, all off by default. TMS 5181/5182 (#7383) describe the unified module; not deployed on demo yet.
- **Where the skill opens:** old chip ✎ opens a side Canvas in the chat; new link opens a new browser tab (and today the wrong page, D1).
- **Question card:** old 2 questions ("1/2" paging); new 3 questions with "Question N of 3", **Back / Next / Send answer** and a free-text answer.
- **Docs drift, TMS 3366:** "Skill chip opens Canvas"; old app: the chip label itself does nothing, the ✎ icon on hover opens Canvas.

## Test data left on https://demo.elitea.ai project `<RUN_PID>`

- Skills made by the chat: `qa5-changelog-1214` (41), `Onboarding` (42), `Onboarding Assistant` (51 and the one of run 12141317), `qa5-chlog-073334` (52), `qa5-chlog-073544` (53), `qa5-chlog-073750` (54), `onboarding` (run 12141137), `qa5-chlog-091744` (58). Not deleted: D1/D2 point at 58 and 52–54.
- Chats 16, 17, 19, 20, 22–30.
- Old app (dev.elitea.ai 824): skills `qa5-changelog-writer` (14), `new-employee-onboarding` (18); chats 12–15.

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | ng-parity-round checkpoint 1 | One-journey round scaffolded by hand again (`init.sh` always writes `<feature>-j5/`). | 2 calls | tool | `init.sh … --round jN` → `_shared/scripts/init.sh` (same as j8 F1, j10 F2, j11 F2) | open |
| F2 | verify §0 session | `demo10` (named in round.env as the reused profile) was in use by the parallel round j12: my run-code navigated its browser. Switched to the idle `demo8`. | 3 calls, 1 wrong-page screenshot | gotcha | "check `npx @playwright/cli list` + tab-list for a session another round drives before reusing it" → `references/ui-gotchas.md` §Session | open |
| F3 | verify (`./pw run-code` screenshots) | `page.screenshot({path:'evidence/…'})` inside `run-code` resolves against the daemon's cwd (`skills-j8/` for `demo8`), not the round folder; a file landed in another round. | 2 calls | gotcha | "use an absolute path in `run-code` screenshots" → `references/ui-gotchas.md` | open |
| F4 | verify §2 run cap | 3 spec bugs used up the 3-attempt cap; the 4th needed `FORCE=1` (same as feedback F9 of 2026-12-01). | user turn | rule | count only same-spec retries → `harness/README.md` §Running | open (recurring) |
| F5 | file-ng-bug §Evidence | No `ffmpeg` on this Windows machine; run screenshots used instead of video frames. | 0 | tool | document `winget install ffmpeg` as a prerequisite → `file-ng-bug/SKILL.md` | open |
