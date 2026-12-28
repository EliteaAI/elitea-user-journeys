> Published 2026-12-28 by SamvelSimonyan. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/model_configuration/`](../../evidence/model_configuration/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-model_configuration`.

# model_configuration — top-6 user journeys on demo.elitea.ai (2026-12-28)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, the QA project) deliver the business value of
the old ELITEA model configuration (Settings → AI Providers, dev.elitea.ai the QA dev project)? Journeys and sources: `JOURNEYS.md`,
`FEATURE.md`, `SOURCES.md`. **Every verdict below was observed in the UI** and comes from a recorded run of the journey's
repro spec (`specs/jN-*.js`: video, a screenshot per step and a JSON result in `evidence/`). The models were added in the
UI (adding them is the journey); the chat marker is `Ref: MC-<run>`.

QA: SamvelSimonyan · started 2026-12-28 · Build: demo.elitea.ai **Version 8.1.0 · Server 8.1** (account menu); code read
at elitea-platform@c5e5e4d2a (main, 2026-12-28); old app dev.elitea.ai 2.0.8
Filed: already filed by SamvelSimonyan — #4824, #4825, #4826, #4833 (all open, no fix in v8.1.0 or main)
TMS coverage: all 68 model-settings + ai-configuration cases are mapped in `work/coverage.md` (journey tables or NOT RUN with a reason)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J1 | Add our own model and use it | **FAIL** | No. The model saves and Test connection reaches it, but the page marks it "Not usable" and chat doesn't list it (D1). Every shared chat model also refuses (D3), so no chat model answers in the QA project | `12281611` `KNOWN` · `evidence/j1-KNOWN.webm` |
| J2 | A wrong form tells me what is wrong | **FAIL** | No. Save with only a name stores a broken model and shows no message (D2); dev names each missing field | `12281620` `KNOWN` · `evidence/j2-KNOWN.webm` |
| J3 | Set the project's Default / High / Low model | **PARTIAL** | Yes for shared models: tier choice saves, survives reload, and a new chat starts on the Default. The project's own models are missing from every tier list (D1) | `12281627` `KNOWN` · `evidence/j3-KNOWN.webm` |
| J4 | Prove a model works before relying on it | **PARTIAL** | Test connection works like dev and gives a clearer error ("Model not found"). But the card still says "Not usable" after the model connected, and Check connections doesn't change that (D1) | `12281629` `KNOWN` · `evidence/j4-KNOWN.webm` |
| J5 | When a model refuses, the message says why | **FAIL** | No. Both models refuse "hi" with "The usage budget for this work is used up" / `MODEL_BUDGET_EXHAUSTED` while Usage shows Limit **Unlimited** (D3); dev answers "hi" | `12281631` `KNOWN` · `evidence/j5-KNOWN.webm` |
| J6 | See the page and pick a model | **PARTIAL** | Partly. The OpenAI Template tab works (base URL, server URL, project, code). The "Model" selector above Model Capabilities sends no request and is back to the Default after reload (D4); only LLMs and AI Credentials are shown — Embedding / Image / ASR / TTS sections and their Default selectors are missing while dev shows all seven | `12281746` `KNOWN` · `evidence/j6-KNOWN.webm` |

## Evidence per journey

**J1. Add our own model and use it** — spec `specs/j1-add-model-use.js`, run `12281611` → `KNOWN`, video `evidence/j1-KNOWN.webm`, result `evidence/j1.json`
- Step 0 → credential `Dial` listed (`evidence/j1-0.png`).
- Step 1 → form filled in the UI (`qa5-mc-12281611`, model `gpt-6-astra-2026-09-03`, `Dial`) → **"Connected in N s"** (`evidence/j1-1.png`).
- Step 2 → saved; card **"qa5-mc-12281611 Not usable • Local"** (`evidence/j1-2.png`); dev's own model shows "OK • Local" (`old/j1-1-cards.png`).
- Step 3 → chat "Select LLM Model": Claude Haiku 5.5, GPT-5.6-Terra, GPT-6-Luna, GPT-6.1-Sol; no project model (`evidence/j1-3.png`); dev lists `gpt-5.6-luna-2026-07-09` (`old/j1-3-chat-models.png`).
- Step 4 → control on GPT-5.6-Terra: **"The usage budget for this work is used up"**, `MODEL_BUDGET_EXHAUSTED` (`evidence/j1-4.png`, `notes/j1-refusal-details.png`).
- Control: `specs/diag-models.js` (`notes/diag-models.json`): all four shared models refuse the same way. So no chat model works in the QA project today (D3), separately from D1.
- Attempts: 1.

