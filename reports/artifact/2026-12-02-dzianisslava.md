> Published 2026-12-02 by dzianisslava. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/artifact/`](../../evidence/artifact/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-artifact`.

# artifacts — top-5 user journeys on demo.elitea.ai (2026-12-02)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project 35, model …) deliver the business value of the
old ELITEA artifacts feature (dev.elitea.ai)? Journeys and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`.
Fixtures were created over the API; **every verdict below was observed in the UI** and comes from a recorded run of the
journey's repro spec (`specs/jN-*.js`: video, a screenshot per step and a JSON result in `evidence/`).
Fixtures carry a unique marker line (`Ref: …`) so the UI reply proves which text the product applied.

QA: dzianisslava · started 2026-12-02 · Build: …
Filed: not yet

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J1 | | **PASS / PARTIAL / FAIL / BLOCKED** | one line: what works, what blocks it (Dn) | `KNOWN` · `evidence/j1-KNOWN.webm` |
| J2 | | | |
| J3 | | | |
| J4 | | | |
| J5 | | | |

## Evidence per journey

**J1. …** — spec `specs/j1-<slug>.js`, run `<RUN>` → `<VERDICT>`, video `evidence/j1-<VERDICT>.webm`, result `evidence/j1.json`
- Step 1 → observed result (`evidence/j1-1.png`).
- Control: … (`evidence/ctrl-….png`) → so the defect is in … (Dn).
- Attempts: 1 (or: try 1 FAIL, locator wrong → fixed; try 2 …, archived in `evidence/attempts/`).

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | **High** | **Bold one-line symptom.** Repro count (n/m, on k fixtures), control result, root cause in code (`path:line`), what the docs promise, business impact. | `./run.sh 1` (step k, check tagged D1); `evidence/j1-k.png`, `evidence/j1-KNOWN.webm`; control `evidence/ctrl-…png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another
env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). How to re-run and read the result: `specs/README.md`. Verdicts: PASS ·
KNOWN (only defect-tagged checks failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 1 | `specs/j1-<slug>.js` | 0–k | chat model | D1 (step k) | `<RUN>` `<VERDICT>` |

## Parity differences (by design / docs, not defects)

- Old → new behaviour change that is intended (or documented in the new docs); docs drift (new docs vs new UI).

## Corrected along the way

- Expectations changed mid-round (old value → new value, why).

## Test data left on https://demo.elitea.ai project 35

- …

Nothing filed. Tracker for elitea-ng defects: *ask the user*.

## Skill feedback

Add a row **when the friction happens**, in any phase, not from memory at the end. Rows survive context compaction
here. At round close, `feedback.py collect` copies them to the team's `FEEDBACK.md`.

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | | | | | | |

- **Write a row for:** a step that cost ≥3 extra calls, a retry, a wrong expectation, a missing source or tool, a payload
  found by trial, a UI trap, or a rule that was unclear, wrong or ignored. No friction at all → one row
  `| F1 | — | none | | | | applied |`.
- **Cost:** extra calls / minutes / what it put at risk (e.g. "6 calls", "J4 not observed", "false FAIL avoided by the control").
- **Type:** `fact`, `gotcha`, `payload`, `mapping` (a `sources.py` keyword), `rule`, `budget`, `tool`.
- **Status:**
  - `applied`: already added during this round. Only `fact`/`gotcha`/`payload`/`mapping` get applied directly, as a line
    in the named reference file stamped `(✔ <date> dzianisslava)`.
  - `open`: a proposal. `rule`/`budget`/`tool` changes are not edited into SKILL.md during a round.

## Skill feedback (artifacts round, old-app walk)
| Phase/step | Friction | Proposed change | Status |
|---|---|---|---|
| journeys §3 | Old UI shows "Could not load your projects." after every `goto`; Retry alone doesn't fix it | Add to old-app-exploration.md: after `goto`, click the sidebar Artifacts link first, then Retry | open |
| journeys §3 | `./opw press` hung the session for 60 s while typing in the Raw editor (bash backgrounded the call); `click` + `type` worked | Add to ui-gotchas.md: avoid `press` chords in the old Raw editor; use click + type, wrap every `./opw` in `timeout 30` | open |
| investigate §0 | `EliteaSkills` lives at github.com/bermudas/EliteaSkills, not in EliteaAI; docs/TMS/tests repos were not cloned | Add the clone commands to sources-map.md | open |
| journeys §3 | Agent with an Artifact toolkit: `create_file` stops at an approval prompt (Authorize ×1 per call); the model prefers the chat's `Attachments: list_files` over the toolkit unless told | Add both to old-app-exploration.md; write spec prompts that name the toolkit and click Authorize | open |
| journeys §2 | `build_agent_payload.py` fails with `CERTIFICATE_VERIFY_FAILED` on this Mac and emits `temperature` with `reasoning_effort` (400) | Set `SSL_CERT_FILE` from certifi; drop `temperature` | applied here, open for EliteaSkills |
| verify §1 | `j1` step 3 screenshot is taken after Cancel, so it does not show the duplicate message; the extra close-up `j1-3-duplicate.png` does | take the step screenshot before dismissing | open |
| publish | `publish.py` reads `AREA=artifact   # comment` from round.env as part of the value (branch name becomes invalid); `init.sh` writes that very line | strip inline comments when parsing round.env, or stop writing one in init.sh | open |
