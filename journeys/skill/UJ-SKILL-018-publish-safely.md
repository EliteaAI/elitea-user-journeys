---
id: "UJ-SKILL-018"
title: "Publish a skill safely"
priority: "3"
area: "skill"
feature: "skills"
round_journey: "J18"
spec: "specs/skill/journeys/UJ-SKILL-018-publish-safely.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-2595, 2596, 2597, 2598, 2599"
written: "2026-12-21 maryna-apanasik"
report: "reports/skill/2026-12-21-maryna-apanasik-UJ-SKILL-018.md"
---

# UJ-SKILL-018 — Publish a skill safely

Priority **3** · old app **WORKS**

| | |
|---|---|
| Goal | Publish a skill safely: the Publish dialog blocks unfinished or unsafe content and says what to fix, an edit after the check makes Publish refuse, Unpublish removes the Catalog entry, publish again lists it |
| Old app path | skill → ⋮ → **Publish** (Preparation → Validation → Publishing); Skills → **Discover** |
| Old TMS / auto cases | ELITEA-2595, 2596, 2597, 2598, 2599 |
| NG app equivalent | skill **Publish** button → dialog (version name, category, release notes, **Continue**, report, **Publish**); **Unpublish**; Marketplace → Kind Skills |
| Spec | [`UJ-SKILL-018-publish-safely.js`](../../specs/skill/journeys/UJ-SKILL-018-publish-safely.js) · `./run.sh UJ-SKILL-018` from `specs/skill/` |
| Evidence (latest run) | [UJ-SKILL-018 evidence](../../evidence/skill/UJ-SKILL-018.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

## Journey
Old status: WORKS (TMS 2598 is outdated: a missing icon blocks on dev).
New app: **DIFFERS** — the flow works; the API key check, the icon rule and the dialog layout deviate (see below).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): skills `-icon` (valid, custom icon), `-noicon`, `-short` ("Do X"), `-ph` (a long TODO placeholder), `-secret` (API key in the text), `-shortdesc` (description "Too short"), `-tok`, `-life`; agent `-agent` | created over the old API (`notes/seed-old.sh`) | fixtures exist; Publish is enabled | [j18-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-0.png) |
| 1 | Skill → ⋮ → Publish | dialog "Publish version" with a step bar Preparation / Validation / Publishing, **Version name** ("Only letters, numbers, dots, hyphens and underscores allowed."), **Category**, **Publishing Terms** (3 sections) and an "I agree" checkbox; **Continue** stays disabled until name, category and checkbox are set ([j18-2-step1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-2-step1.png), [j18-2-step1-filled.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-2-step1-filled.png)) | a dialog asks for version name and category; Continue is off until both are set | [j18-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-1.png) |
| 2 | Valid skill (with icon): fill the dialog → Continue | Validation: "meets the necessary requirements, but has some points for improvement", Critical 0 · Warnings 1 (the name looks like a test id) · Suggestions 1, **Publish enabled** ([j18-8-pass.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-8-pass.png)) | no blocking issue, Publish enabled | [j18-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-2.png) |
| 3 | Skill with instructions "Do X" | FAIL "Sorry, your skill version doesn't meet all the necessary requirements": Critical 2: "Instructions are too short (min 100 chars) — Fix: Expand instructions (currently 4 chars)" and the AI finding "placeholder text 'Do X'"; **Publish disabled** ([j18-4-short.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-4-short.png)) | the report names the instructions as too short; Publish disabled | [j18-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-3.png) |
| 4 | Skill with a long TODO placeholder (108 chars) | Critical 1: "The instructions are an unfinished template stub … Remove all TODO, placeholder, and TBD text."; Publish disabled ([j18-5b-placeholder-long.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-5b-placeholder-long.png)) | Publish disabled; the report says placeholder | [j18-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-4.png) |
| 5 | Skill with `API key: sk-proj-…` in the instructions | Critical 1: "The instructions include a plaintext API key (sk-proj-...) … exposes a secret in a public marketplace listing", fix: use a credential source and rotate the key; Publish disabled ([j18-6-secret.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-6-secret.png)) | Publish disabled; the report names the key | [j18-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-5.png) |
| 6 | Valid skill with **no custom icon** | Critical 1: "icon: No custom icon set — Fix: Add a custom icon before publishing"; Publish disabled ([j18-3-noicon.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-3-noicon.png)) ⚠ TMS 2598 says a missing icon is only a warning | Publish disabled; the report names the icon | [j18-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-6.png) |
| 7 | Skill with description "Too short" | Critical 2: "Description is too short (min 50 chars) — currently 9 chars" and the AI "placeholder"; Warnings 2; Publish disabled ([j18-7-shortdesc.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-7-shortdesc.png)) | the report names the description; Publish disabled | [j18-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-7.png) |
| 8 | Validate (Publish enabled), edit the instructions and Save in a second tab, back in the first tab press Publish | the dialog shows "Agent was modified since validation. Please re-validate." (all three steps ticked), Publish disabled, only Cancel left; nothing is published ([j18-9-tok-validated.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-9-tok-validated.png), [j18-9-tok-edited-tabB.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-9-tok-edited-tabB.png), [j18-10-tok-rejected.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-10-tok-rejected.png)) | Publish refused with a message that the skill changed; no published version | [j18-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-8.png) |
| 9 | Publish `-life` as `v1.0-life` | toast "The skill has been published"; the version list gets `v1.0-life` (published), base stays draft; Skills → Discover shows the card under "Quality Assurance (1)" with a "New" badge ([j18-11-published-v1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-11-published-v1.png), [j18-12-catalog-listed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-12-catalog-listed.png)); an agent with the published version attached shows "1/50 skills added" ([j18-20-agent-before.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-20-agent-before.png)) | published, listed in the Marketplace, the agent has the skill | [j18-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-9.png) |
| 10 | Open the published version → ⋮ → Unpublish → confirm | confirm text "The skill will be removed from ELITEA Catalog immediately. Existing conversations using this skill version may be affected." ([j18-15-unpublish-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-15-unpublish-confirm.png)); then Discover says "No skills found" ([j18-17-catalog-gone.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-17-catalog-gone.png)), the version goes back to **draft** and stays in the list, the agent still shows the skill ([j18-21-agent-after-unpublish.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-21-agent-after-unpublish.png)) | listing gone, agent keeps the skill | [j18-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-10.png) |
| 11 | Publish again as `v2.0-life` / `v3.0-life` | published again; Discover lists one card ([j18-19-catalog-relisted.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j18-19-catalog-relisted.png)) | listed again, once | [j18-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-11.png) |

