---
id: "UJ-AGENT-011"
title: "Use a teammate's agent as a Viewer: read it, switch versions, chat — never change it"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J11"
spec: "specs/agent/journeys/UJ-AGENT-011-viewer-agent.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "4374, 4379, 4380, 4373, 2754"
written: "2026-12-11 AksanaBakovets"
report: "reports/agent/2026-12-11-AksanaBakovets-j11.md"
---

# UJ-AGENT-011 — Use a teammate's agent as a Viewer: read it, switch versions, chat — never change it

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Viewer: use a teammate's agent — read it, switch versions, chat, never change it |
| Old app path | Viewer project 282 → Agents → agent → VERSION dropdown → Test Agent; no Save / Save As Version / Discard, no Edit with AI, read-only instructions |
| Old TMS / auto cases | 4374, 4379, 4380, 4373, 2754 |
| NG app equivalent | `/app/agents/all/<id>` in Viewer project 21 (editor should be read-only without `application.update`) |
| Spec | [`UJ-AGENT-011-viewer-agent.js`](../../specs/agent/journeys/UJ-AGENT-011-viewer-agent.js) · `./run.sh UJ-AGENT-011` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-011 evidence](../../evidence/agent/UJ-AGENT-011.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

Goal: *"As a Viewer in my team's project I can open an agent, read its setup, switch versions and chat with it, but nothing on the page lets me change it — and if I try anyway, the server refuses."*
Old TMS: ELITEA-4374, 4379, 4380, 4373, 2754.
Old UI path: Viewer project → Agents → agent details → VERSION dropdown → Test Agent chat.
New app entry: `/app/agents/all/<id>` in Viewer project 21; the editor should be read-only for a user without `models.applications.application.update`.

| Step | Action (UI) | Old app — observed | New app — expected (in UI) | Evidence |
|---|---|---|---|---|
| 0 | Precondition: an agent with 2 versions visible in Viewer project 21. Nothing can be seeded as a Viewer, so the spec uses the existing agent 53 `QA SDLC Copilot` (base draft, V1 published) | Reflexion (13) in 282, versions v1 / base | agent opens for the Viewer in QA TEAM | [j11-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-011-0.png) |
| 1 | Open the agent as Viewer | **no** Save / Save As Version / Discard buttons at all ([j11-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j11-1.png)) | no enabled Save, Save As Version or Cancel/Discard | [j11-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-011-1.png) |
| 2 | Look at the action bar and fields | no Edit with AI, no Delete or Publish; only Test Agent, VERSION dropdown and ⋮ (Set as default / Export / Share + Evaluate / Share / Pin / Run History); instructions read-only ([j11-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j11-2.png)) | no Edit with AI, no Delete; name field read-only | [j11-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-011-2.png) |
| 3 | Switch the version dropdown to the other version | lists v1 and base with date and author; v1 changes the URL to `/13/14` ([j11-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j11-3.png)) | the selector shows V1 | [j11-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-011-3.png) |
| 4 | Chat with the agent | Test Agent chat works, reply "no" from Bedrock-GPT-6-Luna ([j11-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j11-4.png)) | the agent answers, no error | [j11-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-011-4.png) |
| 5 | Type into the name field, press Ctrl+S and click Save; leave and reopen | name accepts typing (`Reflexion QA5X`) but no Save/Discard appears; API still reads `Reflexion` ([j11-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j11-5.png)) | name field read-only; the server refuses the save and the name is unchanged after reopening | [j11-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-011-5.png) |

Control run: the same editor as owner in project 18 — Save is enabled and saving works (`specs/ctrl-viewer-owner.js`), so a missing control for the Viewer is role-driven, not a broken editor.
Result: verdict `KNOWN` → journey PARTIAL. D13 (Viewer sees Save As Version, Cancel, Edit with AI, Delete) and D14 (fields editable, Save turns enabled, save fails with a generic message) reproduce; REPORT.md has both.
Corrected along the way: the plan's `Ref: VIEW-1/2` markers could not be seeded in a Viewer project, so step 3 checks the selector text and step 4 only that a reply arrives (the marker proof is weaker); step 5 types in the **name** field, not the instructions (the instructions are a read-only block in the new editor, `readOnly` locator missed); the plan's "no Publish" check was dropped because the editor has no Publish button for any role.
Fixtures (run `12101815`, Viewer project 21): none created; read-only use of agent 53 (versions 108 base, 109 V1). Control fixture `qa5-viewctl-12101812` in project 18.
