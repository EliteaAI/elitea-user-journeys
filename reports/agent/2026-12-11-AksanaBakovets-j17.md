> Published 2026-12-11 by AksanaBakovets. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/agent/`](../../evidence/agent/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-agent`.

# Parity round — agents: UJ-AGENT-017 (round 3)

QA: AksanaBakovets · New app: https://demo.elitea.ai project 18 · Old app: https://dev.elitea.ai project 761 · Date: 2026-12-11
Build: not exposed (code read at elitea-platform@152a0a25e, 2026-12-10)

Published alone; the other R3 journeys (J14, J15, J16, J18) are published with their own runs.

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J17 | UJ-AGENT-017 · Keep improving an agent people already chat with: save, version and switch without errors, keep its model | **PASS with defects** | **Yes.** With chat history present, Save, Save As Version `v2`, switching base ↔ v2 and Set as default raise no error; each version answers with its own marker (base `Ref: HIST2-…`, v2 `Ref: HISTV2-…`); the version list check-marks the selected version and the "Default" marker moves to v2 after "Set as default?"; the Shared model GPT-6-Luna (globe icon) survives reload; Model settings opens with Cancel / Apply. One Low defect: the first message to a version can be dropped without a notice while the test chat is being set up; a second Enter sends it (D18). | `12111652` `KNOWN` (D18 reproduced; earlier `12111445`, `12111353`, `12111348` FAIL: spec fixes, see below) · `evidence/j17-KNOWN.webm` |

## Evidence per journey

### J17 — UJ-AGENT-017 · Edit an agent with chat history: save, version, switch, default, model (verdict KNOWN → PASS with defects, 2026-12-11)

Spec `specs/j17-edit-agent-with-history.js`, final run `12111652` → `KNOWN` (D18 reproduced) · video `evidence/j17-KNOWN.webm` · result `evidence/j17.json`. Earlier runs `12111348`, `12111353`, `12111445` → `FAIL` (spec fixes: icon locators, a `beforeunload` prompt on reload, then the D18 tag). Browser session `demo17` (a new browser with the `demo` login state).
Fixtures: one fresh agent per run, `QA5-hist-<run>` (base + v2); ids in `evidence/j17.json`.
Old app: walked 2026-12-11, `old/j17-*.png` (DIFFERS: no Project/Shared indicator, Reasoning level instead of Creativity).

