> Published 2026-12-08 by aliaksandr-valadzko. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/agent/`](../../evidence/agent/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-agent`.

# agents — top-1 critical user journey on demo.elitea.ai (2026-12-08)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project 15, model GPT-5.6-Terra, the
project default) deliver the old ELITEA agents feature's core journey (dev.elitea.ai 564)? User asked for the top 1
journey of critical priority. Journeys and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`.
**Every verdict below was observed in the UI** and comes from a recorded run of the journey's repro spec (video, a
screenshot per step and a JSON result in `evidence/`). Instructions carry run-unique markers (`Ref: SCRIBE1-<run>` /
`Ref: SCRIBE2-<run>`) so the reply proves which version answered.

QA: aliaksandr-valadzko · started 2026-12-08 · Build: not exposed in the UI (code read at elitea-platform@766b1ed19, main 2026-12-07)
Filed: not yet

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J1 | UJ-AGENT-001 Build an agent, prove it, evolve it safely | **PASS with defect (D1 Low)** | Yes: created in the UI, the test chat followed v1, Save As Version followed v2, switching back restored v1. Only the "Default" label on the first version is missing (D1). | `KNOWN` · run 12081517 · `evidence/j1-KNOWN.webm` |

## Evidence per journey

**J1. Build an agent, prove it, evolve it safely** — spec `specs/j1-build-prove-version.js`, run `12081517` → `KNOWN`, video `evidence/j1-KNOWN.webm`, result `evidence/j1.json`
- Step 1 → **New agent** (sidebar `+`) opens `/agents/create` with Name/Description; Save disabled (`evidence/j1-1.png`).
- Step 2 → Name, Description, Instructions filled; Save enabled (`evidence/j1-2.png`).
- Step 3 → Save opens `/agents/latest/<id>`, name in header, selector `base` (`evidence/j1-3.png`).
- Step 4 → test chat "CHAT WITH THIS AGENT" reply starts `Ref: SCRIBE1-<run>`, *What changed* + bullets (`evidence/j1-4.png`, `j1-4-reply.png`) = old `old/j1-5-test-reply.png`.
- Step 5 → instructions replaced with SCRIBE-2; Save enabled (`evidence/j1-5.png`).
- Step 6 → Save As Version → dialog "Version name" → `v2-caps`; selector reads `v2-caps – 08.12.2026`, URL `/agents/latest/<id>/<vid>` (`evidence/j1-6.png`).
- Step 7 → same message, reply `Ref: SCRIBE2-<run>` + **WHAT CHANGED** (`evidence/j1-7.png`, `j1-7-reply.png`) = old `old/j1-9-v2-reply.png`.
- Step 8 → menu lists `v2-caps – 08.12.2026 · <author> · Dec 8…` and `base`; **no "Default" marker on any row** (D1, `evidence/j1-8.png`) vs old *base … Default version* (`old/j1-10-versions.png`).
- Step 9 → selecting `base` shows SCRIBE-1 instructions (`evidence/j1-9.png`) = old `old/j1-11-base.png`.
- Control (D1): `specs/ctrl-set-default.js` on an API-created agent, run 12081516 `KNOWN`: no marker on `base`, and **Set as default** is offered but disabled on it (`evidence/ctrl-set-default-1.png`, `-2.png`). So the user can neither see nor set the default for a new agent's first version.
- Attempts: 2. Try 1 FAIL: step 6 matched the selector text exactly, but it carries the date (spec bug, fixed). Step 8 → D1 proven by the control, tagged. Try 2 `KNOWN`.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | **Low** | **A new agent has no visible default version: the selector shows no "Default" marker, and "Set as default" is disabled on `base`.** 3/3 agents (2 created in the UI, 1 over the API); every agent in project 15 has empty `meta.default_version_id`. Root cause: create does not record a default (`meta.default_version_id` = ""), the selector marks only `is_default === true` (`apps/elitea-web/src/features/agents/model/useVersionBarCommands.ts:83-89` → `AgentPipelineVersionSelector.menu.tsx:147`), and `entities/version/model/selectors.ts:86` disables Set-as-default for `base` when no default is recorded (it assumes base is the implicit default). The backend run rule does fall back to `base` (`services/elitea-main/internal/infra/db/repos/applications.go:1896-1903`), so runs are correct. Old app records `default_version_id` = the base version on create (agent 231 → 279) and shows *Default version*. Impact: the user can't tell which version chats, schedules and sub-agent pins use. Cosmetic/misleading, but not blocking. | `./run.sh 1` (step 8, check tagged D1); `evidence/j1-8.png`, `evidence/j1-KNOWN.webm`; control `./run.sh ctrl-set-default`, `evidence/ctrl-set-default-2.png`; old `old/j1-10-versions.png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another
env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). How to re-run and read the result: `specs/README.md`. Verdicts: PASS ·
KNOWN (only defect-tagged checks failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 1 | `specs/j1-build-prove-version.js` | 0–9 | project default chat model | D1 (step 8) | `12081517` `KNOWN` |
| ctrl | `specs/ctrl-set-default.js` | 0–2 | — | D1 (step 2) | `12081516` `KNOWN` |

## Parity differences (by design / docs, not defects)

- Test chat: old opens it with **Test Agent**; new has a permanent "CHAT WITH THIS AGENT" pane (new docs §Test the agent).
- Version selector trigger: old shows the name; new shows `<name> – <date>` for non-base versions.
- Create route lands on `/agents/latest/<id>` (old `/agents/all/<id>`). The first version is still named `base`.

## Corrected along the way

- JOURNEYS.md said the new first version might be "latest" (new docs wording). It is `base`, and the spec reads the name from the UI.
- Step 6: an exact-name match on the selector → name before ` – <date>` (spec bug, not an expectation change).

## Test data left on https://demo.elitea.ai project 15

- Agents `QA5-release-scribe-12081509` (37), `QA5-release-scribe-12081517` (40, last run; versions base / v2-caps 45), `QA5-diag-editor-12081508` (36), `QA5-ctrl-default-12081514`, `QA5-ctrl-default-12081516`. Their test-chat conversations.
- Old app dev 564: `QA5-release-scribe-12081456` (231).

Nothing filed. Tracker for elitea-ng defects: *ask the user*.

## Skill feedback

Add a row **when the friction happens**, in any phase, not from memory at the end. Rows survive context compaction
here. At round close, `feedback.py collect` copies them to the team's `FEEDBACK.md`.

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | journeys §3 | Old agent page has no visible chat until **Test Agent** (General header) is clicked; the agent version dropdown is a header `combobox` next to `VERSION:` with `option "<name> <date> · by <user> [Default version]"` | 2 calls | gotcha | old-app-exploration.md §Old UI facts | applied |
| F3 | verify §2 | Version selector trigger reads `<name> – <date>` for non-base versions, so an exact text match fails (cost: 1 retry) | 1 run | gotcha | ui-gotchas.md | applied |
| F4 | verify §2 | Agent version menu: rows are `[role=menuitem]`, `Set as default` = `agent-version-set-default`, default marker = `agent-version-default-marker` (absent on new agents, D1) | 2 calls | fact | ng-api.md (agents) | applied |
| F5 | close §5 | `publish.py` reads `AREA=agent   # comment` from the init.sh-generated round.env verbatim → invalid branch name `publish/agent   # folder…` | 1 call; workaround: comment removed in round.env | tool | publish.py env parser: strip inline `#` comments (or init.sh: no inline comment) | open |
| F2 | journeys §3 | `./opw eval "location.href"` prints only the generated code; it needs a function: `./opw eval "() => location.href"` | 1 call | gotcha | ui-gotchas.md | applied |

- **Write a row for:** a step that cost ≥3 extra calls, a retry, a wrong expectation, a missing source or tool, a payload
  found by trial, a UI trap, or a rule that was unclear, wrong or ignored. No friction at all → one row
  `| F1 | — | none | | | | applied |`.
- **Cost:** extra calls / minutes / what it put at risk (e.g. "6 calls", "J4 not observed", "false FAIL avoided by the control").
- **Type:** `fact`, `gotcha`, `payload`, `mapping` (a `sources.py` keyword), `rule`, `budget`, `tool`.
- **Status:**
  - `applied`: already added during this round. Only `fact`/`gotcha`/`payload`/`mapping` get applied directly, as a line
    in the named reference file stamped `(✔ <date> aliaksandr-valadzko)`.
  - `open`: a proposal. `rule`/`budget`/`tool` changes are not edited into SKILL.md during a round.
