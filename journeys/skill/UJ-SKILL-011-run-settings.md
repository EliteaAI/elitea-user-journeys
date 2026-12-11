---
id: "UJ-SKILL-011"
title: "Tune how a skill runs"
priority: "1"
area: "skill"
feature: "skills"
round_journey: "J11"
spec: "specs/skill/journeys/UJ-SKILL-011-run-settings.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-3825 (merged regression), 4174, 4175, 4176, 4177, 4183, 3829 / 4192"
written: "2026-12-11 maryna-apanasik"
report: "reports/skill/2026-12-11-maryna-apanasik.md"
---

# UJ-SKILL-011 — Tune how a skill runs

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Tune how a skill runs: give the skill a fixed model with reasoning and max tokens, turn the project context off, see it all after a reload, test with it, keep it in a new version, and see that an agent with the skill still uses its own model |
| Old app path | skill page → Test panel model chip + ⚙ Model settings; **Run settings** → **Include project context**; **Save**; **Save As Version**; agent chat |
| Old TMS / auto cases | ELITEA-3825 (merged regression), 4174, 4175, 4176, 4177, 4183, 3829 / 4192 |
| NG app equivalent | skill editor → accordion **Agent Skills spec & run settings** → switch **Ignore project context**; no model control (Try uses the project default model, documented); **Test skill**; **New version**; agent chat |
| Spec | [`UJ-SKILL-011-run-settings.js`](../../specs/skill/journeys/UJ-SKILL-011-run-settings.js) · `./run.sh UJ-SKILL-011` from `specs/skill/` |
| Evidence (latest run) | [UJ-SKILL-011 evidence](../../evidence/skill/UJ-SKILL-011.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai 2.0.8, 2026-12-11) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed the skill `qa5-tune-<run>` ("End every answer with the line TUNE-1011.") and an agent over the API | skill `qa5-tune-12111501` (id 12), agent `qa5-tune-agent-12111501` (id 3, GPT-6.1-Terra) | both exist | [j11-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-0.png) |
| 1 | Open the skill, expand the run settings | **Run settings** (collapsed): hint "Used when this skill runs on its own (Run, API, chat participant). Agents that attach this skill use their own settings." + checkbox **Include project context** (checked) ([j11-2-runsettings-test.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j11-2-runsettings-test.png)) | accordion **Agent Skills spec & run settings** shows the switch **Ignore project context**, off | [j11-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-1.png) |
| 2 | Look for the skill's model | Test panel chip "Bedrock-GPT-6-Luna" (project default) → list Auto + 10 models ([j11-4-models.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j11-4-models.png)); ⚙ REASONING Low/Medium/High, MAX COMPLETION TOKENS Default/Custom ([j11-5-settings.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j11-5-settings.png)) | no model, reasoning or token control on the skill page (parity difference: Try runs on the project default model, `menus/skills.mdx:27`) | [j11-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-2.png) |
| 3 | Turn the project context off, **Save** | uncheck → **Save** → API `ignore_project_context: true` ([j11-8-context-off.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j11-8-context-off.png)); model Haiku 5.5 + High + 5000 saved the same way | switch on → **Save** succeeds | [j11-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-3.png) |
| 4 | Reload the page | chip Haiku 5.5, slider High, Custom 5000, checkbox unchecked ([j11-9-persisted.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j11-9-persisted.png)) | the switch **Ignore project context** is still on | [j11-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-4.png) |
| 5 | Test the skill | Test panel on Haiku 5.5: reply "Claude / TUNE-1011", label "Anthropic Claude Haiku 5.5" ([j11-10-test-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j11-10-test-reply.png)) | **Test skill** opens a chat with the skill pinned; the reply ends with `TUNE-1011` | [j11-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-5.png) |
| 6 | Create version `v2` | **Save As Version** → `v2` → v2 opens: checkbox unchecked, chip Haiku 5.5 (API: same run_settings) ([j11-11-v2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j11-11-v2.png)) | version v2 opens with **Ignore project context** on | [j11-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-6.png) |
| 7 | Chat with an agent that has the skill | agent (GPT-6.1-Terra) → step **Skill: qa5-tune-12111501**, reply "Unknown TUNE-1011.", label **Bedrock-GPT-6.1-Terra** ([j11-13-agent-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j11-13-agent-reply.png)) | the reply ends with `TUNE-1011` and runs on the agent's model, not a skill setting | [j11-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-7.png) |

Docs vs observed (old app):
- docs L425 say "Changing only the model does not switch the mode, because ELITEA saves the model directly to the Skill
  version"; observed: the chip change enables **Save** and the API returned `run_settings: null` until Save.
- docs say nothing about the 4096-token minimum for reasoning models ("Minimum 4096 tokens required for reasoning models").

Control run for J11: if step 1 has no run-settings switch, open another skill section (e.g. **Files** tab or the
frontmatter switches `skill-disable-model-invocation-switch`) — absent too → the build predates PR #3212 (as on
2026-12-09, round j10 D1), i.e. "not deployed", not a broken switch.
