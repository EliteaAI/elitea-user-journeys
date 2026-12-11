---
id: "UJ-GUARDRAIL-007"
title: "An admin blocks agent publishing: Publish is refused for an ordinary user outside the exception projects, and works again when the block is off"
priority: "2"
area: "guardrail"
feature: "guardrails"
round_journey: "J7"
spec: "specs/guardrail/journeys/UJ-GUARDRAIL-007-block-agent-publishing.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: ""
written: "2026-12-09 dzianisslava"
report: "reports/guardrail/2026-12-09-dzianisslava.md"
---

# UJ-GUARDRAIL-007 — An admin blocks agent publishing: Publish is refused for an ordinary user outside the exception projects, and works again when the block is off

Priority **2** · old app **WORKS**

| | |
|---|---|
| Spec | [`UJ-GUARDRAIL-007-block-agent-publishing.js`](../../specs/guardrail/journeys/UJ-GUARDRAIL-007-block-agent-publishing.js) · `./run.sh UJ-GUARDRAIL-007` from `specs/guardrail/` |
| Evidence (latest run) | [UJ-GUARDRAIL-007 evidence](../../evidence/guardrail/UJ-GUARDRAIL-007.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/guardrail.md) |

Precondition (not set by the spec): old app Admin › Guardrails (Features › Publishing) › Block Agent Publishing on, exceptions empty or not containing the user's project (TMS ELITEA-0012, 0015, 0020); new app Admin › Features › Agent Publishing (docs `features-and-configuration.mdx`: "Block agent publishing platform-wide, restrict it to named projects"). The QA has no admin role on demo and did not call the admin API there.

| Step | Action (UI) | Old app — observed | New app — expected / observed on demo | New evidence file |
|---|---|---|---|---|
| 0 | Seed an agent over the API | agent `QA5-pubblock-<stamp>` | agent `qa5-pubblock-<run>` | [j7-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-0.png) |
| 1 | Open the agent, open the version actions (three-dot) menu | blocked: Publish greyed out; off: Publish enabled | docs: Publish is visible; with a policy it may be disabled with a tooltip. **Observed: Publish is a normal enabled item** (no `aria-disabled`, no tooltip) | [j7-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-1.png), `j7-1-menu.png` |
| 2 | Probe the policy as the user: publish request for a version that cannot exist | blocked: 403 `publishing_blocked`; off: not 403 | the new endpoint checks the guardrail first (`handler.go` Publish): 403 = blocked. **Observed: 404 "version not found" = not blocked for project 35** (read 2026-12-11: Admin › Configuration › Agent Lifecycle, Low tier, needs 0 approvals, so publishing is single-click; Admin › Features › Agent Publishing not read) | [j7-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-2.png) |
| 3 | Click Publish, fill name, category, terms, Continue | blocked: not possible (item disabled); off: wizard opens | the wizard opens and validates: **FAIL** (my one-line agent: instructions too short, no tags) — a validation result, not a policy answer | [j7-3-wizard.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-3-wizard.png), `j7-3-prepared.png`, `j7-3-validation.png` |
| 4 | Confirm Publish | blocked: n/a | **not clicked**: the probe saw no refusal, so the click could publish; the spec clicks only when the probe got 403 | [j7-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-4.png) |
| 5 | Control: Save | works | Save enabled, then disabled again after saving | [j7-5-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-guardrail/UJ-GUARDRAIL-007-5-saved.png) |

Docs vs observed: TMS 0012/0015/0020 (Publish disabled, click has no effect) are met by v1. TMS 0013/0018 expect a plugin reload after Save; on dev the new value applied with no reload step on the QA side. New docs `publishing.mdx` say the disabled item carries a policy tooltip; the new web code has no disabled state for agents at all (only skills: `SkillPublishButtons.tsx`), so a blocked agent publish would show up only as an error after the wizard (`publish-error`).
Differences seen in code, not provable on demo without a block: (a) v1 disables Publish and refuses `publish_validate` with 403; the new `PublishValidate` handler has no guardrail check, so the wizard validates, and the refusal comes only at the final Publish; (b) no plugin reload in the new app (live enforcement, e2e `admin.agent-publishing-guardrails.spec.ts`).
Not covered: changing the demo policy (the QA only reads it), Admin › Features › Agent Publishing (not read), exception projects, the toggle off→on in the new app, the final Publish refusal text in the new app, skill publishing, Publish Validation Rules prompt (TMS 0011), admin screens (0014, 0016, 0017, 0018, 0019).
