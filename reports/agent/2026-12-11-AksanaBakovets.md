> Published 2026-12-11 by AksanaBakovets. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/agent/`](../../evidence/agent/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-agent`.

# agents — UJ-AGENT-010 on demo.elitea.ai (2026-12-11)

Scope: can an agent owner switch Attachments on, get an answer about an attached code file, regenerate it, and stop attachments again on the new platform (https://demo.elitea.ai, project 18), as TMS 4788, 0128, 0117, 0118 describe? Journey: `JOURNEYS.md` J10 (UJ-AGENT-010). Fixtures over the API; every verdict observed in the UI from a recorded run of `specs/j10-attachments.js`.

QA: AksanaBakovets · 2026-12-11 · Build: not exposed (code read at elitea-platform@b20ad1527, 2026-12-10)
Old app: walked 2026-12-10 on dev.elitea.ai project 761 for steps 1, 2 and 6 (`old/j10-*.png`); steps 3–5 follow TMS 0128, 0117.
Filed: elitea-ng/elitea-platform #3506 (D15) 2026-12-10, type Bug, no labels (read-only account)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J10 | UJ-AGENT-010 · Let the agent work on my files: switch Attachments on, get an answer about the file, regenerate, switch off | **FAIL** | **Only with Attachments on.** With the switch ON, a `.py` file attaches as a chip, the reply names its class `Qa5MarkerParser` and function `qa5_checksum`, and Regenerate still names the class. With the switch OFF the attach button stays enabled and a dropped file still becomes a chip, so the owner can't stop attachments (D15). The old app disables the button (`old/j10-3-testpanel-off.png`). The switch now sits in the Tools panel instead of the + Modules menu (parity difference). | `12110007` `KNOWN` (retest 2026-12-11; earlier `12101957` / `12101723` KNOWN, `12101615` / `12101550` FAIL) · `evidence/j10-KNOWN.webm` |

## Evidence per journey

### J10 — UJ-AGENT-010 · Attachments on an agent (verdict KNOWN → FAIL)

Spec `specs/j10-attachments.js` · video `evidence/j10-KNOWN.webm` · result `evidence/j10.json` · repro `./run.sh 10`.
Fixture (run `12110007`): agent `QA5-files-12110007` 269 / version 317; the file `qa5_target.py` is attached from a buffer in the spec.
Old app: walked 2026-12-10 (dev.elitea.ai 761, agent `QA5-files-old` 74 / 80). Attachments off → `attach files` disabled; on and saved → enabled; off and saved → disabled again (`old/j10-3-testpanel-off.png`, `old/j10-8-on-chat.png`, `old/j10-11-off-chat.png`). Steps 3–5 were not walked in the old app.

- Step 0 → the agent exists with no `attachments` tool (`evidence/j10-0.png`).
- Step 1 → the switch is off, but **the attach button is enabled** (D15, `evidence/j10-1.png`).
- Step 2 → the switch stays ON after Save and reload (`evidence/j10-2.png`).
- Step 3 → `qa5_target.py` shows as a chip, no error (`evidence/j10-3.png`).
- Step 4 → the reply names `Qa5MarkerParser` and `qa5_checksum` (`evidence/j10-4.png`).
- Step 5 → Regenerate produces a new reply that still names the class (`evidence/j10-5.png`).
- Step 6 → the switch is off after reload, but **the attach button is enabled and a dropped file becomes a chip** (D15, `evidence/j10-6.png`).
- Control: `specs/diag-attach-control.js` — a fresh agent with no `attachments` tool (saved state read back) shows the same enabled button, and its click opens no file chooser. So the gate is missing, not stale after the journey's edit.
- Spec lessons: a dirty editor raises a beforeunload prompt that blocked run 2, so `openEditor()` clears `window.onbeforeunload` first. Step 6 first wrote into the hidden file input inside `.catch(() => {})`, which hid failures; it now drops the file on the composer. 4 runs before the retest; the retest needed `FORCE=1` (user's call).
- Retest 2026-12-11: run `12110000` was spoiled. A control spec (`ctrl-viewer-owner`) drove the same browser session at the same time, so the step 5 frame shows another agent. It is kept in `evidence/attempts/j10-12110000/` and is not evidence. Clean run `12110007` reads KNOWN: D15 reproduces at steps 1 and 6, steps 2–5 pass.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D15 | **Medium** | **With Attachments off, the agent test chat still accepts files.** The attach button (`aria-label="attach files"`) stays enabled, and a file dropped on the composer becomes a chip. 5/5 valid runs (`12101550`, `12101615`, `12101723`, `12101957`, `12110007`). Old app: the button is disabled while Attachments is off (`old/j10-3-testpanel-off.png`, `old/j10-11-off-chat.png`). Probable cause (code read, not run): the editor computes `disableAttachments` from `version_details.meta.internal_tools` (`features/agents/lib/useAgentAttachments.ts`) and returns it from `useApplicationChat` (`features/agents/lib/hooks/useApplicationChat.hooks.ts:299`), but nothing on the test-chat path reads it, and the main-chat gate stands down on the agent page (`widgets/chat-box/ui/hooks/useChatBoxAttachmentsGate.ts`, `isAgentsPage`). Related closed bug #905 (the same gate on the main Chat page). Not checked: whether the chip's file actually reaches the model with the switch off. Filed: elitea-ng/elitea-platform #3506 (2026-12-10, type Bug, no labels: read-only account). | `./run.sh 10` steps 1 and 6 (D15); `evidence/j10-1.png`, `evidence/j10-6.png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

`./run.sh 10` from this folder (log in to the `demo` browser session first; another env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`).
How to re-run and read the result: `specs/README.md`. Verdicts: PASS · KNOWN (only defect-tagged checks failed) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 10 | `specs/j10-attachments.js` | 0–6 | a chat model (GPT-5.6-Terra); the owner may edit agent tools | D15 (steps 1, 6) | `12110007` KNOWN |

## Parity differences (by design / docs, not defects)

- Attachments is a switch in the agent Tools panel (Internal tools). The old app keeps it in the **+ Modules** menu.


## Corrected along the way


## Test data left on https://demo.elitea.ai project 18

- Agent `QA5-files-12110007` (269, version 317) and the agents of earlier runs (`QA5-files-<run>`).


