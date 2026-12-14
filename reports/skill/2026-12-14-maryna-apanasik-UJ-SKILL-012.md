> Published 2026-12-14 by maryna-apanasik. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/skill/`](../../evidence/skill/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-skill`.

# skills — UJ-SKILL-012 on demo.elitea.ai (2026-12-14)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project <RUN_PID>, project default model GPT-5.6-Terra) deliver the business value of the
old ELITEA skills feature (dev.elitea.ai)? Journeys and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`.
Fixtures were created over the API; **every verdict below was observed in the UI** and comes from a recorded run of the
journey's repro spec (`specs/jN-*.js`: video, a screenshot per step and a JSON result in `evidence/`).
Fixtures carry the marker lines `DEPLOY-1012`, `STYLE-1012`, `GREET-1012` so the UI reply proves which skill ran.

QA: maryna-apanasik · started 2026-12-14 · Build: demo.elitea.ai as of 2026-12-14 (web bundle `index-C1X9R6tQ.js`, the same as 2026-12-09 and 12-11; predates elitea-platform `e18cf81e` / PR #3212). Code read at elitea-platform origin/main 7865d178. Old app: dev.elitea.ai, project 824 (has R-2.0.9: elitea_issues#7184, #7508) · round scope: **J12 = UJ-SKILL-012 only**, browser sessions `demo10` / `old12`
Filed: D1 added to elitea-ng/elitea-platform#3477 (same cause, comment 2026-12-14) · Nothing new filed

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J12 | Decide who may invoke a skill (UJ-SKILL-012) | **FAIL** | No. The deployed build has none of the invocation keys (D1): no settings accordion, the API drops `frontmatter_json`, an import with `disable-model-invocation: "yes"` is accepted, the `~` list offers the model-only skill and shows no hint, and the agent starts the manual-only deploy skill on its own. What doesn't depend on the keys works: `~deploy` runs the skill, and the agent applies the style skill from intent | `12141127` `KNOWN` · `evidence/j12-KNOWN.webm` |

Old status: WORKS (every step matches ELITEA-5324/5325/5327/5275; old docs silent about the keys) (dev.elitea.ai, `old/j12-*.png`).

## Evidence per journey

**J12. Decide who may invoke a skill.** Spec `specs/j12-invocation-keys.js`, run `12141127` → `KNOWN` (D1 reproduced), video `evidence/j12-KNOWN.webm`, result `evidence/j12.json`
- Step 0 → skills `qa5-deploy-12141127` (47), `qa5-style-12141127` (48), `qa5-greet-12141127` (49), each seeded with its key in `versions[0].frontmatter_json`, and agent `QA5-Invoke-Agent-12141127` (10) over the API; the 3 skills attached in the agent editor, counter shows 3 (✔, `evidence/j12-0-attached.png`).
- Step 1 → the deploy skill page has no "Agent Skills spec & run settings" accordion, so no **Disable model auto-invocation** / **User invocable** switches (`evidence/j12-1-keys.png`) → D1.
- Step 2 → Skills → **Import** `qa5-badkey-12141127.md` with `disable-model-invocation: "yes"`: no error, the skill is listed (`evidence/j12-2-invalid.png`) → D1. Old app: *Field "disable-model-invocation" must be true or false* (`old/j12-2-invalid.png`).
- Step 3 → agent chat, `~qa5-`: deploy and greet are offered (✔), but so is the model-only style skill, and greet shows no `[name]` (`evidence/j12-3-tilde.png`) → D1. The list heading is "SKILL AVAILABLE TOOLS · Project skills" with **Pin to this conversation** per row.
- Step 4 → "Use the qa5-deploy-12141127 skill now." → reply *"STYLE-1012 DEPLOY-1012 Which environment should I deploy to?"*: the agent ran the manual-only skill itself (`evidence/j12-4-no-tilde.png`) → D1. Old app: `load_skill` refused, *"Please send `~qa5-deploy-…` to start it."* (`old/j12-4-no-tilde.png`).
- Step 5 → `~qa5-deploy…` → "go" → reply contains `DEPLOY-1012` (✔, `evidence/j12-5-tilde-run.png`).
- Step 6 → "Answer in our house style: what is 2+2?" → reply starts with `STYLE-1012` (✔, `evidence/j12-6-style.png`). It passes trivially on this build: with the keys dropped the style skill is an ordinary skill.
- Step 7 → New chat → `~` → greet: the composer placeholder is empty, no `[name]` (`evidence/j12-7-placeholder.png`) → D1. Old: `~qa5-greet-12141110 [name]` (`old/j12-7-placeholder.png`).
- Control for D1 (`notes/ctrl-d1-api.txt`): `GET /skill/…` of the seeded deploy skill and of the imported bad-key skill returns versions without `frontmatter_json`/`meta` (keys dropped on write), and the bundle is unchanged since 2026-12-09 → the build predates PR #3212: a deployment gap, as in J10 D1 / J11 D1.
- Attempts: 2.
  - Try 1 (12141123): KNOWN with the same checks; the step-3 screenshot showed the `~` list scrolled to other project skills. Archived in `evidence/attempts/run1-12141123/`.
  - Try 2 (12141127): step 3 types `~qa5-` so the list shows the journey's skills. KNOWN with every artifact.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | **High** | **demo.elitea.ai has no skill invocation keys: no settings accordion, `frontmatter_json` silently dropped, no validation, so `~` and the agent ignore `disable-model-invocation`, `user-invocable` and `argument-hint`.** 2/2 runs (2 fresh fixture sets). Control: API read shows no frontmatter on the seeded and on the imported skill; bundle `index-C1X9R6tQ.js` unchanged since 12-09. Root cause: the build predates elitea-platform `e18cf81e` (PR #3212, 2026-12-03); on main the switches are `apps/elitea-web/src/features/skills/ui/SkillSettingsSection.tsx:85–142`, validation `services/elitea-main/internal/api/v2/skills/frontmatter.go:349–353`, catalogue filter `agentexecution/project_skills.go:469`. Same cause as **elitea-ng/elitea-platform#3477** (J10 D1, J11 D1). Impact: a deploy-type skill can start on the model's guess (step 4); old ELITEA-5324/5325/5327/5275. | `./run.sh 12` (steps 1, 2, 3, 4, 7, checks tagged D1); `evidence/j12-4-no-tilde.png`, `evidence/j12-KNOWN.webm`; control `notes/ctrl-d1-api.txt`; old `old/j12-2-invalid.png`, `old/j12-3-tilde.png`, `old/j12-4-no-tilde.png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another
