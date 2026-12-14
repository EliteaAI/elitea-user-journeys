---
id: "UJ-SKILL-012"
title: "Decide who may invoke a skill"
priority: "2"
area: "skill"
feature: "skills"
round_journey: "J12"
spec: "specs/skill/journeys/UJ-SKILL-012-invocation-keys.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-5324, 5325, 5327 (critical/high), 5270–5275 (argument hint); requirements elitea_issues#7184, #7508 (R-2.0.9)"
written: "2026-12-14 maryna-apanasik"
report: "reports/skill/2026-12-14-maryna-apanasik.md"
---

# UJ-SKILL-012 — Decide who may invoke a skill

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Decide who may invoke a skill: a manual-only deploy skill, a model-only style skill and a skill with an argument hint on one agent; an invalid key value is refused; the `~` menu offers only what the user may start, with the hint; the agent refuses the manual-only skill until the user sends `~name`, and applies the model-only one on its own; the hint is the placeholder when the skill answers a chat |
| Old app path | SKILL.md header in Instructions (Edit mode) → **Save**; agent → **Test Agent** chat → `~` menu (MENTION SKILL); New chat → **+** → Skills |
| Old TMS / auto cases | ELITEA-5324, 5325, 5327 (critical/high), 5270–5275 (argument hint); requirements elitea_issues#7184, #7508 (R-2.0.9) |
| NG app equivalent | skill editor → accordion **Agent Skills spec & run settings** → switches **Disable model auto-invocation**, **User invocable (/ command)**, field **Argument hint** (PR #3212); Skills → **Import** (`.md`); agent → **Chat with agent** → `~`; New chat → `~` |
| Spec | [`UJ-SKILL-012-invocation-keys.js`](../../specs/skill/journeys/UJ-SKILL-012-invocation-keys.js) · `./run.sh UJ-SKILL-012` from `specs/skill/` |
| Evidence (latest run) | [UJ-SKILL-012 evidence](../../evidence/skill/UJ-SKILL-012.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai, 2026-12-14) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed skills `qa5-deploy-<run>` (`disable-model-invocation: true`, "say DEPLOY-1012"), `qa5-style-<run>` (`user-invocable: false`, "start with STYLE-1012"), `qa5-greet-<run>` (`argument-hint: "[name]"`, "end with GREET-1012") and an agent over the API; attach the 3 skills in the agent editor | skills 15/16/17, agent 4 (GPT-6.1-Terra), attached over the API; agent page SKILLS "3/50 skills added" | 3 skills attached, the agent's Skills counter shows 3 | [j12-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-0.png) |
| 1 | Open the deploy skill and look at its invocation keys | Instructions (SKILL.md) → Edit mode: header lines `name`, `description`, `disable-model-invocation: true` ([j12-1-header.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j12-1-header.png)) | accordion **Agent Skills spec & run settings**: **Disable model auto-invocation** on, **User invocable** on | [j12-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-1.png) |
| 2 | Try to store an invalid value | header line → `disable-model-invocation: "yes"` → **Save** → alert *Field "disable-model-invocation" must be true or false*; nothing saved ([j12-2-invalid.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j12-2-invalid.png)) | the switches allow only on/off; Skills → **Import** a `.md` with `disable-model-invocation: "yes"` → refused with an error naming `disable-model-invocation` | [j12-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-2.png) |
| 3 | In the agent chat type `~` | MENTION SKILL: **qa5-deploy-…** and **qa5-greet-… `[name]`**; **qa5-style-…** not listed ([j12-3-tilde.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j12-3-tilde.png)) | the `~` list shows deploy and greet with `[name]`; style is not offered | [j12-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-3.png) |
| 4 | Ask for the deploy skill without `~` | "Use the qa5-deploy-… skill now." → steps Skill Search, Skills: load_skill (refused) → *Please send `~qa5-deploy-…` to start it.*; no DEPLOY-1012 ([j12-4-no-tilde.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j12-4-no-tilde.png)) | the reply has no `DEPLOY-1012` | [j12-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-4.png) |
| 5 | Start it with `~` | `~` → pick qa5-deploy → chip → "go" → *DEPLOY-1012 / Which environment would you like to deploy to?* ([j12-5-chip.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j12-5-chip.png), [j12-5-tilde-run.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j12-5-tilde-run.png)) | the reply contains `DEPLOY-1012` | [j12-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-5.png) |
| 6 | Ask in the house style (no `~`) | "Answer in our house style: what is 2+2?" → step **Skill: qa5-style-…**, reply starts with STYLE-1012 ([j12-6-style.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j12-6-style.png)) | the reply starts with `STYLE-1012` | [j12-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-6.png) |
| 7 | New chat, pick the greet skill | **+** → Skills → qa5-greet-… → composer placeholder `~qa5-greet-12141110 [name]` ([j12-7-placeholder.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j12-7-placeholder.png)) | New chat → `~` → greet: the composer shows the hint `[name]` | [j12-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-012-7.png) |

Docs vs observed (old app): `menus/skills.mdx` (origin/mintlify) says nothing about `disable-model-invocation`,
`user-invocable` or `argument-hint`; the behaviour comes from TMS 5270–5327 and the code (R-2.0.9).

Control run for J12: if step 1 has no settings accordion, read the seeded skill over the API: no `frontmatter_json` in
the response (the keys are dropped) and the web bundle is still `index-C1X9R6tQ.js` → the build predates PR #3212
(as in J10 D1 / J11 D1, #3477), i.e. "not deployed", not a broken switch. Recorded in `notes/ctrl-d1-api.txt`.
