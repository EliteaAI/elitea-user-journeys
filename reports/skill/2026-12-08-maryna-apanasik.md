> Published 2026-12-08 by maryna-apanasik. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/skill/`](../../evidence/skill/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-skill`.

# skills — top-5 user journeys on demo.elitea.ai (2026-12-08)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project 33, model GPT-5.6-Terra) deliver the business value of the
old ELITEA skills feature (dev.elitea.ai)? Journeys and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`.
Fixtures were created over the API; **every verdict below was observed in the UI** and comes from a recorded run of the
journey's repro spec (`specs/jN-*.js`: video, a screenshot per step and a JSON result in `evidence/`).
Fixtures carry a unique marker line (`Seal: HIST-BASE-<run>`) and a tag in the question (`qa5Ask1-<run>`), so the UI reply proves which text the product applied.

QA: maryna-apanasik · started 2026-12-08 · Build: demo.elitea.ai as of 2026-12-09 (elitea-platform main 027bc175) · round scope: **J7 = UJ-SKILL-007 only**
Filed: D1 → evidence comment on elitea-ng/elitea-platform#3360 (2026-12-09, https://github.com/elitea-ng/elitea-platform/issues/3360#issuecomment-7553587692); no new issue

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J7 | Look back at what a skill did (UJ-SKILL-007) | **FAIL** | No. NG has no Run History and no per-run analytics by design: a skill run is an ordinary `Try:` chat. That chat is listed in **Chats**, search finds it, and it reopens. But every turn in it is refused (D1), and a failed turn is not stored. The reopened chat is therefore empty and cannot be continued, so there is nothing to look back at. Workaround: pick the skill with `~` in a model chat (control PASS) | `12091215` `KNOWN` · `evidence/j7-KNOWN.webm` |

Old status: WORKS (dev.elitea.ai 2.0.8, `old/j7-*.png`).

## Evidence per journey

**J7. Look back at what a skill did** — spec `specs/j7-look-back.js`, run `12091215` → `KNOWN` (D1 reproduced), video `evidence/j7-KNOWN.webm`, result `evidence/j7.json`
- Step 0 → skill `qa5-hist-12091215` (id 30, base 34) is created over the API. Its editor opens (`evidence/j7-0.png`).
- Step 1 → editor header: New version, Discard, Save, **Test skill**, Publish, … with no Run History control. Row actions: **Try**, Export, Delete, Drag, Pin, Move, with no history action (`evidence/j7-1-row-actions.png`). The old route `/skills/all/<id>/history` shows "Failed to load this skill." (`evidence/j7-1-history-route.png`). → parity P1.
- Step 2 → **Test skill** opens chat 10 `Try: qa5-hist-12091215` on GPT-5.6-Terra. The reply is the error bubble *"This agent turn requires the current execution path."* (`evidence/j7-2-reply.png`) → D1.
- Step 3 → no run list, Status/Version filter or run columns (`evidence/j7-3.png`) → parity P2. Nearest equivalent: **Search chats** finds `Try: qa5-hist-12091215` (`evidence/j7-3-search.png`).
- Step 4 → the Chats list has `Try: qa5-hist-12091215` under Today (`evidence/j7-4-list.png`).
- Step 5 → the chat reopens from the list with only the greeting "Hello, Maryna! What can I do for you today?". The question and the reply are gone (`evidence/j7-5-reopened.png`) → D1 (failed turns are not stored).
- Step 6 → the follow-up gets the same error (`evidence/j7-6-reply.png`) → D1.
- Step 7 → the chat menu has Open, Pin, Rename, Move to folder…, Duplicate, Fork, Save as team…, Export, Playback, Share by link, Copy Link, Archive, Delete…, with no Analytics action. The only tab is **Conversation** (`evidence/j7-7-chat-menu.png`) → parity P3.
- Step 8 → no per-run Export to Excel → parity P3. Project Analytics shows no **Export to Excel** either, although the NG docs promise it (`evidence/j7-8-analytics.png`) → docs drift P5.
- Step 9 → Analytics tabs: Overview, Costs, Tokens, Agents, Tools, Users, Health, Guide. There is no **Skills** tab. Control: the **Agents** tab opens (`evidence/j7-9-agents-tab.png`) → parity P4.
- Step 10 → the Costs tab has no per-skill row: "Not available on this deployment — No model called in this window has a price in the model catalogue" (`evidence/j7-10.png`) → parity P4.
- Step 11 → hover → **More for …** → **Delete…** → **Delete**: the chat is gone (`evidence/j7-11.png`).
- Control `ctrl-j7-tilde` (run 12091214) → **PASS**. The same skill picked with `~` in an ordinary model chat answers with `qa5Ask1-…` and `Seal: HIST-BASE-…` (`evidence/ctrl-j7-tilde-1-reply.png`, `evidence/ctrl-j7-tilde-PASS.webm`). So the skill and the model work, and the **Try** conversation is at fault (D1).
- Attempts: 3. Try 1 (12091159) FAIL: no step screenshots (harness wrote them to `C:\c\…`, F5) and a wrong row-menu locator (F6). Try 2 (12091206) FAIL: wrong row locator, and the Costs control expected a $ figure. D1 reproduced, the control was run, and the checks were tagged D1. Try 3 (12091215) KNOWN. Tries 1–2 are archived in `evidence/attempts/`.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | **High** | **Known: [#3360](https://github.com/elitea-ng/elitea-platform/issues/3360) (open). Every turn in a "Try" chat fails with "This agent turn requires the current execution path."** #3360 reports it from the Marketplace card. J7 shows the same failure from the skill editor's **Test skill** button, the only NG way to run a project skill. Repro 3/3 runs today on 3 fresh fixtures, plus J6 4/4 (2026-12-07). Control: the same skill via `~` in a model chat answers correctly (PASS). Root cause, unchanged at main 027bc175: the editor (`apps/elitea-web/src/pages/skills/SkillTryButton.tsx:21`, `pages/skills/lib/useSkillChatActions.tsx:25`) and the Marketplace share `pages/marketplace/useTrySkill.ts`. That hook adds the model participant with `entity_name: ChatParticipantType.Models` = `'llm'` (`useTrySkill.ts:50`). The execution-path check `services/elitea-main/internal/db/queries/agent_chat.sql:1936` accepts only `user`/`dummy`/`toolkit`/`application`. A failed turn is not stored, so the reopened chat is empty. The docs promise "the first message just works" and a chat that "keeps its history" [ng docs menus/skills.mdx:27]. Impact: the NG replacement for Run History (look back at the Try chat) has nothing to show. | `./run.sh 7` (steps 2, 5, 6, checks tagged D1); `evidence/j7-2-reply.png`, `evidence/j7-5-reopened.png`, `evidence/j7-6-reply.png`, `evidence/j7-KNOWN.webm`; control `evidence/ctrl-j7-tilde-1-reply.png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder. Log in to the `PW_SESSION` browser session first. For another
env, set `RUN_BASE=… RUN_PID=… RUN_SESSION=…`. How to re-run and read the result: `specs/README.md`. Verdicts: PASS ·
KNOWN (only defect-tagged checks failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 7 | `specs/j7-look-back.js` | 0–11 | default chat model; may create skills | D1 (steps 2, 5, 6) | `12091215` `KNOWN` |
| ctrl | `specs/ctrl-j7-tilde.js` | 0–1 | chat model | — (control for D1: the same skill via `~` answers) | `12091214` `PASS` |

## Parity differences (by design / docs, not defects)

- **P1 Run History (by design).** Old: Test panel **view run history** → `/skills/all/:id/history` with one row per run
  (`old/j7-1-history.png`). New: no history control on the skill and no route. "A skill is text that an agent or a
  model loads, so it is tried in a chat, not run on its own" [ng docs menus/skills.mdx:27]. Decision: ng issue #2110,
  ADR-0051 Amendment 1, built by #2174. The NG equivalent is the `Try: <skill>` chat in **Chats**. Old bookmarks
  `/skills/all/<id>/history` show "Failed to load this skill." (`evidence/j7-1-history-route.png`).
- **P2 Run filters and sort (by design, follows P1).** Old: Status (All / Running / Success / Failed) and Version
  (All / base / v2) filters, five sortable columns Date / Event / Status / Version / Duration (`old/j7-2-sort.png`,
  `old/j7-3-failed.png`, `old/j7-4-v2.png`). New: only the chat-list search by name.
- **P3 Per-run analytics, per-run Excel, run Share link and Restore chat (by design, follows P1).** Old: row
  **Run actions** → Share link / Delete / Restore chat / Analytics. Analytics shows `Run · Version · Model`, Costs /
  Tokens / Health and **Export to Excel** (`old/j7-5-menu.png`, `old/j7-6-analytics.png`, `old/j7-7-export.png`). New:
  the chat menu has Share by link / Copy Link / Export / Playback but no analytics. Cost and tokens are only in project
  Analytics.
- **P4 Analytics → Skills tab and Skill details (not ported; no decision found).** Old: tab **Skills** with KPIs
  SKILL RUNS / SKILLS USED / AGENT & CHAT USES / SKILL RUN COST, Skill Activity, and Skill details with Versions and
  Recent Runs (`old/j7-8-skills-tab.png`, `old/j7-9-skill-detail.png`). New: no Skills tab, no `analytics_skills`
  endpoint, and the docs list 7 tabs without Skills [ng docs menus/settings/analytics-and-usage.mdx:16-24]. No ADR or
  issue says "drop". Question for the owners (not a bug): is per-skill usage planned?
- **P5 Docs drift: project Analytics "Export to Excel".** New docs: "Select **Export to Excel** to download all tabs for
  the selected range as a single workbook" [ng docs menus/settings/analytics-and-usage.mdx:26, added in 4f7c5dd2]. New
  UI: no such button on any tab (`evidence/j7-8-analytics.png`). New code: no export in `features/analytics`.

## Corrected along the way

- Step 1: JOURNEYS.md expected a row ⋮ menu (Try it, Use in a chat, Export, Delete), as in
  `features/skills/ui/SkillRowMenu.tsx`. The skills list on demo shows the actions inline on hover: **Try**, Export,
  Delete, Drag, Pin, Move. The expectation (no history action) is unchanged; only the locator changed.
- Step 8: the "nearest equivalent" (project Analytics **Export to Excel**) was an `expect` and is now an `info` → P5,
  because it is docs drift outside the journey's goal.
- Step 10: the control expected a $ figure on Costs. On demo, Costs shows "Not available on this deployment" (no
  model price). The control now accepts either the figures or that notice.

## Test data left on https://demo.elitea.ai project 33

- None. Each run deleted its skill (`qa5-hist-12091159`, `-12091206`, `-12091215`, `ctrl` `-12091214`) and its chat
  (checked over the API after the last run).
- Old app (dev.elitea.ai project 824): skill `qa5-hist-12091108` (id 7, base + v2, 4 runs) is kept as Run History
  evidence.

No new issue filed. Tracker: elitea-ng/elitea-platform only. D1 already exists as #3360, so the J7 evidence (control,
failure, v1 reference, video) was added as a comment on it (file-ng-bug rule 11, 2026-12-09):
https://github.com/elitea-ng/elitea-platform/issues/3360#issuecomment-7553587692. The tracker links bugs to journeys
from the issue body only, so the Related NG Bugs column of UJ-SKILL-007 stays empty until #3360's body names the journey.

