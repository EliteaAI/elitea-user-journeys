> Published 2026-12-07 by maryna-apanasik. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/skill/`](../../evidence/skill/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-skill`.

# skills — top-5 user journeys on demo.elitea.ai (2026-12-07)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project <RUN_PID>, model …) deliver the business value of the
old ELITEA skills feature (dev.elitea.ai)? Journeys and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`.
Fixtures were created over the API; **every verdict below was observed in the UI** and comes from a recorded run of the
journey's repro spec (`specs/jN-*.js`: video, a screenshot per step and a JSON result in `evidence/`).
Fixtures carry a unique marker line (`Ref: …`) so the UI reply proves which text the product applied.

QA: maryna-apanasik · started 2026-12-07 · Build: demo.elitea.ai as of 2026-12-07 · round scope: **J6 = UJ-SKILL-006 only**
Filed: not yet

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J6 | Run a Catalog skill and keep talking (UJ-SKILL-006) | **FAIL** | No: the skill is found, its listing opens and **Try it** opens a chat with it pinned, but every turn in that chat is refused (D1), so the user never gets the skill's answer, a follow-up or a kept thread; the own listing is also marked Untrusted (D2) | `12071915` `KNOWN` · `evidence/j6-KNOWN.webm` |

Old status: WORKS (dev.elitea.ai 2.0.8, `old/j6-*.png`).

## Evidence per journey

**J6. Run a Catalog skill and keep talking** — spec `specs/j6-catalog-run.js`, run `12071915` → `KNOWN` (D1, D2 reproduced), video `evidence/j6-KNOWN.webm`, result `evidence/j6.json`
- Step 0 → skill `qa5-reviewer-12071915` (id 21) published as `qa5-pub-12071915` (version 25) through the UI publish dialog (`evidence/j6-0.png`).
- Step 1 → Marketplace, Kind = Skills, search by name: exactly one card, with **Try it** (`evidence/j6-1.png`).
- Step 2 → listing `/marketplace/skills/14` shows the instructions (with the seal line) and **Try it** (`evidence/j6-2.png`).
- Step 3 → chat 6 `Try: qa5-reviewer-12071915` opens with an empty thread on GPT-5.6-Terra (`evidence/j6-3.png`).
- Step 4 → side panel **Skills (1)**: "qa5-reviewer-12071915 · Marketplace · qa5-pub-12071915 · Pinned by you · **Untrusted**" (`evidence/j6-4-skills.png`) → D2.
- Steps 5–6 → every reply is the error bubble *"This agent turn requires the current execution path."* (`evidence/j6-5-reply.png`, `evidence/j6-6-reply.png`) → D1.
- Step 7 → the model switch itself works (GPT-5.6-Terra → Claude Haiku 5.5, `evidence/j6-7.png`), the reply is the same error → D1.
- Step 8 → after a reload the thread is empty (not even the user's messages), the chat stays in the list (`evidence/j6-8.png`) → D1.
- Step 9 → hover → **More for …** → **Delete…** → "This can't be undone." → **Delete**: the chat is gone (`evidence/j6-9-confirm.png`, `evidence/j6-9.png`).
- Control `ctrl-j6-tilde` (run 12071726) → **PASS**: the same skill picked with `~` in an ordinary model chat answers with `Seal: SK6-…` and the function name (`evidence/ctrl-j6-tilde-1-reply.png`, `evidence/ctrl-j6-tilde-PASS.webm`) → the skill and the model work; the **Try** conversation is the fault (D1).
- Attempts: 4. try 1 (12071659) FAIL: step 4 looked for the skills region without opening the side panel, step 9 menu locator wrong; try 2 (12071728) FAIL: `answer` helper missing in the spec (F11); try 3 (12071732) FAIL: open side panel hid the model chip at step 7 (F10); D1 reproduced in all three. Try 4 (12071915, `FORCE=1` with the user's yes) KNOWN. Tries 1–3 archived in `evidence/attempts/`.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | **High** | **Every turn in a Marketplace "Try it" chat fails with "This agent turn requires the current execution path."** 4/4 runs on 4 fresh fixtures today + round 12-01 (its D2). Control: the same skill via `~` in a model chat answers correctly (PASS). Root cause: `apps/elitea-web/src/pages/marketplace/useTrySkill.ts` adds the model participant with `entity_name: ChatParticipantType.Models` = `'llm'` (`shared/lib/chat.ts:16`); the execution-path check `services/elitea-main/internal/db/queries/agent_chat.sql:1936` accepts only `user`/`dummy`/`toolkit`/`application`, so `internal/api/v2/agentexecution/route.go:963` refuses the turn. Failed turns are not stored, so a reload shows an empty thread. Docs promise "the first message just works" [ng docs menus/skills.mdx:27]. Impact: the catalog's Try path — the main way to use someone else's skill — gives no answer at all. | `./run.sh 6` (steps 5–8, checks tagged D1); `evidence/j6-5-reply.png`, `evidence/j6-8.png`, `evidence/j6-KNOWN.webm`; control `evidence/ctrl-j6-tilde-1-reply.png` |
| D2 | Medium | **A skill published from the user's own project is pinned in its Try chat with an "Untrusted" badge.** 2/2 runs where step 4 read the panel (12071732, 12071915). Docs: "A skill you made yourself, imported, or published from your project is never untrusted" [ng docs menus/skills.mdx:80]; an untrusted skill reaches the model as quoted data, so even after D1 is fixed the skill's instructions might not be applied. Probable cause: Try pins the Marketplace listing, and every listing pin is untrusted (see Evidence). | `./run.sh 6` (step 4, check tagged D2); `evidence/j6-4-skills.png`; control `./run.sh ctrl-d2-project-pin` (run 12081652 PASS): a project skill pinned with **Pin to this conversation** has no badge, `evidence/ctrl-d2-project-pin-3-skills.png`. Cause: `services/elitea-main/internal/infra/db/repos/conversation_skills.go:92-95` marks every listing pin untrusted without comparing its publisher with the current project |
| D3 | Low | **A skill with a short description saves fine but cannot be published: "Description is too short (min 50 chars)".** Found by the QA reproducing D2 by hand (2026-12-07). The editor's Description field (General › **Description \***) only checks "not empty, ≤ 512" (`apps/elitea-web/src/features/skills/lib/skillValidation.ts:24`) and shows "N characters left"; the publish validator demands ≥ 50 chars and an action verb (`services/elitea-main/internal/api/v2/skillpublish/validate.go:37`, `:95-99`) as a Critical issue that blocks the publish. No hint of the minimum in the editor or the docs [ng docs menus/skills.mdx:16], so the user learns it only at the last step. Recoverable: lengthen the description and publish again. The J6 fixture passed because its API description is ~100 chars. | `./run.sh ctrl-d3-short-desc` (run 12081100 `KNOWN`, step 1 check tagged D3); editor `evidence/ctrl-d3-short-desc-1.png`, refusal "Blocking issues · Description is too short (min 50 chars) — Expand description (currently 13 chars)" with Publish disabled `evidence/ctrl-d3-short-desc-2-refused.png`, video `evidence/ctrl-d3-short-desc-KNOWN.webm`; the QA's manual publish attempt |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another
env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). How to re-run and read the result: `specs/README.md`. Verdicts: PASS ·
KNOWN (only defect-tagged checks failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 6 | `specs/j6-catalog-run.js` | 0–9 | create/publish/unpublish skills, ≥2 chat models | D2 (step 4), D1 (steps 5–8) | `12071915` `KNOWN` |
| ctrl | `specs/ctrl-j6-tilde.js` | 0–1 | chat model | — | `12071726` `PASS` |
| ctrl | `specs/ctrl-d2-project-pin.js` | 0–3 | chat model | — (control for D2: a pinned project skill has no Untrusted badge) | `12081652` `PASS` |
| ctrl | `specs/ctrl-d3-short-desc.js` | 0–2 | create skills, open the Publish dialog (nothing gets published) | D3 (step 1) | `12081100` `KNOWN` |

## Parity differences (by design / docs, not defects)

- Old **Run** (Catalog card / details) → new **Try it** (Marketplace card / listing); the chat is `Try: <skill>` instead of `Run <skill>`.
- Old: the skill is the chat's participant (`<skill> | Catalog | v1.0`) with its own model in the participant's settings. New: the chat is a model chat with the skill **pinned** ("Applied to every reply here, whichever agent or model answers"); the model is switched for the whole chat in the composer.
- Old Run chat greets the user ("Hello, <name>!"), although TMS ELITEA-4633 says it must not; new Try chat opens empty.
- Old delete confirm "It can't be restored." → new "This can't be undone."; in both the chat leaves the list.

## Corrected along the way

- Step 4 expectation: old "Skills popover with one participant row" → new "side panel **Skills (n)** shows the skill as pinned" (the NG chat has no skill participant).
- Step 7: old sets the *skill's* model in its settings → new switches the *chat's* model; the expected result (the next reply comes from the chosen model with the skill's format) is unchanged.

## Test data left on https://demo.elitea.ai project <RUN_PID>

- None. Each run's cleanup unpublished and deleted its skill and deleted its chat; after the last run the project has no conversations and no `qa5-reviewer-*` skill (skill 21 → 404). Listing ids 10–14 belonged to those skills (unpublished in cleanup).

Nothing filed. Tracker for elitea-ng defects: *ask the user*.

## Skill feedback

Add a row **when the friction happens**, in any phase, not from memory at the end. Rows survive context compaction
here. At round close, `feedback.py collect` copies them to the team's `FEEDBACK.md`.

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | investigate §2 | TMS `index.json` is stale (2026-11-25): 68 newer skill cases (files/packages, invocation keys, page layout) are missing from it, so an index-only gap analysis undercounts | 3 calls | gotcha | read case front matter from `tests/**` when the index is older than the latest commit (`../skills-gap/tms_gap_files.py`) → `_shared/references/sources-map.md` | open |
| F2 | init | `init.sh` always writes `demo-elitea/<feature>-j5/`; a second round of the same feature overwrites the first one's JOURNEYS/REPORT, so the published 12-04 round had to be renamed by hand (`skills-j5-uj009-2026-12-04/`) | 1 call | tool | take an optional round name / journey id (`init.sh skills --round uj006`) or refuse when the folder holds a published round → `_shared/scripts/init.sh` | open |
| F3 | journeys §3 | Old publish wizard on dev: Continue silently returns to step 1; the console shows `publish_skill_validate` 400 *"AI validation failed: User token not found. Please create user_token"*. Publishing to dev's shared Catalog is out of bounds anyway (rule 8, as 005), so walk with an already published Catalog skill (`code-reviewer`, project 1, answer format Summary/Issues/Suggestions = a built-in marker) | 6 calls | gotcha | → `_shared/references/old-app-exploration.md` | open |
| F4 | journeys §3 | Old app: a project skill whose description matches the request answered in a catalog **Run** chat instead of the catalog skill (`old/j6-4-reply.png`); a fresh fixture skill in your project can hijack any chat by auto-invocation | 3 calls | gotcha | delete or don't seed project skills with generic descriptions before walking chat journeys → `_shared/references/old-app-exploration.md` | open |
| F5 | journeys §3 | Old chat: the composer model chip ("Switch to model") makes the *model* the active participant; a skill participant's model is set in its own settings (gear on the row in the Skills popover, visible only on hover → click by coordinates) | 3 calls | gotcha | → `_shared/references/old-app-exploration.md` | open |
| F6 | verify §2 | **Windows/Git Bash:** `run.sh` sets `OUT="$PWD"` = `/c/<home>/…`; Node resolves it as `C:\c\<home>\…`, so every PNG landed in `C:\c\<home>\…\evidence\` and `evidence/` held only the JSON and video | 3 calls | tool | `OUT="$(pwd -W 2>/dev/null \|\| pwd)"` (applied in this round's copy) → `_shared/harness/run.sh` | open |
| F7 | verify §2 | An error reply never gets `answer-text-item`, so `waitReply()` waits the full timeout on every D-turn (3×150 s); the spec stops on the error text instead (known as F19 in the artifacts round) | 1 run (~8 min) | tool | add `waitAnswer(errRx)` to `_ng.js` that returns on done **or** an error bubble → `_shared/harness/lib/_ng.js` | open |
| F8 | verify §1 | NG chat: pinned skills sit in the side panel (header **Show side panel** → region "Skills (n)"); a sidebar chat item is a *button* "<name> Finished" whose hover button is **More for <name>** → **Delete…** → dialog "This can't be undone. Delete <name>?" | 4 calls | gotcha | → `_shared/references/ui-gotchas.md` | open |
| F9 | verify §2 | `chatId()` right after `send()` is null in a new model chat: the URL gets the conversation id only after the first reply; the control's cleanup missed its chat | 1 call | gotcha | read `chatId()` after the reply → `_shared/harness/README.md` | open |
| F10 | verify §2 | NG chat: with the side panel open the composer narrows and its model chip (`model-selector-button`) is hidden, so a model switch times out (run 12071732 step 7, `evidence/attempts/`) | 1 run | gotcha | close the side panel after reading it → `_shared/references/ui-gotchas.md` | open |
| F12 | publish | `publish.py` dry-run of a one-journey round: `write_specs` rmtree's `specs/<area>/` and rebuilds it from the round folder only, so the published specs of UJ-SKILL-001…005, 009 and `ctrl-j3-v2-pinned-api.js` (other rounds, other QAs) would be **deleted**; it also rewrites `evidence/artifact/UJ-ARTIFACT-004.md` (another area). Also: `AREA=skill   # comment` in `round.env` went into the branch name | 2 calls, others' specs at risk | tool | keep `specs/<area>/journeys/*` and `controls/*` of journeys not in this round; strip inline comments in `round.env` → `_shared/scripts/publish.py` | open |
| F11 | verify §2 | A python `str.replace` anchor that did not match (a lost space) silently inserted nothing; the run died with `ReferenceError: answer is not defined` at step 5 | 1 run | tool | `run.sh check` could flag identifiers used but never defined in a spec (a `node --check` misses them) → `_shared/harness/run.sh` | open |

- **Write a row for:** a step that cost ≥3 extra calls, a retry, a wrong expectation, a missing source or tool, a payload
  found by trial, a UI trap, or a rule that was unclear, wrong or ignored. No friction at all → one row
  `| F1 | — | none | | | | applied |`.
- **Cost:** extra calls / minutes / what it put at risk (e.g. "6 calls", "J4 not observed", "false FAIL avoided by the control").
- **Type:** `fact`, `gotcha`, `payload`, `mapping` (a `sources.py` keyword), `rule`, `budget`, `tool`.
- **Status:**
  - `applied`: already added during this round. Only `fact`/`gotcha`/`payload`/`mapping` get applied directly, as a line
    in the named reference file stamped `(✔ <date> maryna-apanasik)`.
  - `open`: a proposal. `rule`/`budget`/`tool` changes are not edited into SKILL.md during a round.