env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). How to re-run and read the result: `specs/README.md`. Verdicts: PASS ·
KNOWN (only defect-tagged checks failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 12 | `specs/j12-invocation-keys.js` | 0–7 | a default chat model | D1 (steps 1, 2, 3, 4, 7) | `12141127` `KNOWN` |

## Parity differences (by design / docs, not defects)

- **Where the keys are set:** old = lines in the SKILL.md header (Instructions → Edit mode); new = switches and a text
  field in the "Agent Skills spec & run settings" accordion (main, not deployed). Step 2 therefore uses **Import** of a
  `.md` file as the user path to an invalid value in the new app.
- **Risk to re-check after D1 is deployed (code read, main 7865d178, not observed):** the web chat `~` hook
  `apps/elitea-web/src/features/chat-input/lib/hooks/useChatSkillMention.ts` reads neither `user_invocable` nor
  `argument_hint`, and no participant refusal like the old *Skill "X" can only be started by you…* exists in the web
  or main code. Steps 3 (style hidden, hint) and 7 may still fail on a #3212 build; then they become new defects.
- **Docs drift, old docs:** `menus/skills.mdx` (origin/mintlify) doesn't mention the three keys. New docs don't either.

## Corrected along the way

- Step 3 filter `~` → `~qa5-` (evidence only, the checks are unchanged).

## Test data left on https://demo.elitea.ai project <RUN_PID>

- Skills 43–50 and agents 9, 10 (both runs, incl. the imported `qa5-badkey-*`): **deleted**.
- Left: the agent chats `QA5-Invoke-Agent-1214112x` and two new chats with `~qa5-greet-*`.
- Old app (dev.elitea.ai 824): skills `qa5-deploy-12141110` (15), `qa5-style-12141110` (16), `qa5-greet-12141110` (17), agent `qa5-invoke-agent-12141110` (4), Test Agent chat, 1 new chat. Probes (old 13, demo 40) deleted.

D1 → same root cause as elitea-ng/elitea-platform#3477 (a comment there, like J11). Nothing new filed.

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | ng-parity-round checkpoint 1 | `init.sh` always scaffolds `<feature>-j5/`; the one-journey round j12 was scaffolded by hand from j11 (4th time: j8, j10, j11, j12). | 2 calls | tool | `init.sh <feature> [pid] [base] [--round jN]` → `_shared/scripts/init.sh` | open |
| F2 | journeys §3 old walk | Old app: the "New GPT Models" and "ELITEA Tips Advent" toasts and the budget warning cover the chat input and swallow clicks (also in j11). A loop that clicks `close` / `Got it` / `Dismiss budget warning` until none is left fixed it (`notes/dismiss.sh`). | 6 calls | tool | `old-dismiss.sh` (or `opw dismiss`) next to `opw` → `_shared/scripts/` | open |
| F3 | verify §2 evidence | The new `~` list holds all project skills and scrolls; a bare `~` screenshot didn't show the journey's skills. Typing `~<prefix>` filters it. | 1 extra run | gotcha | "filter the `~` list with the fixture prefix before the screenshot" → `references/ui-gotchas.md` | open |