**J2. A wrong form tells me what is wrong** — spec `specs/j2-incomplete-save.js`, run `12281620` → `KNOWN`, video `evidence/j2-KNOWN.webm`
- Step 1 → only the display name typed; Save **enabled** (`evidence/j2-1.png`).
- Step 2 → Save: no message at all. The page goes to AI Providers (`?reveal="167"`), and the POST returned 201 with `ai_credentials: null` and no model name (`evidence/j2-2.png`).
- Step 3 → card **"qa5-mc-inc-12281620 Not usable • Local"**, no reason shown (`evidence/j2-3.png`).
- Dev: "Model name is required.", "Context window is required.", "Max output tokens is required." under the fields, and nothing saved (`old/j2-2-save-incomplete.png`).
- Control: J1 step 2 (all fields filled) saves and lists a card, so this is missing validation, not a broken save.
- Attempts: 1. An earlier interactive probe left model 165 `qa5-mc-ng-incomplete` (`notes/orient-ng-save-incomplete.png`).

**J3. Set the project's Default / High / Low model** — spec `specs/j3-tier-defaults.js`, run `12281627` → `KNOWN`, video `evidence/j3-KNOWN.webm`
- Step 1 → Low-tier: Claude Haiku 5.5 | GPT-6-Luna; project's `gpt-6-astra-2026-09-03` (Low Tier checked) missing (`evidence/j3-1.png`). Dev lists and selects its own Low-tier model (`old/j3-1-lowtier-list.png`).
- Step 2 → High-tier: GPT-5.6-Terra | GPT-6.1-Sol; project model missing (`evidence/j3-2.png`).
- Step 3 → Low-tier = GPT-6-Luna survives reload (`evidence/j3-3.png`).
- Step 4 → Default = Claude Haiku 5.5 survives reload; a new chat starts on Claude Haiku 5.5 (`evidence/j3-4.png`).
- Step 5 → Default restored to GPT-5.6-Terra (`evidence/j3-5.png`). Low-tier stays GPT-6-Luna: the list has no "None", same on dev.
- Attempts: 3. Try 1 FAIL: the spec's Escape didn't close the list. Try 2 FAIL: the spec tried to pick a "None" option that doesn't exist. Try 3 KNOWN. Earlier tries are in `evidence/attempts/`.

**J4. Prove a model works before relying on it** — spec `specs/j4-test-connection.js`, run `12281629` → `KNOWN`, video `evidence/j4-KNOWN.webm`
- Step 1 → **"Connected in N s"** on the saved model (`evidence/j4-1.png`). Dev: "Connected in 2.4 s" (`old/j4-1-test-ok.png`).
- Step 2 → unsaved name `qa5-no-such-model`: the old result clears, then **"Model not found"** (`evidence/j4-2.png`). Dev: "Wrong API protocol or route: Error code: 404" (`old/j4-2-test-bad.png`).
- Step 3 → after Cancel the name is unchanged (`evidence/j4-3.png`; dev `old/j4-3-unchanged.png`).
- Step 4 → Check connections; the card still says **"Not usable • Local"** (`evidence/j4-4.png`). Over the API, `check_stored_connection` returns 400 `unsupported_type` for `llm_model`.
- Attempts: 1.

