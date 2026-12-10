> Published 2026-12-10 by AksanaBakovets. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/agent/`](../../evidence/agent/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-agent`.

# agents — UJ-AGENT-008 on demo.elitea.ai (2026-12-10)

Scope: can a user let AI rewrite an agent's instructions, keep only the wanted suggestions, save, and see the test chat, a normal chat and a pipeline follow the saved text on the new platform (https://demo.elitea.ai, project 18), as TMS 2753-2758, 3950, 4722, 4726 describe? Journey: `JOURNEYS.md` J8 (UJ-AGENT-008). Fixtures over the API; every verdict observed in the UI from a recorded run of `specs/j8-edit-with-ai-runtime.js`.

QA: AksanaBakovets · 2026-12-10 · Build: not exposed (code read at elitea-platform@fe5146ee0, 2026-12-07)
Old app: **not walked** for this journey; expectations come from the old docs, TMS and the old automation digest
(`elitea-testing-public/test-specs/agents/_surface.md`), cited per step.
Filed: nothing (no defects)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J8 | UJ-AGENT-008 · Improve with AI: AI rewrites the instructions, keep what you want, every runtime follows the saved text | **PASS** | **Yes.** Edit with AI proposes MANGO instructions (Ref line kept) and a new description; restoring the old Description in the form keeps only the Instructions change; Cancel changes nothing; Apply → Save persists MANGO after reload with the Description unchanged; the test chat, a normal chat and the pipeline's agent node all answer "MANGO Hello!…". The old 3-step wizard with per-field ticks is now one editable review form (parity difference). | `12100910` `PASS` (retest; earlier `12100012`) · `evidence/j8-PASS.webm` |

## Evidence per journey

**UJ-AGENT-008** — spec `specs/j8-edit-with-ai-runtime.js`, **retest run `12100910` → `PASS`** (2026-12-10 09:1x, session `demo`; every check passed, the evidence files are from this run). Earlier: `12100852` PASS (video lost: another run.sh was active on the session), `12100012` PASS, `12091431` PASS, `12091424` FAIL (step 8: pipeline mapped chat_history too → "The execution input is invalid."; spec bug, mapping fixed).
- Step 0 → agent `QA5-aiedit-12100910` (PINEAPPLE, `Ref: AIE-1-12100910`) and pipeline `qa5-aiedit-pipe-12100910` with one agent node calling it; relation HTTP 201 (`evidence/j8-0.png`).
- Step 1 → Instructions show PINEAPPLE + Ref line; **Edit with AI** button shown (`evidence/j8-1.png`).
- Step 2 → Generate draft is disabled until a request is typed; ~12 s later "Proposed changes": Instructions "Always start your answer with the word MANGO. Ref: AIE-1-12100910" (MANGO highlighted in the diff), new Description "QA5 agent for AI-assisted editing." (`evidence/j8-2.png`).
- Step 3 → Description restored to "QA5 agent for Edit with AI" in the form; Instructions still MANGO (`evidence/j8-3.png`).
- Step 4 → **Cancel** closes the dialog; editor still PINEAPPLE; Save stays disabled (`evidence/j8-4.png`).
- Step 5 → second draft → Apply writes MANGO into the editor → Save → reload: MANGO + Ref kept, Description unchanged (`evidence/j8-5.png`).
- Step 6 → test chat "Hello" → "MANGO Hello! …" (`evidence/j8-6.png`).
- Step 7 → new chat with the agent (chat 95) → "MANGO Hello! …" (`evidence/j8-7.png`, `j8-7-reply.png`).
- Step 8 → pipeline test chat "Hello" → agent node output "MANGO Hello! How can I help you today?" (`evidence/j8-8.png`, `j8-8-reply.png`).
- Control (hand edit to KIWI) not run: no FAIL/PARTIAL, so no control needed (verdict-rules §control).
- Attempts on 2026-12-10: run `12100004` FAILed at step 5 (Apply click timeout) because a parallel `./run.sh 7` drove the same `demo` browser session and opened the Compare versions modal over the page (`evidence/attempts/j8-try3-FAIL*`); re-run alone → PASS. Not a product defect.
Fixtures (run `12100910`): agent 222 (version 239), pipeline 223 (version 240), chat 95. Run `12100852`: agent 216 (233), pipeline 217 (234), chat 89. Run `12100012`: agent 208 (223), pipeline 209 (224), chat 83.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

`./run.sh 2` / `./run.sh 3` / `./run.sh 4` / `./run.sh 6` from this folder (log in to the `demo` browser session first; another env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`).
How to re-run and read the result: `specs/README.md`. Verdicts: PASS · KNOWN (only defect-tagged checks failed) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 8 | `specs/j8-edit-with-ai-runtime.js` | 0–8 | a default chat model | — | `12100910` `PASS` |

## Parity differences (by design / docs, not defects)


- **Edit with AI review** (J8): the old 3-step wizard (1. General / 2. Instructions / 3. Summary, a per-field "Apply
  changes" tick, Save / Save as Version on Summary) is now one "Edit instructions with AI" form. It has editable proposed
  Name / Description / Instructions (with an inline diff) / Welcome message / Starters, plus **Refine prompt / Cancel / Apply**.
  "Keep only some suggestions" = edit a field back before Apply. Apply only fills the editor; the editor's **Save** persists
  it (old: `old/j8-2.png`, `old/j8-3.png`; new: `evidence/j8-2.png`).

## Corrected along the way


## Test data left on https://demo.elitea.ai project 18


- J8 (runs 12091424, 12091431, 12100004, 12100012, 12100852, 12100910): per run a `QA5-aiedit-<run>` agent + `qa5-aiedit-pipe-<run>` pipeline (12100910: 222, 223; 12100852: 216, 217; 12100012: 208, 209; 12091431: 58, 59); chats 23, 83, 89, 95.

Nothing filed. Tracker for elitea-ng defects: *ask the user*.

