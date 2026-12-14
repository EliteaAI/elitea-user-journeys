---
id: "UJ-SKILL-013"
title: "Create a skill by asking in chat"
priority: "2"
area: "skill"
feature: "skills"
round_journey: "J13"
spec: "specs/skill/journeys/UJ-SKILL-013-create-skill-in-chat.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-3366 (automated), 3367, 3368–3372 (shared card), 5181, 5182, 5185, 5202, 5205"
written: "2026-12-14 maryna-apanasik"
report: "reports/skill/2026-12-14-maryna-apanasik-UJ-SKILL-013.md"
---

# UJ-SKILL-013 — Create a skill by asking in chat

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Create a skill by asking in chat: switch the builder module on, ask with full information (skill + link, no questions), ask with too little (a question card, answers → skill), and ask with the module off (no skill) |
| Old app path | chat **+ → Modules → Elitea Builder** (on by default) + **Ask User**; reply with a skill chip; chip ✎ opens the skill in a side Canvas |
| Old TMS / auto cases | ELITEA-3366 (automated), 3367, 3368–3372 (shared card), 5181, 5182, 5185, 5202, 5205 |
| NG app equivalent | chat **+ → Modules → Skills Builder** + **Ask User** (both off by default); reply with a skill link that opens `/app/skills/<id>` |
| Spec | [`UJ-SKILL-013-create-skill-in-chat.js`](../../specs/skill/journeys/UJ-SKILL-013-create-skill-in-chat.js) · `./run.sh UJ-SKILL-013` from `specs/skill/` |
| Evidence (latest run) | [UJ-SKILL-013 evidence](../../evidence/skill/UJ-SKILL-013.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

([j13-9-canvas.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j13-9-canvas.png)), missing information gives a 2-question card and then the skill ([j13-12-after-submit.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j13-12-after-submit.png)), the
module off creates nothing ([j13-14-off-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j13-14-off-reply.png)). Two old-app side effects: an existing skill whose description
matches the request is run instead of creating a new one ([j13-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j13-5-reply.png), first try empty reply), and the chat that
did this keeps a spinner.

| Step | Action (UI) | Old app — observed (dev.elitea.ai 2.0.8, 2026-12-14) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Pick unique names `qa5-chlog-<run>`, `qa5-nobuilder-<run>`; check over the API that no such skill exists | no skill of these names (`qa5-changelog-writer` id 14 was created later) | both names are free | [j13-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-0.png) |
| 1 | New chat → **+ → Modules**: switch the builder and **Ask User** on | **Elitea Builder** + **Ask User** are already on (badge "2"; tooltip "Create and edit agents, pipelines, skills, project context and other project settings from the chat."); one module, no separate Skill Builder ([j13-3-modules.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j13-3-modules.png)); conversation `meta.internal_tools = [elitea_builder, ask_user]` | the list has **Skills Builder** and **Ask User**, both off by default; both switch on (parity difference: the old unified module is named **Elitea Builder**, new build still has **Skills Builder** + **Project Context Builder** + **Elitea MCP Tools**; `notes/new-1-modules.png`) | [j13-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-1.png) |
| 2 | Ask with full information: name, description, instructions | reply "Created the skill **qa5-changelog-writer** with the requested description and instructions." + chip; no question card ([j13-7-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j13-7-reply.png)); skill id 14 has the given name/description | reply says the skill was created and names it as a link; no question card; the skill is in the **Skills** list with the given name and description | [j13-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-2.png) |
| 3 | Open the skill from the chat | hover the chip → ✎ **Edit** → the skill opens in a side **Canvas** (tab with its name): Name, Description, Instructions as asked, Run settings, Settings/Files tabs ([j13-9-canvas.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j13-9-canvas.png)) | the link opens the **skill itself** (editor with the given instructions) | [j13-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-3.png) |
| 4 | Check the chat's participants | participants = Elitea (dummy) + the user; the new skill is **not** a participant (API `GET conversation` → 2 participants) | the new skill is not added as a participant | [j13-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-4.png) |
| 5 | New chat, builder + Ask User on, ask with too little: "Create a skill for onboarding" | steps Skill Search → (a matching skill) → Elitea Builder find → **Ask User**; a card "Question 1/2 … 2/2" with options ([j13-10-ask.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j13-10-ask.png)); answers → builder ref/propose/apply → reply "Created the skill new-employee-onboarding …" + chip; the card is not shown again ([j13-12-after-submit.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j13-12-after-submit.png)) | a card with 1–4 questions (new build: 3) with options and "Type another answer…"; answering all and sending creates a skill; the card does not come back; the skill is in the list | [j13-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-5.png) |
| 6 | New chat, builder off, ask to create a skill | **Elitea Builder** off ("Modules configuration updated", badge 1); reply "I can't add a skill to the skill library from this chat, but here's the definition to use:" + name/description/instructions text; no Builder call; no skill with that name ([j13-13-off.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j13-13-off.png), [j13-14-off-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j13-14-off-reply.png)) | the reply says it cannot create the skill and shows the definition as text; the skill is not in the **Skills** list | [j13-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-6.png) |

Docs vs observed (old app):
- The TMS (3366, 5181) say the chip opens the skill in Canvas and the module list has one **Elitea Builder**; observed the same,
  but the chip is a plain label until hovered: ✎ (edit) and a trash icon appear, and a click on the label itself does nothing
  ([j13-8-canvas.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j13-8-canvas.png)).
- TMS 3367 expects "1 to 4 questions"; observed 2 questions.

Expected new-app differences (known before the run, from the code and the first manual walk):
- D1: the skill link in the reply goes to `/app/skills/<id>`, which shows the Skills list and not the skill (the editor route
  is `/app/skills/all/<id>`). The link is built at `elitea-platform services/elitea-worker-rust/src/agents/internal_tools.rs:766`
  (origin/main 2cb7cfa1). The old app opens the skill. Step 3 asserts the correct behaviour (tagged D1).
- Modules: **Skills Builder** instead of **Elitea Builder** (not a defect — the web build predates TMS 5181/#7383; not asserted).
- Verifier: "To completion" mode may post "Continue from where you stopped. <run_brief>" turns and a red "Blocked on: …" line
  after the skill is already created (observed on the happy path, `notes/new-3-reply.png`). Not asserted; noted in the report.

Control run for J13: if step 2 creates no skill, send the same prompt again with **Skills Builder** on in a fresh chat and look
at the **Skills** list before judging; an LLM that does not call the tool is a model failure, not a missing feature.
