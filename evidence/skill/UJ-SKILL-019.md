# UJ-SKILL-019 — Start chats from a template with a skill: latest run

**KNOWN** · run `12221455` · published 2026-12-22 11:00 UTC · maryna-apanasik · rerun · demo.elitea.ai · journey verdict **KNOWN (D1)** · old app **WORKS** · priority 3

Journey: [UJ-SKILL-019](../../journeys/skill/UJ-SKILL-019-chat-template.md) · spec: [UJ-SKILL-019-chat-template.js](../../specs/skill/journeys/UJ-SKILL-019-chat-template.js) · report: [2026-12-22-1100-maryna-apanasik-rerun.md](../../reports/skill/2026-12-22-1100-maryna-apanasik-rerun.md) · [history](../../history/skill/UJ-SKILL-019.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-019-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-019-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 1 ✘ Open Settings > General and look for Chat templates

- ✔ control: the General page loaded (AI configurations section is visible) → "https://demo.elitea.ai/app/settings/project-general"
- ✘ a "Chat templates" section is in Settings > General `[D1]` → "no such section"
- ✘ a "+ Template" button is offered `[D1]` → "no such button"

![UJ-SKILL-019-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-019-1.png)
![UJ-SKILL-019-1-general.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-019-1-general.png)

## Step 2 ✘ Open a new chat and look for a template-applied participant

- ✔ control: the new chat composer is there → "https://demo.elitea.ai/app/chat"
- ✘ the new chat mentions or applies a chat template `[D1]` → "no template text on the page"

![UJ-SKILL-019-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-019-2.png)
![UJ-SKILL-019-2-new-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-019-2-new-chat.png)

## Step 3 ✘ Ask the API for the project chat templates

- ℹ GET chat_templates status → 404
- ✘ the chat templates endpoint answers 200 `[D1]` → "HTTP 404"

![UJ-SKILL-019-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-019-3.png)

