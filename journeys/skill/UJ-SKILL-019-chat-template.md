---
id: "UJ-SKILL-019"
title: "Start chats from a template with a skill"
priority: "3"
area: "skill"
feature: "skills"
round_journey: "J19"
spec: "specs/skill/journeys/UJ-SKILL-019-chat-template.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-4401, 4402, 4403, 4404, 4405, 4406"
written: "2026-12-21 maryna-apanasik"
report: "reports/skill/2026-12-21-maryna-apanasik-UJ-SKILL-019.md"
---

# UJ-SKILL-019 — Start chats from a template with a skill

Priority **3** · old app **WORKS**

| | |
|---|---|
| Goal | An admin saves a set of chat participants, skills included, once; every new chat starts with them attached, and a single participant is active at once. |
| Old app path | Settings > General > Chat configuration > **Chat templates** > **+ Template** > participants picker > **Skills** tab > **Set as default** > New chat |
| Old TMS / auto cases | ELITEA-4401, 4402, 4403, 4404, 4405, 4406 |
| NG app equivalent | none found: no Chat templates section, no template in a new chat, API 404 |
| Spec | [`UJ-SKILL-019-chat-template.js`](../../specs/skill/journeys/UJ-SKILL-019-chat-template.js) · `./run.sh UJ-SKILL-019` from `specs/skill/` |
| Evidence (latest run) | [UJ-SKILL-019 evidence](../../evidence/skill/UJ-SKILL-019.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

The old app delivers the journey. NG has no chat templates (verdict: missing, D1, user call whether by design).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (old app, API): skills `qa5-j19-skill-rev`, `-notes`, agent `qa5-j19-agent` | created over the old API (ids 131, 132, 13); NG needs no fixtures | none | none |
| 1 | Settings > General: look for **Chat templates**; (old) **+ Template**, name, **Set as default**, participants picker → **Skills** tab → pick the skill, pick it again, Save | section **Chat templates 0 of 5** with **+ Template** ([j19-01-settings.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j19-01-settings.png)); picker tabs Agents, Pipelines, Toolkits, MCPs, Skills ([j19-04-skills-tab.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j19-04-skills-tab.png)); the picked skill stays listed as selected and a second click removes the chip, so no duplicate ([j19-06-skill-duplicate.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j19-06-skill-duplicate.png)); Save → toast "Template saved", card with **Default** badge, "1 participant" and a skill icon ([j19-08-template-list.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j19-08-template-list.png)) | a **Chat templates** section and a **+ Template** button in Settings > General | [j19-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-019-1.png) |
| 2 | Open a new chat | one-skill default template: composer "Reply to qa5-j19-skill-rev…", chip `skill / base`; a message is answered with step **Skill: qa5-j19-skill-rev** and `MARK-J19-REV` (`old/j19-09`, `old/j19-10`); agent + 2 skills: no active participant, "Type your message… # for assistants", rail shows 1 agent and 2 skills ([j19-11-newchat-multi.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j19-11-newchat-multi.png)) | the new chat applies the default template's participants | [j19-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-019-2.png) |
| 3 | Ask `GET /elitea_core/chat_templates/prompt_lib/<pid>/templates` | 200, list with `participants` (`entity_name` skill/agent) | 200 | [j19-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-019-3.png) |


Old-app walk only (not in the NG spec because NG has no template): delete a skill → the template loses it by itself, the card shows 2 participants, a new chat opens with the agent only and no toast (`old/j19-12`, `old/j19-13`); rename a skill → the editor chip shows the new name ([j19-14-editor-renamed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j19-14-editor-renamed.png)).

#### J19 — TMS cases checked (dev = source of truth)
6 cases run: 0 same, 6 differs.


| TMS id | Case / step | TMS expected | Dev (source of truth) | NG (demo) | Difference from dev | Bug |
|---|---|---|---|---|---|---|
| ELITEA-4401 | New chat from the default template with several participants: none active, then pick the skill (steps 1-10, J19 steps 1-6) | all pinned, no one active; skill becomes active and answers | WORKS | DIFFERS | no Chat templates in Settings > General, no template in a new chat, API 404 ([j19-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-019-1.png), `j19-2.png`, `j19-3.png`) | draft bugs/D1-no-chat-templates.md |
| ELITEA-4402 | Deleted skill is skipped, chat still opens (steps 1-10) | info toast "1 template participant(s) were skipped", agent only | TMS OUTDATED: skill deleted over the API; the template lost it by itself, new chat opened with the agent only and no toast ([j19-12-deleted-skill-newchat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j19-12-deleted-skill-newchat.png)) | DIFFERS | feature missing (as 4401) | draft bugs/D1-no-chat-templates.md |
| ELITEA-4403 | Deleting a skill removes it from every template (steps 1-10) | skill chip gone from templates A and B | PARTLY RUN: one template; chip gone, card shows 2 participants ([j19-13-list-hover.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j19-13-list-hover.png)) | DIFFERS | feature missing | draft bugs/D1-no-chat-templates.md |
| ELITEA-4404 | Renaming a skill updates its name in templates (steps 1-10) | chip shows the new name | PARTLY RUN: the editor chip shows the new name ([j19-14-editor-renamed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j19-14-editor-renamed.png)); icon and position not compared | DIFFERS | feature missing | draft bugs/D1-no-chat-templates.md |
| ELITEA-4405 | The same skill cannot be added twice (steps 1-10) | option disabled or grayed; one chip | TMS OUTDATED: option stays enabled and selected; clicking it again removes the chip, so one chip at most ([j19-06-skill-duplicate.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j19-06-skill-duplicate.png)) | DIFFERS | feature missing | draft bugs/D1-no-chat-templates.md |
| ELITEA-4406 | List cards and editor show skill icons and names (steps 1-10) | icon + name, Catalog badge | PARTLY RUN: card shows type icons and participant count (not names); project skill only, no Catalog skill ([j19-13-list-hover.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j19-13-list-hover.png)) | DIFFERS | feature missing | draft bugs/D1-no-chat-templates.md |


#### Extra features in NG and notes (not defects)
- NG Settings > General has other sections (AI configurations, Default modules, Send to cloud, Security signal excerpts); none for chat configuration.
- NG chats have the side panel "Let the model use project skills" and per-conversation Skills pins (see UJ-SKILL-017), the nearest NG way to bring skills into a chat; it is per chat, not a project default.
- D1 [#4237](https://github.com/elitea-ng/elitea-platform/issues/4237 "[BUG] Chat: chat templates (with the Skills participant tab) are missing in NG"): chat templates are missing in NG (filed 2026-12-21, P3).