## Skill feedback

Add a row **when the friction happens**, in any phase, not from memory at the end. Rows survive context compaction
here. At round close, `feedback.py collect` copies them to the team's `FEEDBACK.md`.

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | investigate §0 (`sources.py`) | OneTest section of SOURCES.md was empty: the TMS is cloned flat at the workspace root (`onetest-ai-tm-Elitea/`), `sources.py` only looked in `~/.onetest-workspaces/…` | 3 calls | wrong path | fallback to `$ROOT/onetest-ai-tm-Elitea` when `ONETEST_DIR` is unset and the default is missing → `_shared/scripts/sources.py:19-21` | applied |
| F2 | investigate §4 (UI orientation) | `goto https://demo.elitea.ai/settings/analytics` → 404; NG pages live under `/app/…` (the harness adds it, raw `pw goto` does not) | 1 call | missing hint | `_shared/references/ui-gotchas.md` §Session | applied |
| F3 | journeys §3 (old walk, Run History sort) | A playwright click on the sort header **button** of the old Run History does not toggle the order; clicking the header **label** (`generic: Date` inside the button) does. Cost 3 calls to rule out an old bug | 3 calls | gotcha | `_shared/references/old-app-exploration.md` §Old UI facts | applied |
| F4 | journeys §3 (old walk, Run History) | Row **Run actions** buttons have no ref until the row is hovered (`hover <Open run ref>` first, then snapshot) | 1 call | gotcha | `_shared/references/old-app-exploration.md` §Old UI facts | applied |
| F5 | verify §2 (run.sh) | First spec run produced a video and JSON but **no step screenshots**: shared `run.sh` set `OUT="$PWD"` (a Git Bash `/c/…` path), and the Windows browser wrote PNGs to `C:\c\…`. Round J6 had fixed its local copy (`pwd -W`), but the fix never reached the shared harness and `init.sh` overwrote it. Also found 13 stray UJ-ARTIFACT-001 PNGs from 2026-12-02 in `C:\c\…` | 4 calls, 1 spec attempt | tool | `OUT="$(pwd -W 2>/dev/null \|\| pwd)"` → `_shared/harness/run.sh:22` | applied |
| F6 | verify §1 (locators) | Spec expected a ⋮ row menu (`Actions for <name>`, `SkillRowMenu.tsx`); the demo skills list shows inline hover actions (`Try <name>`, Export, Delete, …). One attempt lost | 1 attempt | gotcha | `_shared/references/ui-gotchas.md` §Session | applied |
| F7 | verify §2 (control) | A control that expects a $ figure on Analytics → Costs fails on demo: Costs shows "Not available on this deployment" (no model price). Use the tab rendering, not the figure | 1 attempt | gotcha | note in REPORT "Corrected along the way" | open |
| F8 | verify §5 / file-ng-bug | Rule 6 of verify-ng-application and `ng-parity-round` ask "which tracker (elitea-ng/elitea-platform or EliteaAI/elitea_issues)"; the user's rule and `file-ng-bug` rule 1 say elitea-ng only. Being fixed in a separate PR (file-ng-bug rule 1) | 0 | rule | `verify-ng-application/SKILL.md` hard rule 6, `ng-parity-round/SKILL.md:26,44` | open |
| F9 | verify §4.5 (publish.py) | Dry-run of a one-journey round would **delete** every other published spec of the area (`specs/skill/journeys/UJ-SKILL-001…006, 009`, 4 controls) and shrink `specs/skill/README.md` to this round: `write_specs` did `rmtree(specs/<area>)` and `specs_readme` listed only the round's journeys | 6 calls; data loss avoided | tool | keep other journeys' specs/controls, README lists every published spec → `_shared/scripts/publish.py` `write_specs`, `specs_readme` | applied |
| F10 | verify §4.5 (publish.py) | The evidence page took `j7-1.webm` (an extra page recording left by playwright-cli) as "Video of the whole run" instead of `j7-KNOWN.webm`: the first `.webm` in sorted order wins; it also uploaded 13 MB of extra videos | 2 calls | tool | skip `j<N>-<digits>.webm` / `ctrl-*-<digits>.webm` → `_shared/scripts/publish.py` `evidence_files`, asset map | applied |
| F11 | journeys §3 / publish | Old run analytics screenshots (`old/j7-6-analytics.png`, `old/j7-6-tokens.png`) show the QA's e-mail in Cost/Token by User; the privacy scan reads only text. Redacted with Pillow before publishing | 3 calls | gotcha | `_shared/references/old-app-exploration.md` §Old UI facts | applied |

- **Write a row for:** a step that cost ≥3 extra calls, a retry, a wrong expectation, a missing source or tool, a payload
  found by trial, a UI trap, or a rule that was unclear, wrong or ignored. No friction at all → one row
  `| F1 | — | none | | | | applied |`.
- **Cost:** extra calls / minutes / what it put at risk (e.g. "6 calls", "J4 not observed", "false FAIL avoided by the control").
- **Type:** `fact`, `gotcha`, `payload`, `mapping` (a `sources.py` keyword), `rule`, `budget`, `tool`.
- **Status:**
  - `applied`: already added during this round. Only `fact`/`gotcha`/`payload`/`mapping` get applied directly, as a line
    in the named reference file stamped `(✔ <date> maryna-apanasik)`.
  - `open`: a proposal. `rule`/`budget`/`tool` changes are not edited into SKILL.md during a round.