**J5. When a model refuses, the message says why** — spec `specs/j5-refusal-message.js`, run `12281631` → `KNOWN`, video `evidence/j5-KNOWN.webm`
- Step 0 → Usage: spent $1.02, Limit **Unlimited**, "This project has no enforced spend ceiling this period" (`evidence/j5-0.png`, `notes/usage-16.png`).
- Step 1 → "hi" on Claude Haiku 5.5 and on GPT-5.6-Terra: both **"The usage budget for this work is used up. Refusals are reported to your administrators. View project usage"**, `MODEL_BUDGET_EXHAUSTED` (`evidence/j5-1-1.png`, `j5-1-2.png`).
- Dev: "hi" on Anthropic Claude Haiku 5.5 → "Hi! What would you like to do? …" in 2.0 s (`old/j5-1-dev-reply.png`).
- Attempts: 1.

**J6. See the page and pick a model** — spec `specs/j6-page-picker.js`, run `12281746` → `KNOWN`, video `evidence/j6-KNOWN.webm`
- Step 0 → sections shown: **LLMs | AI Credentials** only (`evidence/j6-0.png`). Dev: LLMs, Embedding, Vector Storage, Image Generation, ASR, TTS, AI Credentials, each with shared models (`old/cov-1-page.png`). NG renders no section that has no row of the project (`ConfigurationSection.tsx:165`), though the shared catalogue has an embedding model.
- Step 1 → OpenAI Template tab: OpenAI-BaseURL, Server URL, Project ID, Model, Python code (`evidence/j6-1.png`). Dev has the same block on Settings → General, plus "OpenAI-Project" (`old/j6-1-settings-landing.png`).
- Step 2 → "Model" = GPT-6.1-Sol: the chips follow, **no request is sent**, and after reload the selector shows GPT-6.1-Terra again (`evidence/j6-2a.png`, `j6-2b.png`). Root cause: the selector is local state only (`useModelConfigurationLayer.ts` `selectedModel`/`onSelectModel`, #80 item 4). The Default dropdown on the same page does send `POST /configurations/models/<pid>` (J3 step 4).
- Step 3 → Default unchanged (`evidence/j6-3.png`).
- Attempts: 1.

## Defects / quality findings

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | **High** | **A model the project adds is "Not usable" and can't be picked anywhere** (#4826, open). Reproduced 4/4 on 3 models (164, 19 and the new `qa5-mc-12281611`): missing from chat, Default, High-tier and Low-tier. Test connection on the same model passes ("Connected in N s"), and the page never says why it is not usable. Dev lists its own model as "OK • Local" in chat and in Low-tier. Root cause: the model catalogue reads only `status_ok = true` rows (`services/elitea-main/internal/db/queries/configurations.sql:150`). Admission leaves a new model at false when the project may not own LLMs (`ELITEA_ALLOW_PROJECT_OWN_LLMS=false` → `CurrentProviderRefusedByPolicy`), when the name is empty, or when resolution fails (`internal/application/configurations/provider_admission.go:118-146`). The refusal reason is never shown in the UI. Business impact: a project can't use its own model. | `./run.sh 1` (steps 2–4), `./run.sh 3` (steps 1–2), `./run.sh 4` (step 4); `evidence/j1-2.png`, `j1-3.png`, `j3-1.png`, `j4-4.png`; dev `old/j1-1-cards.png`, `old/j1-3-chat-models.png`, `old/j3-1-lowtier-list.png` |
| D2 | **Medium** | **Saving an incomplete model shows no message and stores a broken model** (#4825, open). Save is enabled with only the display name; the POST returns 201 with `ai_credentials: null` and no model name; the page goes to the list with a "Not usable" card. Reproduced 2/2 (165, 167). Dev blocks it with "Model name is required." etc. Root cause: the form does no required-field check before the POST, and the server accepts the row (admission refuses it later, silently). On a failed save, `credentialError.ts:57-77` maps the server message only onto fields it can match, or onto every `url` field, else shows "Failed to save credential", so the server's own reason is lost. | `./run.sh 2` (steps 2–3); `evidence/j2-2.png`, `j2-3.png`; dev `old/j2-2-save-incomplete.png` |
| D3 | **High** | **Every chat in the QA project is refused as "usage budget … used up" / `MODEL_BUDGET_EXHAUSTED` while the project budget is Unlimited** (#4824, open). Reproduced on 4/4 shared models (diag) plus 2/2 in J5. Usage shows Limit Unlimited and "no enforced spend ceiling". The text sends the user to Usage, which can't fix it. Root cause (from #4824's code check): `elitea-llm-gateway/internal/llmproxy/httpio.go:161` (`statusAndType`/`isBudgetError`) turns a provider 402 / `insufficient_quota` into the same unscoped budget error. Business impact: no chat works and the message hides the real cause. | `./run.sh 5` (step 1); `evidence/j5-0.png`, `j5-1-1.png`; `notes/diag-models.json`; dev `old/j5-1-dev-reply.png` |
| D4 | **Medium** | **The "Model" selector on AI Providers sends no request, so the pick is lost on reload** (#4833, open). Reproduced 2/2 (interactive probe + J6). The selector sits above Model Capabilities next to the Default / High / Low dropdowns, so it reads as the project model; the chips change, nothing is saved, and reload shows the Default again. Dev has no such selector; its tier dropdowns save on change. Root cause: `selectedModel`/`onSelectModel` in `useModelConfigurationLayer.ts` is page state that only drives the capability chips. Expected (#4833): auto-save on change or a Save button, or a label that says it only previews capabilities. | `./run.sh 6` (step 2); `evidence/j6-2a.png`, `j6-2b.png`; `notes/4833-after-change.png`, `notes/4833-reload.png` |

Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `demo` browser session first; another env:
`RUN_BASE=… RUN_PID=… RUN_SESSION=…`). Verdicts: PASS · KNOWN (only defect-tagged checks failed) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 1 | `specs/j1-add-model-use.js` | 0–4 | AI credential `Dial` serving `gpt-6-astra-2026-09-03` (SPEC_VARS CRED_TITLE, MODEL_NAME) | D1 (steps 2–4) | `12281611` `KNOWN` |
| 2 | `specs/j2-incomplete-save.js` | 0–3 | nothing | D2 (steps 2–3) | `12281620` `KNOWN` |
| 3 | `specs/j3-tier-defaults.js` | 0–5 | a project model with High + Low tier (OWN_MODEL); shared GPT-6-Luna, Claude Haiku 5.5 | D1 (steps 1–2) | `12281627` `KNOWN` |
| 4 | `specs/j4-test-connection.js` | 0–4 | a project model its provider serves (OWN_MODEL) | D1 (step 4) | `12281629` `KNOWN` |
| 5 | `specs/j5-refusal-message.js` | 0–1 | nothing (MODELS) | D3 (step 1) | `12281631` `KNOWN` |
| 6 | `specs/j6-page-picker.js` | 0–3 | two usable shared LLMs (PICK = GPT-6.1-Sol) | D4 (step 2) | `12281746` `KNOWN` |

## Parity differences (by design / docs, not defects)

- Card status: dev shows "OK / In Progress • Local/Shared" (old docs); NG shows "Not usable • Local" with no reason (part of D1).
- Test connection with a wrong model name: dev says "Wrong API protocol or route: Error code: 404"; NG says "Model not found", which is clearer. TMS ELITEA-4162 matches NG.
- The OpenAI template moved from Settings → General (dev) to an "OpenAI Template" tab on AI Providers; NG drops the "OpenAI-Project" field (ELITEA-2394).
- NG shows a model-kind section only when the project has a row of that kind; dev always shows all seven (ELITEA-2392). Not filed yet — see Questions.
- Low-tier / High-tier can't be reset to "None" once set, on dev and on NG alike.
- NG's `check_stored_connection` doesn't support `llm_model` (400 `unsupported_type`); the form's Test connection does.

## Corrected along the way

- J3 step 5 "restore Low-tier to None" → "restore Default only". There is no None option on either app (dev checked), so the Low-tier choice can't be undone.
- J4 step 2 expected "model not found" (TMS 4162); dev actually shows "Wrong API protocol or route: Error code: 404". The NG text matches the TMS, so the row is marked TMS OUTDATED on the dev side.

## Test data left on https://demo.elitea.ai

- the QA project LLM models (all "Not usable"): `qa5-mc-ng-incomplete` (165, probe), `qa5-mc-12281611` (166, J1), `qa5-mc-inc-12281620` (167, J2) — plus the existing 19 and 164.
- the QA project Low-tier default is now GPT-6-Luna (was empty; the UI can't clear it). Default model restored to GPT-5.6-Terra.
- Chats in the QA project: about 9 short "pong"/"hi"/"Ref: MC-…" chats.
- dev.elitea.ai the QA dev project: no changes (the edits on model 166 were cancelled; one "hi" chat).

Filed earlier by the user: elitea-ng/elitea-platform #4824, #4825, #4826, #4833 (all open). The round adds evidence; nothing new filed.
Open question for the owner: is hiding the Embedding / Image / ASR / TTS sections (and their Default selectors) when the project has no own row by design? On dev the shared models of those kinds are listed and a Default can be picked.

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | investigate §0 (`init.sh model_configuration`) | `sources.py` has no key for AI providers / model configuration: SOURCES.md came back empty (keyword `model_configuration` matches no file). The real names are `ai-configuration` (NG web), `ai-providers` (old docs, old route), `model-settings` (TMS dir), `llm_model` (type). | 6 calls to find the sources by hand | mapping | `_shared/scripts/sources.py` FEATURES: add `"model_configuration": {"kw": r"ai-?provider|ai-?configuration|model-?(configuration|settings)|llm_model", "tms": ["model-settings"], "repos": ["configurations"]}` | open |
| F2 | journeys §3 (old walk) | dev's chat page shows tip pop-ups ("ELITEA Tips Advent", "New GPT Models") that cover the model selector; clicking their close buttons didn't stop new ones; the model list was read from the listbox snapshot instead. | 4 calls | gotcha | `_shared/references/old-app-exploration.md` §UI facts: "dev chat shows stacked promo pop-ups over the composer; read the model list from `snapshot` → `listbox`, not from a screenshot" | open |
| F3 | verify J3 | NG's tier select (MUI) list doesn't close on Escape. The next click on another select timed out after 30 s, and the run counted as a FAIL toward the retry cap. | 1 retry | gotcha | `_shared/references/ui-gotchas.md`: "Settings → AI Providers tier selects: Escape leaves the list open; click the page title to close it" | open |
| F4 | verify J3 | the plan assumed a tier can be reset to "None"; neither app offers it, so a spec that changes a tier can't restore it. | 1 retry | rule | `verify-ng-application` fixture rules: "check a revert path exists before changing a project-level setting" | open |
| F5 | verify J1 | the only working check for "does chat work at all" was a diag over every shared model: chat on demo the QA project is refused for every model (D3), which hides D1's step 4. | 2 calls | gotcha | `_shared/references/verdict-rules.md` §control: "when the control model itself refuses, record the refusal code as the env state and keep the journey's own checks" | open |
| F6 | publish (`publish.py`) | area `model_configuration` (the user's name) gives IDs `UJ-MODEL_CONFIGURATION-NNN`, which `ID_RX` (`UJ-[A-Z0-9]+-`) rejects, and `next_id`/the README template suggest exactly that form. Used `UJ-MODELCONFIG-NNN` with AREA=model_configuration. | 1 dry run | gotcha | `_shared/scripts/publish.py` `next_id` + README template: drop `_`/`-` from the area for the ID prefix (`area.upper().replace('_','')`), and say so in `document-user-journeys` SKILL §ID | proposed |
