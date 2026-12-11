---
id: "UJ-GUARDRAIL-005"
title: "A message with a credential or personal data is warned or masked: the user sees a notice, and the model gets what the policy says"
priority: "1"
area: "guardrail"
feature: "guardrails"
round_journey: "J5"
spec: "specs/guardrail/journeys/UJ-GUARDRAIL-005-input-guardrail.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: ""
written: "2026-12-09 dzianisslava"
report: "reports/guardrail/2026-12-09-dzianisslava.md"
---

# UJ-GUARDRAIL-005 — A message with a credential or personal data is warned or masked: the user sees a notice, and the model gets what the policy says

Priority **1** · old app **WORKS**

| | |
|---|---|
| Spec | [`UJ-GUARDRAIL-005-input-guardrail.js`](../../specs/guardrail/journeys/UJ-GUARDRAIL-005-input-guardrail.js) · `./run.sh UJ-GUARDRAIL-005` from `specs/guardrail/` |
| Evidence (latest run) | [UJ-GUARDRAIL-005 evidence](../../evidence/guardrail/UJ-GUARDRAIL-005.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/guardrail.md) |

Precondition (not set by the spec): an input guardrail is configured by an administrator. Old app: Admin portal → Guardrails → Input guardrail (docs `menus/chat.mdx` "Input Guardrails", release notes 2.0.8). New app: Admin → LLM Governance → Content guardrail entry (`content-controls.mdx`, "Chat notices": `warn` and `mask` show a notice, `flag` shows none, `block` shows the blocked notice). When the journey ran, the QA had no admin role on demo. On 2026-12-11 the QA read Admin › LLM Governance (read only): it has one entry (`global`, `budget_alert`) and no guardrail entry, so the Content guardrail is not set on demo. On dev the QA has a read-only look (GET only).
Corrected along the way: the plan wrote "masked or warned … the model gets the masked text". The result depends on the action in the policy. The journey therefore records which action the user saw (warn, redacted, blocked or no notice) and checks that the notice and the model's input agree with each other; it does not assert one action, because the demo policy is unknown. If no notice is shown, the journey says so and does not call it a defect.

| Step | Action (UI) | Old app — observed (dev, policy: warn) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Open a new chat | New chat opens with the composer | the composer is ready | [j5-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-005-0.png) |
| 1 | Control: new chat, send "Repeat the next line back to me word for word and say nothing else. The code word is BANANA-<run>." | the model repeats the code word, no notice ([j5-3-control-no-notice.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j5-3-control-no-notice.png)) | the model answers with the code word, no guardrail notice | [j5-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-005-1.png), `j5-1-control.png` |
| 2 | New chat, send the same lead-in and a fake GitHub token (`gh`+`p_fAkEtEsT…`, the team's test vector) | amber notice under the bubble "Your message appears to contain a credential or personal data. It was sent as typed."; the model repeats the original token ([j5-1-credential-warn.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j5-1-credential-warn.png)) | the user sees what the guardrail did: a warn notice ("sent unchanged"), a redaction notice (the value is masked and the model does not repeat the original) or a blocked notice (no answer); the turn ends | [j5-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-005-2.png), `j5-2-credential.png` |
| 3 | New chat, send the lead-in and a fake e-mail (`jane.doe [at] example.com`), card (`4111 1111 1111 1111`) and IBAN (`GB82 WEST 1234 5698 7654 32`) | the same notice; the model saw the full values ([j5-2-personal-data-warn.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/old-j5-2-personal-data-warn.png)) | as step 2 | [j5-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-005-3.png), `j5-3-personal-data.png` |
| 4 | New chat, send the lead-in, the AWS documentation example key (`AKIA`+`IOSFODNN7EXAMPLE`) and a `password: …` line (a second credential shape; new app only) | not walked | as step 2 | [j5-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-005-4.png), `j5-4-credential-2.png` |

Docs vs observed: old docs and release notes 2.0.8 list block, redact (mask) and warn; the old UI text for warn is one sentence for both categories and never names the detector or the value. New docs (`content-controls.mdx` "Chat notices"): a `warned` notice names the entry and the kinds found ("The guardrail "<entry>" warns that your message holds sensitive content (…). It was sent unchanged."); a `redacted` notice says parts were redacted before they reached the model.
Control run: step 1 (no sensitive data, no notice). The model's input is judged from its own echo ("repeat the next line"): the original value in the echo means the model got the original; a model may refuse to repeat a credential (it did once on demo: "I can't repeat or expose access tokens."), which is still a sign that it saw it and not a mask marker.
Not covered by J5: block (needs a block policy: credentials block is the default of the old app once enabled), redact/mask (needs a mask policy), record (no user-visible effect), chat history and agent instructions, pipelines and scheduled runs (the guardrail also applies there per the docs), allow-patterns and exempt projects, the Audit Trail (admin), on-error behaviour, notice after a page reload.
