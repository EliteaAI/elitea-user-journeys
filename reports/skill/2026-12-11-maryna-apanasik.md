> Published 2026-12-11 by maryna-apanasik. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/skill/`](../../evidence/skill/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-skill`.

# skills — UJ-SKILL-011 on demo.elitea.ai (2026-12-11)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project <RUN_PID>, project default model GPT-5.6-Terra) deliver the business value of the
old ELITEA skills feature (dev.elitea.ai)? Journeys and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`.
Fixtures were created over the API; **every verdict below was observed in the UI** and comes from a recorded run of the
journey's repro spec (`specs/jN-*.js`: video, a screenshot per step and a JSON result in `evidence/`).
Fixtures carry the marker line `TUNE-1011` so the UI reply proves the skill's text was applied.

QA: maryna-apanasik · started 2026-12-11 · Build: demo.elitea.ai as of 2026-12-11 (web bundle `index-C1X9R6tQ.js`, the same as 2026-12-09; predates elitea-platform `e18cf81e` / PR #3212). Code read at elitea-platform origin/main 33b880f1. Old app: dev.elitea.ai 2.0.8, project 824 · round scope: **J11 = UJ-SKILL-011 only**, browser sessions `demo10` (the `demo11` profile never got a login) / `old11`
Filed: D1 added to elitea-ng/elitea-platform#3477 (same cause, comment 2026-12-11) · D2 is known #3360 · Published: https://github.com/EliteaAI/elitea-user-journeys/pull/92

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J11 | Tune how a skill runs (UJ-SKILL-011) | **FAIL** | No. The deployed skill page has no run settings at all: no **Ignore project context** switch, and the API drops `run_settings` (D1). The skill model, reasoning and max tokens are gone by design (Test skill uses the project default model). **Test skill** opens the Try chat, but every turn fails (D2). Creating v2 works, and an agent with the skill answers with the skill's marker on its own model | `12111531` `KNOWN` · `evidence/j11-KNOWN.webm` |

Old status: DIFFERS (works; docs drift on when the model is saved, and on the 4096-token minimum) (dev.elitea.ai 2.0.8, `old/j11-*.png`).

## Evidence per journey

**J11. Tune how a skill runs.** Spec `specs/j11-run-settings.js`, run `12111531` → `KNOWN` (D1, D2 reproduced), video `evidence/j11-KNOWN.webm`, result `evidence/j11.json`
- Step 0 → skill `qa5-tune-12111531` (id 39) and agent `QA5-Tune-Agent-12111531` (id 8) over the API (`evidence/j11-0.png`).
- Step 1 → the skill page shows only General (Name, Description, Tags) and Instructions. There is no "Agent Skills spec & run settings" accordion and no **Ignore project context** switch. The editor testids are only `skill-test-button, skill-icon-button, skill-name-input, skill-description-input, skill-tags-input, skill-instructions-input` (`evidence/j11-1.png`) → D1.
- Step 2 → no model, reasoning or max-tokens control on the skill page. This is the documented new design (`menus/skills.mdx:27`, Try uses the project default model) → PASS, parity difference (`evidence/j11-2.png`).
- Steps 3–4 (switch on → Save → reload keeps it) → not reachable. Asserted as the correct result, tagged D1 (`evidence/j11-3.png`, `evidence/j11-4.png`).
- Step 5 → **Test skill** opens the chat "Try: qa5-tune-12111531" on **GPT-5.6-Terra** (project default). The reply is the error bubble *"This agent turn requires the current execution path."* (`evidence/j11-5-try-reply.png`) → D2.
- Step 6 → **New version** → "Create skill version" → `v2` → **Confirm**: v2 is created and opened (✔). Its run settings can't be checked: tagged D1 (`evidence/j11-6-v2.png`).
- Step 7 → attach the skill in the agent editor (UI) → **Chat with agent**: the reply is "Hello! / TUNE-1011" on the agent's model GPT-5.6-Terra (✔, `evidence/j11-7-agent-reply.png`). The skill has no settings in this build, so "the agent ignores the skill's settings" holds trivially. Re-check it once D1 is deployed.
- Control for D1 (`notes/ctrl-d1-api.txt`, probe skill `qa5-probe-tune` id 37, deleted afterwards):
  - `PUT /skill/…` with `run_settings.ignore_project_context: true` → 200, but `GET /skill/…` has no `run_settings`.
  - `GET /skill_export/…` gives frontmatter with only name, description and tags (no `metadata.elitea-*`).
  - The bundle is unchanged since 2026-12-09.
  - So the backend lacks run settings too: a deployment gap, not a broken switch.
- Control for D2: the same skill in an agent chat (step 7) answers with `TUNE-1011`, so the skill text is fine and only the Try chat path fails (as in the 12-01, 12-07 and 12-09 rounds).
- Attempts: 2.
  - Try 1 (12111525): FAIL with the same result. D2 wasn't tagged yet, and the step PNGs went to a stray `C:\c\…` folder (stale shared `run.sh`, F1). Archived in `evidence/attempts/`.
  - Try 2 (12111531): KNOWN with every artifact.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | **High** | **demo.elitea.ai has no skill run settings: the skill page has no "Ignore project context" switch, and the API silently drops `run_settings`.** 2/2 runs (2 fresh skills) + 1 probe. Control: `PUT` with `run_settings` → 200 but not stored, export without `elitea-*` metadata, bundle `index-C1X9R6tQ.js` unchanged since 12-09. Root cause: the build predates elitea-platform `e18cf81e` (PR #3212, 2026-12-03). On main the switch is `apps/elitea-web/src/features/skills/ui/SkillSettingsSection.tsx:118–131` (`skill-ignore-project-context-switch`) and validation is `services/elitea-main/internal/api/v2/skills/frontmatter.go:388–420`. Same cause as **elitea-ng/elitea-platform#3477** (skill packages, round j10). Impact: a skill can't leave the project context out when run on its own (old ELITEA-4176, 3825 part 5). | `./run.sh 11` (steps 1, 3, 4, 6, checks tagged D1); `evidence/j11-1.png`, `evidence/j11-KNOWN.webm`; control `notes/ctrl-d1-api.txt`; old `old/j11-8-context-off.png`, `old/j11-9-persisted.png` |
| D2 | **High** | **Known: [#3360](https://github.com/elitea-ng/elitea-platform/issues/3360) (closed 2026-12-09, fix not deployed on demo). Every turn of a "Try" chat opened by Test skill fails with "This agent turn requires the current execution path."** 2/2 runs today. Control: the same skill in an agent chat works (step 7). Impact: the skill can't be tested from its page, which is the old Test panel's job (ELITEA-4183, 3825 part 3–4). | `./run.sh 11` (step 5, check tagged D2); `evidence/j11-5-try-reply.png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another
env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). How to re-run and read the result: `specs/README.md`. Verdicts: PASS ·
KNOWN (only defect-tagged checks failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 11 | `specs/j11-run-settings.js` | 0–7 | a default chat model | D1 (steps 1, 3, 4, 6), D2 (step 5) | `12111531` `KNOWN` |

## Parity differences (by design / docs, not defects)

- **Skill model, reasoning, max tokens, Auto:** gone from the skill.
  - Old: the Test panel model chip and ⚙ Model settings are saved to the version (`old/j11-4-models.png`, `old/j11-5-settings.png`).
  - New: Test skill "opens a chat on your default model with the saved skill pinned" (`SkillTryButton.tsx:24–33`, new docs `menus/skills.mdx:27`).
  - The new backend still accepts `run_settings.llm_settings` and exports it as `metadata.elitea-model` etc. (`frontmatter.go:54–68`) on main, but the UI never writes it.
  - TMS 4174, 4175, 4178, 4183, 4185–4190 don't apply to the new app as written.
- **Project context switch inverted:** old checkbox **Include project context** (checked = on) vs new switch **Ignore project context** (on = context left out), on main (not deployed).
- **Docs drift, old docs:** they say the model "saves … directly to the Skill version". Observed: the chip change enables **Save**, and the API shows `run_settings: null` until Save (`old/j11-6-applied.png`).
- **Docs drift, old docs:** they say nothing about the 4096-token minimum for reasoning models ("Minimum 4096 tokens required for reasoning models", `old/j11-5-settings.png`).
- **Docs drift, new docs:** `menus/skills.mdx` says nothing about run settings or "Ignore project context" (main 33b880f1).

## Corrected along the way

- Max tokens in the old walk: 2000 (TMS 3825 test data) → 5000, because the old app refuses < 4096 for a reasoning model.

## Test data left on https://demo.elitea.ai project <RUN_PID>

- Skills 37, 38, 39 and agents 7, 8: **deleted**.
- Left: Try chats "Try: qa5-probe-tune", "Try: qa5-tune-12111525", "Try: qa5-tune-12111531" and the two agent chats `QA5-Tune-Agent-1211152x`.
- Old app (dev.elitea.ai 824): skill `qa5-tune-12111501` (id 12, versions 15/16), agent `qa5-tune-agent-12111501` (id 3), 2 chats.

D1 → comment on elitea-ng/elitea-platform#3477 (same root cause). D2 → known #3360. Nothing new filed.

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | verify §2 run (harness `run.sh`) | Shared `_shared/harness/run.sh` set `OUT="$PWD"` (a Git-Bash `/c/…` path), so on Windows every step PNG went to `C:\c\…` and `shot()` swallowed it. Round j10 hit the same thing (its F1) and fixed only its own copy. | 1 extra spec run, 6 calls | tool | `OUT="$(pwd -W 2>/dev/null \|\| pwd)"` → `_shared/harness/run.sh` (fixed in this round's copy only; the shared-skill change was reverted at the user's request) | open |
| F2 | ng-parity-round checkpoint 1 | `init.sh` always scaffolds `<feature>-j5/`, so a one-journey round (j8, j10, j11) is scaffolded by hand (copy tooling + templates, set `PW_SESSION`). | 2 calls | tool | `init.sh <feature> [pid] [base] [--round jN]` → `_shared/scripts/init.sh` | open |
| F3 | verify §0 health | The fresh persistent session `demo11` stayed on the Keycloak page; the logged-in `demo10` profile was reused. A new session name means a new profile that needs its own login. | 4 calls, user wait | gotcha | "reuse a logged-in PW_SESSION profile when starting a round; a new name = new login" → `references/ui-gotchas.md` §Session | open |