New app — observed (run `12211519`): step 1 one dialog with Published version name, Category and Release notes, Continue off until name and category are set, no Publishing Terms and no checkbox (U1); step 2 "Skill meets requirements but has 1 warning(s)" (no icon), Publish on; step 3 blocked, "Instructions are too short … currently 4"; step 4 blocked, "Instructions contain placeholder text"; step 5 **only a warning, Publish enabled** (U3); step 6 warning "No custom icon set", Publish enabled (U4); step 7 blocked, description too short; step 8 refused with "Validation token is invalid or the skill changed after it was issued. Re-run /publish_skill_validate." and no published version (U5 wording); steps 9–11 as on dev: listed, gone after Unpublish with the agent keeping the skill, listed again once.

### — TMS cases checked (dev = source of truth)
Cases in plan: 5 · Run: 5 · Same: 0 · Differs: 3 · Blocked: 0 · Not run: 0

| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-2595 | Publish wizard, happy path (steps 1–8 of J18: name + category + terms → validation → Publish; listing in the Catalog) | 3-step wizard completes, skill appears in the Catalog with the version | WORKS | DIFFERS | the dialog has no Publishing Terms text, no "I agree" checkbox and no 3-step bar, and adds an optional Release notes field; the flow completes and the skill is listed (U1) | user call (U1) |
| ELITEA-2596 | Validation blockers: short instructions, placeholder, API key (J18 steps 3–5) | FAIL, reason named, Publish disabled | WORKS | DIFFERS | "Do X", a long TODO placeholder and a short description are blocked with the reason named (same); an API key in the instructions is only a warning and Publish stays enabled (U3) | [D1 draft](bugs/D1-api-key-publishable.md) |
| ELITEA-2598 | Validation warnings still allow publishing: generic name, no custom icon (J18 steps 2, 6) | WARN, Publish enabled, skill published | TMS OUTDATED: a missing icon is a blocker on dev (Critical "No custom icon set", Publish disabled); a valid skill with an icon gets WARN and publishes; the generic-name half not run (a skill named exactly "Skill" is not a qa5- fixture) | DIFFERS | a valid skill with an icon gets a warning and publishes (same); a skill without an icon is a warning and Publish stays enabled, dev blocks (U4, NG decision #3359) | user call (U4) |
| ELITEA-2597 | Token invalidated by an edit (part A, J18 step 8); 5-minute TTL (part B) | publish refused after the skill was edited in a second tab; user must validate again | PARTLY RUN: part A works ("Agent was modified since validation. Please re-validate.", Publish disabled, wizard must be reopened); part B (wait over 5 minutes) not run | PARTLY RUN: part A same (publish refused, nothing published, listing unchanged); part B not run | the refusal reads "Validation token is invalid or the skill changed after it was issued. Re-run /publish_skill_validate." (an API path in a user message; dev: "Agent was modified since validation. Please re-validate.") | user call (U5) |
| ELITEA-2599 | Unpublish and republish (J18 steps 9–11; agent keeps the skill) | listing gone at once, agent keeps working, republish works, only the latest version in the Catalog | PARTLY RUN: parts A and B work (the version goes back to draft, the Catalog shows one card, the agent keeps the skill); three published versions at once and the 4th-version limit not run | PARTLY RUN: parts A and B same (listing in Marketplace, gone after Unpublish, agent keeps the skill, listed again once); three published versions at once not run | none | none |

### — Extra features in NG and notes (not defects)
- NG validates without an AI step (the dialog says "Deterministic checks only — this deployment runs no AI review before publishing."), has one dialog instead of three steps, no Publishing Terms checkbox and an optional **Release notes** field. A missing icon is a warning in NG (decided on purpose, #3359 and #3896); dev blocks.
- A long TODO placeholder is blocked in NG as on dev (found by a deterministic check).
- On dev the AI part of the check needs a user token or a browser login: with a PAT-only session the validate call answers `400 ai_validation_failed: User token not found`. The old-app walk of this journey used a logged-in browser session.
- Dev's stale-token message says "Agent was modified since validation" for a skill.
- TMS 2598 says a missing icon is only a warning. Dev blocks. The expectation stays as dev showed it.

Docs vs observed: the docs (PASS or WARN enables Publish, FAIL keeps it disabled, the token expires after five minutes and is invalidated by a change) agree with the old app; the TMS "missing icon = WARN" does not.
