> Published 2026-12-01 by aliaksandr-valadzko. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/skill/`](../../evidence/skill/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-skill`.

# skills — top-5 user journeys on demo.elitea.ai (2026-12-01)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project 15, default model GPT-5.6-Terra) deliver the business value of the
old ELITEA skills feature (dev.elitea.ai)? Journeys and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`.
Fixtures were created over the API; **every verdict below was observed in the UI** and comes from a recorded run of the
journey's repro spec (`specs/jN-*.js`: video, a screenshot per step and a JSON result in `evidence/`).
Fixtures carry a unique marker line (`Ref: …`) so the UI reply proves which text the product applied.

QA: aliaksandr-valadzko · started 2026-12-01 · Build: not exposed (code read at elitea-platform@1afc44e3e, main 2026-11-30)
Filed: not yet

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J1 | Author & prove a skill | **PARTIAL** | Authoring, Preview, search work. **Proving it with Test skill / Try fails on every turn** (D2); name rules not enforced (D1). | `KNOWN` · `evidence/j1-KNOWN.webm` |
| J2 | Reuse across agents, single source of truth | **PASS** | Attach to 2 agents (2/50), autonomous use, `~` pick, one edit → both agents changed. | `PASS` · `evidence/j2-PASS.webm` |
| J3 | Evolve safely with versions | **PARTIAL** | v2, dropdown, compare, Set default (doesn't move existing attachments) work; **an agent cannot be kept on v2** (D3). | `KNOWN` · `evidence/j3-KNOWN.webm` |
| J4 | Use a skill in chat without an agent | **PASS** | `~` in a plain model chat applies the skill. | `PASS` · `evidence/j4-PASS.webm` |
| J5 | Share & distribute | **PASS** | Export → import round trip (content + tag), publish wizard → Marketplace → Add to an agent → unpublish. | `PASS` · `evidence/j5-PASS.webm` |

## Evidence per journey

**J1. Author & prove** — spec `specs/j1-author-prove.js`, run `12011145` → `KNOWN`, video `evidence/j1-KNOWN.webm`, result `evidence/j1.json`
- Step 1: `QA5 Bad_Name!` shows no error and Save stays **enabled** (`evidence/j1-1.png`). Old app: inline rule error, Save disabled (`old/j1-2-name-invalid.png`). → D1.
- Step 2: saved with tag qa5, page opens on the new skill (`evidence/j1-2.png`). Step 3: Preview renders the Markdown heading (`evidence/j1-3.png`).
- Step 4: **Test skill** opens chat 75 `Try: qa5-release-notes-12011145`; reply = *"This agent turn requires the current execution path."* (`evidence/j1-4-reply.png`). Old app: Test panel answered with `Ref: REL-4101` (`old/j1-5-test-reply.png`). → D2.
- Control for D2: the same kind of skill picked with `~` in an ordinary model chat answers with its marker (J4, `evidence/j4-3-reply.png`), so the skill and the model are fine and the Try conversation is the problem.
- Step 5: list search finds the skill (`evidence/j1-5.png`). Attempts: 1.

**J2. Reuse across agents** — spec `specs/j2-reuse-agents.js`, run `12011150` → `PASS`, video `evidence/j2-PASS.webm`
- Steps 1–2: `+ Skill` attaches both skills; counter `2/50 skills added.` on A and B (`evidence/j2-1.png`, `j2-2.png`).
- Step 3: agent B, no `~`, replies `Seal: HK-BASE-1` (`evidence/j2-3-reply.png`). The new app shows no "Skill: …" step row (old app did, `old/j3-5-agentA-v2-reply.png`) — info only.
- Step 4: `~` lists both attached skills; the pick replies `Ref: REL-121011501` (`evidence/j2-4-picker.png`, `j2-4-reply.png`).
- Steps 5–6: one edit to `…2` → agent B answers with the edited marker (`evidence/j2-5.png`, `j2-6-reply.png`). Old app identical (`old/j2-8-agentB-after-edit.png`). Attempts: 1.

**J3. Versions** — spec `specs/j3-versions.js`, run `12011155` → `KNOWN`, video `evidence/j3-KNOWN.webm`
- Step 1: New version `v2` (copies current text, opens `/skills/all/20/26`), saved; dropdown lists base and v2 (`evidence/j3-1-dropdown.png`).
- Step 2: Compare versions shows both markers (`evidence/j3-2.png`).
- Step 3: agent A's attached card shows only name + description — **no version label, no switch** (`evidence/j3-3-card.png`). Old app: card `base ⌄` → Versions → v2 (`old/j3-2-versions.png`, `old/j3-3-v2-pinned.png`). → D3.
- Step 4: agent A therefore answers `Seal: HK-BASE-1`, not v2 (`evidence/j3-4-reply.png`). Old app: `HK-V2-2` (`old/j3-5-agentA-v2-reply.png`).
- Step 5: agent B `HK-BASE-1` ✔. Step 6: Set default v2 → agent B still on base ✔ (matches new docs).
- Control `specs/ctrl-j3-v2-pinned-api.js` (`./run.sh ctrl-j3-v2-pinned-api`): v2 pinned over the API (detach + attach `skill_version_id`) → agent A answers `Seal: HK-V2-2` (`evidence/ctrl-j3-v2-pinned-api-1-reply.png`), and its card still shows no version (`…-2.png`). So the backend and runtime support a per-agent pin; only the UI is missing it.

**J4. Model chat** — spec `specs/j4-model-chat-skill.js`, run `12011212` → `PASS`, video `evidence/j4-PASS.webm`
- New chat, `~qa5-release-…` pick, reply has **What changed** + `Ref: REL-12011212` (`evidence/j4-3-reply.png`). Old app: `+` → Skills participant chip, same reply (`old/j4-5-reply.png`). Attempts: 1.

**J5. Share & distribute** — spec `specs/j5-share.js`, run `12011227` → `PASS`, video `evidence/j5-PASS.webm`
- Step 1: Export downloads `evidence/j5-qa5-release-notes-12011227.md` (frontmatter name/description/tags + body with marker).
- Step 2: List tab **Import** → dialog → card appears in the list (the new app stays on the list; the old app opened the skill); reopened skill has the name, marker and tag qa5 (`evidence/j5-2-dialog.png`, `j5-2-listed.png`).
- Step 3: publish wizard (name, category, release notes → checks) keeps the release notes after Continue; publish creates version `qa5-pub-12011227` (`evidence/j5-3-checks.png`, `j5-3-versions.png`).
- Steps 4–6: Marketplace Kind=Skills lists it (`/marketplace/skills/5`); **Add to an agent** → agent C card shows it; Unpublish on the published version → gone from search (`evidence/j5-4.png` … `j5-6.png`).
- Attempts: 6. try1–2 FAIL were spec bugs (the file chooser blocked run-code; the export was read from its blob URL). One FAIL was a wrong expectation (import was expected to open the skill). One ENV was a transient `ERR_INTERNET_DISCONNECTED`. One FAIL had Unpublish expected on base. Then PASS (`FORCE=1` after the cap: the spec changed, the product didn't).

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D2 | **High** | **Test skill / Try chat fails every turn with "This agent turn requires the current execution path."** 1/1 runs (plus 2/2 on 11-30, so it is not fixed). Control: the same kind of skill in an ordinary model chat answers (J4). The Try conversation is created with participant `entity_name: "llm"` + `entity_meta.model_name` (`apps/elitea-web/src/pages/marketplace/useTrySkill.ts:47-55`, `modelParticipant`). An ordinary chat uses `dummy` with `entity_settings.llm_settings`. Main's admission refuses any participant outside `('user','dummy','toolkit','application')` (`services/elitea-main/internal/db/queries/agent_chat.sql:1886`) with the generic 422 (`internal/api/v2/agentexecution/route.go:898`). The new docs promise "The first message just works". The old app's Test panel answered. Impact: authors can't prove a skill before sharing it, and Marketplace **Try it** uses the same hook. | `./run.sh 1` (step 4, D2); `evidence/j1-4-reply.png`; control `evidence/j4-3-reply.png`; old `old/j1-5-test-reply.png` |
| D3 | **Medium** | **An agent can't be kept on a non-base skill version from the UI.** The attached card shows no version name and has no switch (`features/agent-skills/ui/AttachedSkillRow.tsx:29-52`), and attach always takes `version_id ?? versions[0]` (`features/agent-skills/ui/SkillPickerMenu.tsx:46`). The new docs promise "select the version name on the card to switch". The old app did this (TMS ELITEA-1789, `test_skill_agent_version_selector.py`, observed). Control: an API pin to v2 works at runtime. Workaround: Restore v2 onto base, which changes it for every agent. | `./run.sh 3` (steps 3–4, D3); `evidence/j3-3-card.png`, `j3-4-reply.png`; control `evidence/ctrl-j3-v2-pinned-api-1-reply.png`; old `old/j3-3-v2-pinned.png`, `old/j3-5-agentA-v2-reply.png` |
| D1 | **Medium** | **Skill name rules aren't enforced on the client or the server.** `QA5 Bad_Name!` enables Save (UI). The server accepted `QA5 Probe_Bad!` and `qa5-claude-probe` with 201 (probes deleted). Client validation only checks empty/≤64 (`features/skills/lib/skillValidation.ts:15-22`). The old server enforced `^[a-z0-9]+(-[a-z0-9]+)*$` and reserved `claude`/`anthropic` (`elitea_core@f122fb29 models/pd/skill.py:24-27`). Both old and new docs state the rule. Impact: invalid names break export/import elsewhere (the old import rejects them, per the old docs). | `./run.sh 1` (step 1, D1); `evidence/j1-1.png`; old `old/j1-2-name-invalid.png` |
| D4 | Low | **The attached-skill card doesn't show which version is attached**, even when a non-base version is pinned (control step 2). This is part of D3's UI, but it stands alone: a reviewer can't tell what an agent runs. | `evidence/ctrl-j3-v2-pinned-api-2.png` |
| D5 | Info | No "Skill: <name>" step row in agent replies (the old app showed one), so it's harder to tell whether a skill was loaded. | `evidence/j2-3-reply.png` vs `old/j3-5-agentA-v2-reply.png` |

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another
env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). How to re-run and read the result: `specs/README.md`. Verdicts: PASS ·
KNOWN (only defect-tagged checks failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 1 | `specs/j1-author-prove.js` | 0–5 | default chat model | D1 (step 1), D2 (step 4) | `12011145` `KNOWN` |
| 2 | `specs/j2-reuse-agents.js` | 0–6 | default chat model | — | `12011150` `PASS` |
| 3 | `specs/j3-versions.js` | 0–6 | default chat model | D3 (steps 3–4) | `12011155` `KNOWN` |
| 4 | `specs/j4-model-chat-skill.js` | 0–3 | default chat model | — | `12011212` `PASS` |
| 5 | `specs/j5-share.js` | 0–6 | publish + fork permission | — | `12011227` `PASS` |
| ctrl | `specs/ctrl-j3-v2-pinned-api.js` | 1–2 | the J3 run's agent 28 with v2 pinned over the API | (control, not a journey) | `12011211` |

## Parity differences (by design / docs, not defects)

- Standalone skill run (Run chat, Run History, per-run analytics) is replaced by **Try** = an ordinary conversation `Try: <name>` (new docs §Try a skill, ADR-0051). The redesign is fine; its failure is D2.
- Compare versions is read-only in the new app (the old one was editable/merge); the new docs say so. **Restore** onto base is new.
- Delete has no typed-name confirmation (the new docs say so).
- After Import the new app stays on the list; the old app opened the imported skill.
- Publishing creates a separate published version (`<published name>`), and Unpublish lives on that version.
- **Docs drift** (new docs vs new app): instructions "up to 5,000 characters" in docs vs 50,000 (`SKILL_INSTRUCTIONS_MAX_LENGTH`, form counter 49,995 left); "up to five skills per agent version" vs `2/50 skills added.` (`MAX_SKILLS_PER_AGENT = 50`); card version switch promised but absent (D3).

## Corrected along the way

- J5 step 2: "the imported skill opens" → "the card appears in the Skills list, then the reopened skill shows name/marker/tag". The new app stays on the list by design; the content checks are unchanged.
- J5 step 6: Unpublish is expected on the published version, not on base. Publishing creates a new version (new docs: "snapshots this version under a new name").
- 11-30's "publish wizard clears Release notes on Continue" **does not reproduce**: the notes and name were kept (`evidence/j5-3-checks.png`). Not a defect this round.

## Test data left on https://demo.elitea.ai project 15

- Final-run fixtures (evidence): skills 17 (J1), 18/19 (J2), 20 (J3, v2 26), 21 (J4), 31 + imported 32 (J5; published version 40 unpublished); agents 26/27 (J2), 28/29 (J3; agent 28 has v2 pinned by the control), 35 (J5, with Marketplace copy 33).
- Chats 75 (Try failure, D2 evidence), 77–84 (agent chats + J4 chat 84).
- Deleted during the round: probe skill 14 / agent 25, invalid-name probes 15/16, earlier-attempt fixtures (skills 22–30, agents 30–34, chat 76). Everything from the discarded 2026-11-30 round was deleted before the round started.
- Old app (dev 564): skills 10/11/12, agents 226/227 (JOURNEYS.md "Old-app fixtures").

## Skill feedback

Add a row **when the friction happens**, in any phase, not from memory at the end. Rows survive context compaction
here. At round close, `feedback.py collect` copies them to the team's `FEEDBACK.md`.

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | investigate §5 | Re-attaching a skill at another version over the API returns 409 "already attached"; you must detach (`has_relation:false`) and then attach | 1 call | payload | ng-api.md (attach row) | applied |
| F2 | journeys §2 | Old skill create (EliteaSkills `skills-entity.md` example uses `tags: []`) rejects string tags with 400; tags must be objects `{name, data:{color}}` | 2 calls | payload | EliteaSkills skills-entity.md (external repo) → old-app-exploration.md note | applied |
| F3 | journeys §3 | Navigating away from an old-app editor raises a `beforeunload` dialog that blocks every playwright-cli command (snapshot fails) until `dialog-accept` | 2 calls | gotcha | old-app-exploration.md §Old UI facts | applied |
| F4 | journeys §3 | Old attached-skill card's version chevron (`base ⌄`) has no a11y node; a ref click on the name does nothing, a mouse click on the chevron opens *Versions* | 3 calls | gotcha | old-app-exploration.md §Old UI facts | applied |
| F5 | journeys §3 | Old Skills list has no standalone Import button; it is **Add → Import from file** | 2 calls | gotcha | old-app-exploration.md §Old UI facts | applied |
| F6 | verify §2 | run-code has no native file chooser handling: clicking a hidden-input Import button left a chooser open that hung the spec | 1 FAIL run | gotcha | ui-gotchas.md §Files (setInputFiles on `input[type=file]`) | applied |
| F7 | verify §2 | A download's `url()` is a blob, so it can't be refetched; read it with `download.createReadStream()` (run-code has no `fs`) | 1 FAIL run | gotcha | ui-gotchas.md §Files | applied |
| F8 | verify §2 | `run.sh` ran only `jN` specs, so a control spec had no runner | 2 calls | tool | harness/run.sh (`./run.sh ctrl-<x>`) | applied |
| F9 | verify §2 | Spec fixes after the 3-FAIL cap needed `FORCE=1` even though the product was unchanged; the cap counts spec bugs and expectation corrections alike | 1 call | rule | harness/README.md §Running (count only same-spec retries?) | open |
| F10 | verify §2 | Agent attach / agent chat / skill+agent fixtures were needed by 3 journeys | — | tool | harness/lib/_ng.js (`attachSkill`, `chatWithAgent`, `agentFixture`, `skillFixture`) | applied |
| F11 | verify §2 | Publishing creates a separate published version; Unpublish is only on it, and a skill with a published version can't be deleted (400 "Unpublish first") | 2 calls | fact | ng-api.md | applied |

- **Write a row for:** a step that cost ≥3 extra calls, a retry, a wrong expectation, a missing source or tool, a payload
  found by trial, a UI trap, or a rule that was unclear, wrong or ignored. No friction at all → one row
  `| F1 | — | none | | | | applied |`.
- **Cost:** extra calls / minutes / what it put at risk (e.g. "6 calls", "J4 not observed", "false FAIL avoided by the control").
- **Type:** `fact`, `gotcha`, `payload`, `mapping` (a `sources.py` keyword), `rule`, `budget`, `tool`.
- **Status:**
  - `applied`: already added during this round. Only `fact`/`gotcha`/`payload`/`mapping` get applied directly, as a line
    in the named reference file stamped `(✔ <date> aliaksandr-valadzko)`.
  - `open`: a proposal. `rule`/`budget`/`tool` changes are not edited into SKILL.md during a round.
