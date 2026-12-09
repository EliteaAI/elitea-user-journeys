# UJ-SKILL-007 — Look back at what a skill did: latest run

**KNOWN** · run `12091215` · published 2026-12-09 13:19 UTC · maryna-apanasik · round · demo.elitea.ai 33 · journey verdict **FAIL** · old app **WORKS** · priority 1

Journey: [UJ-SKILL-007](../../journeys/skill/UJ-SKILL-007-look-back.md) · spec: [UJ-SKILL-007-look-back.js](../../specs/skill/journeys/UJ-SKILL-007-look-back.js) · report: [2026-12-08-maryna-apanasik.md](../../reports/skill/2026-12-08-maryna-apanasik.md) · [history](../../history/skill/UJ-SKILL-007.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-007-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Seed the skill (fixture, API)

- ✔ the skill editor opens with its name → "qa5-hist-12091215"

![UJ-SKILL-007-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-0.png)

## Step 1 ✔ Look for the skill's Run History (editor header, row menu)

- ℹ editor buttons → "P\nProject:\nPrivate | Chats | No chats yet | Archived | Workshop | MA\nMaryna Apanasik\n, Account menu | New version | Discard | Save | Test skill | Publish | Export | Delete | Edit with AI | Icon | qa5 | Preview"
- ✔ NOT PRESENT by design: the editor has no Run History control → "none"
- ℹ row actions → "Try qa5-hist-12091215 | Export | Delete | Drag qa5-hist-12091215 to a folder | Pin qa5-hist-12091215 | Move qa5-hist-12091215 to a folder | qa5-hist-12091215"
- ✔ the row offers Try → "Try qa5-hist-12091215, Export, Delete, Drag qa5-hist-12091215 to a folder, Pin qa5-hist-12091215, Move qa5-hist-12091215 to a folder, qa5-hist-12091215"
- ✔ NOT PRESENT by design: the row has no Run History action → "Try qa5-hist-12091215, Export, Delete, Drag qa5-hist-12091215 to a folder, Pin qa5-hist-12091215, Move qa5-hist-12091215 to a folder, qa5-hist-12091215"
- ℹ /history route → "P Project: Private Chats No chats yet Archived Applications Artifacts Marketplace Workshop Agents Pipelines Skills Toolkits & Indexes MCPs MA Maryna Apanasik , Account menu Skills Skill Failed to loa"

![UJ-SKILL-007-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-1.png)
![UJ-SKILL-007-1-history-route.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-1-history-route.png)
![UJ-SKILL-007-1-row-actions.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-1-row-actions.png)

## Step 2 ✘ Run the skill (Test skill → Try chat) and ask for qa5Ask1-12091215

- ℹ chat → "10"
- ✔ a chat "Try: qa5-hist-12091215" opens → "https://demo.elitea.ai/app/chat/10"
- ✘ the reply has the tag `[D1]` → "Elitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\nless than a minute ago"
- ✘ the reply has the skill seal `[D1]` → "Elitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\nless than a minute ago"

![UJ-SKILL-007-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-2.png)
![UJ-SKILL-007-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-2-reply.png)

## Step 3 ✔ Sort and filter the runs

- ✔ NOT PRESENT by design: no run list with Status/Version filters or run columns → "none"
- ✔ nearest equivalent: chat search finds the Try chat → "Try: qa5-hist-12091215"

![UJ-SKILL-007-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-3.png)
![UJ-SKILL-007-3-search.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-3-search.png)

## Step 4 ✔ Look back: find the run among past runs

- ✔ the Chats list has "Try: qa5-hist-12091215" → "items: 1"

![UJ-SKILL-007-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-4.png)
![UJ-SKILL-007-4-list.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-4-list.png)

## Step 5 ✘ Restore the run's chat

- ✔ the Try chat opens → "https://demo.elitea.ai/app/chat/10"
- ✘ the question with the tag is shown `[D1]` → "Chats\nTry: qa5-hist-12091215\n\nHello, Maryna!\n\nWhat can I do for you today?\n\nGPT-5.6-Terra\n\nTo completion"
- ✘ the reply with the seal is shown `[D1]` → "Chats\nTry: qa5-hist-12091215\n\nHello, Maryna!\n\nWhat can I do for you today?\n\nGPT-5.6-Terra\n\nTo completion"

![UJ-SKILL-007-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-5.png)
![UJ-SKILL-007-5-reopened.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-5-reopened.png)

## Step 6 ✘ Continue it: which tag did I use?

- ✘ the reply names the tag `[D1]` → "Elitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\nless than a minute ago"

![UJ-SKILL-007-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-6.png)
![UJ-SKILL-007-6-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-6-reply.png)

## Step 7 ✔ Open the run's analytics

- ℹ chat menu → "Open | Pin | Rename | Move to folder… | Duplicate | Fork | Save as team… | Export | Playback | Share by link | Copy Link | Archive | Delete…"
- ℹ chat tabs → "Conversation"
- ✔ NOT PRESENT by design: the run has no Analytics action → "Open, Pin, Rename, Move to folder…, Duplicate, Fork, Save as team…, Export, Playback, Share by link, Copy Link, Archive, Delete…"
- ✔ NOT PRESENT by design: no Costs/Tokens/Health tabs for the run → "Conversation"

![UJ-SKILL-007-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-7.png)
![UJ-SKILL-007-7-chat-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-7-chat-menu.png)

## Step 8 ✔ Export the run's figures

- ✔ NOT PRESENT by design: no per-run Export to Excel → "buttons: 0"
- ℹ nearest equivalent: project Analytics Export to Excel visible (docs promise it) → "false"

![UJ-SKILL-007-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-8.png)
![UJ-SKILL-007-8-analytics.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-8-analytics.png)

## Step 9 ✔ Settings → Analytics → Skills

- ℹ analytics tabs → "Overview | Costs | Tokens | Agents | Tools | Users | Health | Guide"
- ✔ control: the Agents tab exists → "Overview, Costs, Tokens, Agents, Tools, Users, Health, Guide"
- ✔ NOT PRESENT (no decision found): no Skills tab → "Overview, Costs, Tokens, Agents, Tools, Users, Health, Guide"

![UJ-SKILL-007-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-9.png)
![UJ-SKILL-007-9-agents-tab.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-9-agents-tab.png)

## Step 10 ✔ Open the skill's details in Analytics

- ℹ costs mentions the skill → "false"
- ✔ NOT PRESENT: no per-skill row or details in Analytics → "qa5-hist-12091215"
- ✔ control: the Costs tab renders (figures or its no-price notice) → "Settings\nSettings\nPROJECT\nGeneral\nAI Providers\nProject Context\nSecrets\nWebhooks\nAgent workforce\nHTTP actions\nAnalytics\nUsage\nPERSONAL\nProfile\nPreferences\nAI Per"

![UJ-SKILL-007-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-10.png)

## Step 11 ✔ Clean up: delete the Try chat from the chat list

- ✔ the chat disappears from the list → "items: 0"

![UJ-SKILL-007-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-11.png)