- Step 0 → agent seeded over the API; 3 test-chat exchanges each end `Ref: HIST1-…` (`evidence/j17-0.png`).
- Step 1 → the model list shows a globe (Shared) icon on every row (all demo models are shared from project 1); GPT-6-Luna picked, toolbar shows it at once; after Save + reload it is still GPT-6-Luna with the globe (`evidence/j17-1.png`, `evidence/j17-1-menu.png`). The **new app has the Shared indicator the old app lacks** (`old/j17-1a.png`), so it matches TMS 4230/4231 better.
- Step 2 → instructions → HIST2, Save: no error or override toast, Save disabled again, the test chat with history answers `Ref: HIST2-…` (`evidence/j17-2.png`, `evidence/j17-2-reply.png`). 0148 ✔.
- Step 3 → Save As Version `v2` (HISTV2): no error, the selector shows v2, the model is kept (`evidence/j17-3.png`). 0095 ✔.
- Step 4 → switch to base: no error, the reply is `Ref: HIST2-…`; switch to v2: no error, the list check-marks v2 (`evidence/j17-4-menu.png`). 0096, 3260 ✔. The v2 reply check passed in run `12111348`, but in run `12111353` the message was never sent: "And once more." stayed in the composer (`evidence/j17-4.png`). **Control** on the same agent (`notes/probe-j17.js`): after base → v2 the model chip stays filled at +0.5/2/5/15 s, and Enter sends; the reply ends `Ref: HISTV2-12111353` (`evidence/ctrl-j17-switch.png`). So it's a spec timing gap (Enter pressed while the test chat remounts after the switch), not a product defect. **Reproduction attempt (2026-12-11, user asked to confirm before filing):** `specs/ctrl-j17-switch-send.js`, runs `12111429` and `12111433` → `PASS`, **0 of 13 sends dropped**: 10 sends right after a switch with no wait, and 3 that replay run 12111353's exact sequence (base reply → v2 → open the version menu → Escape → send). Each reply carried the selected version's marker (`evidence/ctrl-j17-switch-send-PASS.webm`, `evidence/ctrl-j17-switch-send.json`). Not reproduced in those 13. **Then reproduced:** the `FORCE=1` run `12111445` dropped the v2 message again at step 4, and the root-cause control `ctrl-j17-slow-create` (`12111527`, conversation create held 4 s) dropped 3/3 and sent 0/3 without the hold. So it is a product defect, **D18** (Low): the first message is dropped while the test conversation is being created. Step 4's v2-reply check is now tagged `{ defect: 'D18' }`. The spec's wait for the model chip doesn't avoid it: the chip shows before the create finishes. The spec now waits for the test chat's model chip before sending; that version hasn't run yet because of the retry cap.
- Step 5 → version selector menu → **Set as default** (pin icon) → dialog "Set as default?" names v2 → Set as a default; after reload exactly one row, v2, carries "Default" (`evidence/j17-5.png`, `evidence/j17-5-menu.png`). 3261 ✔. (D1 is not involved: the marker appears after the explicit action.)
- Step 6 → Model settings for v2: modal "Model settings" with Reasoning effort (Low/Medium/High), Max tokens (Auto/Custom, max 128000), Cancel / Apply; Apply closes it, no error, still GPT-6-Luna after reload (`evidence/j17-6.png`, `evidence/j17-6-modal.png`). 0729 ✔. As in the old app, there is no Creativity slider (parity with old, differs from TMS 0226).
- Control run "same steps on a fresh agent with no history" (the plan's control): not needed, because no step 2–4 error appeared.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D18 | **Low** · [#3568](https://github.com/elitea-ng/elitea-platform/issues/3568) (2026-12-11, type Bug, no labels: read-only account; suggested P3) | **The first message in an agent's test chat is dropped without a notice when Enter comes while the test conversation is being created.** The text stays in the composer, no user message, no error; a second Enter sends it. After a version switch each version starts a new create, so J17 step 4 hits it. Journey: 2 of 4 runs (`12111353`, `12111445`). Held create (4 s): 3/3 dropped; not held: 0/3 (`ctrl-j17-slow-create` `12111527`). Normal speed: 0/27 (`ctrl-j17-switch-send`, `ctrl-j17-first-send`, `ctrl-j17-model-switch-send`). Root cause (elitea-platform `152a0a25e`): `AgentTestChat.tsx:111-113` starts `ensure()` on pointer/focus/key → `useAgentTestConversation.ts:139` `isCreating: true` → `ChatBox.helpers.ts:178-182` `disabledSend` → `useUserInputSendQuestion.hooks.ts:27` returns silently. v1 sends (`old/j17-4.png`). | `evidence/ctrl-j17-slow-create-held-1-after-enter.png`, `…-free-1-after-enter.png`, `evidence/j17-4.png`; draft `bugs/d18/body.md` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · Info = observation, no change asked.

## Repro

`./run.sh UJ-AGENT-017` (log in to the browser session first). Controls: `./run.sh ctrl-j17-slow-create` (D18 root cause), `ctrl-j17-switch-send`, `ctrl-j17-first-send`, `ctrl-j17-model-switch-send`.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 17 | `specs/j17-edit-agent-with-history.js` | 0–6 | the shared model GPT-6-Luna in the catalogue | — | `12111652` `KNOWN` (D18) |
| ctrl | `specs/ctrl-j17-switch-send.js` (switch version → send at once, ×8 + 5 s control) | 0–9 | a default chat model | — | `12111433` `PASS` (0/8 dropped; `12111429` 0/5) |
| ctrl | `specs/ctrl-j17-slow-create.js` (conversation create held 4 s vs not held) | 0–2 | a default chat model | D18 (step 1) | `12111527` `KNOWN` (3/3 dropped held, 0/3 not held) |
| ctrl | `specs/ctrl-j17-first-send.js` (first message per version, Enter at once vs 3 s) | 0–2 | a default chat model | D18 (step 1) | `12111514` `PASS` (0/8 dropped at normal speed) |
| ctrl | `specs/ctrl-j17-model-switch-send.js` (model picked in UI vs not, 3 rounds) | 0–4 | GPT-6-Luna | D18 | `12111518` `PASS` (0/6 dropped) |

## Parity differences (by design / docs, not defects)

- The model list shows a Project / Shared icon on each row (globe = shared); the old app shows none (`old/j17-1a.png`). The new app matches TMS 4230/4231 better.
- Model settings has Reasoning effort and Max tokens, no "Creativity" slider (old app: Reasoning level + Max Completion Tokens). Both differ from TMS 0226.

## Corrected along the way

- Step 4's v2-reply check was first read as a spec timing gap (1 of 2 runs). The control runs proved a product cause, so the check is now tagged D18. The expectation is unchanged.

## Test data left on https://demo.elitea.ai project 18

Agents `QA5-hist-<run>` (one per run), `QA5-swsend-<run>`, `QA5-first-a/b-<run>`, `QA5-msw-m/n-<run>`, `QA5-slowcreate-<run>`.

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F27 | verify J17 | prod build strips MUI icon `data-testid`s (`PublicIcon`, `CheckIcon`); `[data-testid="PublicIcon"]` found nothing → match the SVG path (`svg path[d*="17.93"]` globe = Shared model, `svg path[d^="M9 16.17"]` check = selected row) | 1 retry | gotcha | `ui-gotchas.md` | open |
| F28 | verify J17 | session collision again (J16 on `demo` while J17 started there: `beforeunload` dialog aborted J17's first run). Worked: `state-save` from `demo` → new `-s=demo17` → `state-load` → `RUN_SESSION=demo17` (as F26) | 1 run | tool | `_shared/harness/README.md` §Another env | open |
| F29 | verify J17 | after a version switch the agent test chat remounts and an Enter pressed at once can be dropped (text stays in the composer). Fix in the spec: wait for the test chat's `model-selector-name` before sending; worth porting to a `_ng.js` `testSend()` helper | 1 retry + 1 control | gotcha | `_shared/harness/lib/_ng.js` | open |
