# UJ-SKILL-019 — Start chats from a template with a skill: latest run

**KNOWN** · run `12211218` · published 2026-12-21 · maryna-apanasik · round · demo.elitea.ai · journey verdict **KNOWN (D1)** · old app **WORKS** · priority 3

Journey: [UJ-SKILL-019](../../journeys/skill/UJ-SKILL-019-chat-template.md) · spec: [UJ-SKILL-019-chat-template.js](../../specs/skill/journeys/UJ-SKILL-019-chat-template.js) · report: [2026-12-21-maryna-apanasik-UJ-SKILL-019.md](../../reports/skill/2026-12-21-maryna-apanasik-UJ-SKILL-019.md) · [history](../../history/skill.md)

Video of the whole run: [UJ-SKILL-019-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-019-KNOWN.webm) (download)

Known defects: **D1** reproduced (chat templates missing in NG, [#4237](https://github.com/elitea-ng/elitea-platform/issues/4237))

## Step 1 ✘ Open Settings > General and look for Chat templates

- ✔ control: the General page loaded (AI configurations section is visible) → "https://demo.elitea.ai/app/settings/project-general"
- ✘ a "Chat templates" section is in Settings > General → "no such section"
- ✘ a "+ Template" button is offered → "no such button"

![UJ-SKILL-019-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-019-1.png)

## Step 2 ✘ Open a new chat and look for a template-applied participant

- ✔ control: the new chat composer is there → "https://demo.elitea.ai/app/chat"
- ✘ the new chat mentions or applies a chat template → "no template text on the page"

![UJ-SKILL-019-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-019-2.png)

## Step 3 ✘ Ask the API for the project chat templates

- ✔ GET chat_templates status → 404
- ✘ the chat templates endpoint answers 200 → "HTTP 404"

![UJ-SKILL-019-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-019-3.png)

