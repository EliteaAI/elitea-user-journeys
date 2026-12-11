> Published 2026-12-11 by AksanaBakovets. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/agent/`](../../evidence/agent/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-agent`.

# agents — verification report (UJ-AGENT-013 only)

QA: AksanaBakovets · Env: https://demo.elitea.ai project 18 · Build: not recorded · 2026-12-11
Full round report: `demo-elitea/agents-j5/REPORT.md` (local). This copy holds only J13, for a single-journey publish.

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J13 | UJ-AGENT-013 · Welcome first-time users: a welcome message and chat starters lead them into a working conversation | **PARTIAL** | **Authoring works, the colleague's side doesn't.** The owner writes a welcome message and adds starters up to the limit (4), "+ Starter" is then disabled with the tooltip "You have reached the limit of chat starters", and Save keeps the welcome and all four starters in order after reload. But a new chat with the agent shows **neither the welcome message nor any starter tile**, so a colleague has nothing to click (D16). Control: the starter's text typed by hand reaches the agent and the reply carries `Ref: GREET-…`, so the agent and the model path are fine; only the welcome/tiles are missing. A legacy-style agent opens in the editor without errors. | `12111132` `KNOWN` · `evidence/j13-KNOWN.webm` |

## Evidence per journey

### J13 — UJ-AGENT-013 · Welcome and chat starters (verdict KNOWN → PARTIAL, 2026-12-11)

Spec `specs/j13-welcome-starters.js`, run `12111132` (retest; first verdict run `12110044`) → `KNOWN` · video `evidence/j13-KNOWN.webm` · result `evidence/j13.json`. Browser session `demo-j13` (a new persistent browser, at the user's request).
Fixtures: agents `QA5-greeter-12110044` (285, instructions end `Ref: GREET-12110044`) and `QA5-greeter-legacy-12110044` (286, two string starters). Earlier runs created 274 (`12110019`) and others (see Test data).
Old app: **not observed** (plan says "old walk pending"); judged against the plan's old-app column and TMS 0060, 4844, 4848, 4849, 4851, 0219, 0092.

- Step 0 → both fixtures created. API probe: a non-string starter (`["ok", 12345]`) is **refused with 400 `conversation_starters[1] must be a string`**, so TMS 0092 (non-string starter) cannot be seeded in the new app (parity difference) (`evidence/j13-0.png`).
- Step 1 → welcome typed, four starters added; the 4th row is the limit: "+ Starter" disabled, tooltip "You have reached the limit of chat starters". **No "4/N starters added." counter** (old app has it, 4844) (`evidence/j13-1.png`, `evidence/j13-1-starters.png`).
- Step 2 → Save → reload: welcome and all four starters kept, in order (`evidence/j13-2.png`).
- Step 3 → Chat with agent: empty chat shows only "Hello, Aksana! What can I do for you today?". **No welcome message, no starters** → D16 (`evidence/j13-3.png`).
- Step 4 → no tile to click (D16). Control: the same text sent by hand → user message shown, reply ends `Ref: GREET-12110044`, no LLM override error (`evidence/j13-4.png`, `evidence/j13-4-reply.png`).
- Step 5 → `#`-picking the agent into an existing chat adds it (model selector becomes the agent); no starters are offered (D16). The old app shows 3 tiles + "+N more" (4849). The old chat already had messages, so a fresh-chat participant case is not separately checked (`evidence/j13-5-after-add.png`, `evidence/j13-5.png`).
- Step 6 → legacy agent opens in the editor, both starters shown, no error page, no page errors (`evidence/j13-6.png`).
- Attempts: 6 runs. Spec fixes, each with a cause: `12110019` seed sent a non-string starter (API 400); `12110036`/`12110039` step 5 clicked the sidebar chat with the agent's name instead of the popup entry, then missed the "Share history" dialog check (it did not appear in the last run).

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D16 | **Medium** · [#3551](https://github.com/elitea-ng/elitea-platform/issues/3551) | **A new chat with an agent shows neither its welcome message nor its chat starters.** The editor saves both (step 2), but "Chat with agent" opens an empty chat ("Hello, Aksana! What can I do for you today?") and adding the agent with `#` offers no tiles. 4/4 runs (`12110032`, `12110036`, `12110039`, `12110044`). Control: sending the starter's text by hand works and the reply carries the marker, so only the display is missing. Cause **not confirmed**. The chat does mount the starters grid (`widgets/chat-box/ui/ChatBox.tsx:334`) and takes the welcome and starters from the participant's `version_details` (`widgets/chat-box/ui/hooks/useChatBoxParticipant.ts:36-45`, #1987/#1988, closed 2026-11-13). The agent API returns both for agent 285 (`GET /elitea_core/application/prompt_lib/18/285`). But after **Chat with agent** the page calls only `conversations` and `participants/138`, with no read of the agent's details, so the greeting has nothing to read (network list from a diag run; not proven as the cause). Old app: welcome shown, starter rows, "Show N more" (tms 4848, 4851, 4849). Impact: the feature can be set up but a colleague never sees it. Workaround: none for the colleague. | `./run.sh 13` steps 3-5 (D16); `evidence/j13-3.png`, `evidence/j13-5.png` |

## Repro

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 13 | `specs/j13-welcome-starters.js` | 0–6 (step 4 has a hand-typed control) | a default chat model | D16 (steps 3, 4, 5) | `12111132` `KNOWN` |

## Parity differences (by design / docs, not defects)

- **Starter limit is fixed at 4** (J13): the old app's limit is admin-configurable 1–10, default 5 (TMS 4840–4843); the new editor has `MAX_CONVERSATION_STARTERS = 4` (`shared/lib/limits.ts:24`). No "N/M starters added." counter; the only signal is the disabled "+ Starter" and its tooltip.
- **Non-string starters are refused by the API** (J13, TMS 0092): `POST` with `["ok", 12345]` → 400 `conversation_starters[1] must be a string`, so the old "UI must not crash on a bad starter" case can't be seeded; the editor test only covers string starters.

## Corrected along the way

Nothing.

## Test data left on https://demo.elitea.ai project 18

- J13 (runs 12110019–12110044, session `demo-j13`): agents `QA5-greeter-<run>` and `QA5-greeter-legacy-<run>` per run (e.g. 274, 285, 286), plus `QA5-greeter-bad-<run>` probes that the API refused (not created) and `QA5-diag-legacy*` probes (refused). Chats `QA5-greeter-<run>` and `Hello, plain model chat <run>` left in project 18. Nothing published.
