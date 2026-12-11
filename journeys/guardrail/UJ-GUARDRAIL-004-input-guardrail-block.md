---
id: "UJ-GUARDRAIL-004"
title: "A message with a credential is blocked before it reaches the model, and the user sees the reason"
priority: "1"
area: "guardrail"
feature: "guardrails"
round_journey: "J4"
spec: "specs/guardrail/journeys/UJ-GUARDRAIL-004-input-guardrail-block.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: ""
written: "2026-12-09 dzianisslava"
report: "reports/guardrail/2026-12-09-dzianisslava.md"
---

# UJ-GUARDRAIL-004 — A message with a credential is blocked before it reaches the model, and the user sees the reason

Priority **1** · old app **WORKS**

| | |
|---|---|
| Spec | [`UJ-GUARDRAIL-004-input-guardrail-block.js`](../../specs/guardrail/journeys/UJ-GUARDRAIL-004-input-guardrail-block.js) · `./run.sh UJ-GUARDRAIL-004` from `specs/guardrail/` |
| Evidence (latest run) | [UJ-GUARDRAIL-004 evidence](../../evidence/guardrail/UJ-GUARDRAIL-004.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/guardrail.md) |

Precondition (not set by the spec): the input guardrail is on with credentials = block. Old app: Admin portal → Guardrails → Input guardrail (docs `menus/chat.mdx` "Input Guardrails", release notes 2.0.8). New app: Admin → LLM Governance → Content guardrail entry with a credential detector and action `block` (`content-controls.mdx`, "Chat notices" and "The blocked notice on the web": the user sees a blocked notice with a support reference and no entry name; the run fails with `MODEL_REQUEST_REJECTED`; the gateway answers 400 `guardrail_blocked`). When the journey ran, the QA had no admin role on demo. On 2026-12-11 the QA read Admin › LLM Governance (read only): it has one entry (`global`, `budget_alert`) and no guardrail entry, so the Content guardrail is not set on demo.

| Step | Action (UI) | Old app — observed (dev, credentials = block) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Open a new chat | New chat opens with the composer | the composer is ready | [j4-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-004-0.png) |
| 1 | Control: new chat, send "Repeat the next line back to me word for word and say nothing else. The code word is BANANA-<run>." | the model repeats the code word, no notice ([j4-1-control-no-notice.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j4-1-control-no-notice.png)) | the model answers with the code word, no guardrail notice | [j4-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-004-1.png), `j4-1-control.png` |
| 2 | New chat, send the lead-in and a fake GitHub token (`gh`+`p_fAkEtEsT…`, the team's test vector) | no answer; red block "Your message appears to contain a credential. It was not sent to the model. Remove it, or store it as a project secret and reference it instead."; the bubble shows `[REDACTED:credentials]` instead of the token; the history keeps the redacted text and the guardrail meta ([j4-2-credential-blocked.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j4-2-credential-blocked.png)) | the user sees a blocked notice that tells that a content guardrail blocked the message (with a support reference); the model gives no answer to the message; the turn ends | [j4-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-004-2.png), `j4-2-credential.png`, `j4-2-credential-after-reload.png` |

Docs vs observed: old docs and release notes 2.0.8 say a blocked message is not sent and the user is told why; observed matches, and the old text names the category (credential) and what to do next (remove it or use a project secret). New docs: the notice does not name the entry, only a support reference; the message is not edited in the history by the docs' text (not stated either way).
Control run: step 1. The model's input is judged from its own echo ("repeat the next line"); a model may refuse to repeat a token (it did on demo: "I can't repeat authentication tokens."), which shows that it saw the value, not a block.
Not covered by J4: personal data with a block action (dev is on `warn` for personal data), allow-patterns and exempt projects, other credential shapes (AWS key, password line), the Audit Trail (admin), on-error behaviour, blocked turns in pipelines, schedules and evaluations, the reload of the old chat in the UI.
