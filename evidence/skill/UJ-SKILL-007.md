# UJ-SKILL-007 — Look back at what a skill did: latest run

**Corresponds to Old app** · run `12211554` · published 2026-12-21 14:55 UTC · maryna-apanasik · rerun · demo.elitea.ai · journey verdict **FAIL** · old app **WORKS** · priority 1

Journey: [UJ-SKILL-007](../../journeys/skill/UJ-SKILL-007-look-back.md) · spec: [UJ-SKILL-007-look-back.js](../../specs/skill/journeys/UJ-SKILL-007-look-back.js) · report: [2026-12-21-1455-maryna-apanasik-rerun.md](../../reports/skill/2026-12-21-1455-maryna-apanasik-rerun.md) · [history](../../history/skill/UJ-SKILL-007.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-007-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** not reproduced

## Step 0 ✔ Seed the skill (fixture, API)

- ✔ the skill editor opens with its name → "qa5-hist-12211554"


## Step 1 ✔ Look for the skill's Run History (editor header, row menu)

- ℹ editor buttons → "P\nProject:\nPrivate | Chats | Today | QA5 Release Notes\nFinished | QA5-Ver-B-12211542\nFinished | QA5-Ver-B-12211542\nFinished | QA5-Ver-A-12211542\nFinished | QA5-Skills-B-12211540\nFinished | QA5-Skills-A-12211540\nFinished | QA5-Skills-B-12211540\nFinished | Try: qa5-release-notes-12211538\nFi
- ✔ NOT PRESENT by design: the editor has no Run History control → "none"
- ℹ row actions → "qa5-hist-12211554 | Try qa5-hist-12211554 | Export | Delete | Drag qa5-hist-12211554 to a folder | Pin qa5-hist-12211554 | Move qa5-hist-12211554 to a folder"
- ✔ the row offers Try → "qa5-hist-12211554, Try qa5-hist-12211554, Export, Delete, Drag qa5-hist-12211554 to a folder, Pin qa5-hist-12211554, Move qa5-hist-12211554 to a folder"
- ✔ NOT PRESENT by design: the row has no Run History action → "qa5-hist-12211554, Try qa5-hist-12211554, Export, Delete, Drag qa5-hist-12211554 to a folder, Pin qa5-hist-12211554, Move qa5-hist-12211554 to a folder"
- ℹ /history route → "P Project: Private Chats Today QA5 Release Notes Finished QA5-Ver-B-12211542 Finished QA5-Ver-B-12211542 Finished QA5-Ver-A-12211542 Finished QA5-Skills-B-12211540 Finished QA5-Skills-A-12211540 Finis"


## Step 2 ✔ Run the skill (Test skill → Try chat) and ask for qa5Ask1-12211554

- ℹ chat → "95"
- ✔ a chat "Try: qa5-hist-12211554" opens → "https://demo.elitea.ai/app/chat/95"
- ✔ the reply has the tag `[D1]` → "Mars — Tag qa5Ask1-12211554\nSeal: HIST-BASE-12211554"
- ✔ the reply has the skill seal `[D1]` → "Mars — Tag qa5Ask1-12211554\nSeal: HIST-BASE-12211554"


## Step 3 ✔ Sort and filter the runs

- ✔ NOT PRESENT by design: no run list with Status/Version filters or run columns → "none"
- ✔ nearest equivalent: chat search finds the Try chat → "Try: qa5-hist-12211554"


## Step 4 ✔ Look back: find the run among past runs

- ✔ the Chats list has "Try: qa5-hist-12211554" → "items: 1"


## Step 5 ✔ Restore the run's chat

- ✔ the Try chat opens → "https://demo.elitea.ai/app/chat/95"
- ✔ the question with the tag is shown `[D1]` → "Chats\nTry: qa5-hist-12211554\nMaryna Apanasik\nName one planet. Tag qa5Ask1-12211554\nless than a minute ago\nElitea\nGoal: Name one planet. · Done when: 1 check\n\nMars — Tag qa5Ask1-12211554\nSeal: HIST-BAS"
- ✔ the reply with the seal is shown `[D1]` → "Chats\nTry: qa5-hist-12211554\nMaryna Apanasik\nName one planet. Tag qa5Ask1-12211554\nless than a minute ago\nElitea\nGoal: Name one planet. · Done when: 1 check\n\nMars — Tag qa5Ask1-12211554\nSeal: HIST-BAS"


## Step 6 ✔ Continue it: which tag did I use?

- ✔ the reply names the tag `[D1]` → "qa5Ask1-12211554\nSeal: HIST-BASE-12211554"


## Step 7 ✔ Open the run's analytics

- ℹ chat menu → "Open | Pin | Rename | Move to folder… | Duplicate | Fork | Save as team… | Export | Playback | Share by link | Copy Link | Archive | Delete…"
- ℹ chat tabs → "none"
- ✔ NOT PRESENT by design: the run has no Analytics action → "Open, Pin, Rename, Move to folder…, Duplicate, Fork, Save as team…, Export, Playback, Share by link, Copy Link, Archive, Delete…"
- ✔ NOT PRESENT by design: no Costs/Tokens/Health tabs for the run → "none"


## Step 8 ✔ Export the run's figures

- ✔ NOT PRESENT by design: no per-run Export to Excel → "buttons: 0"
- ℹ nearest equivalent: project Analytics Export to Excel visible (docs promise it) → "false"


## Step 9 ✔ Settings → Analytics → Skills

- ℹ analytics tabs → "Overview | Costs | Tokens | Agents | Tools | Users | Health | Guide"
- ✔ control: the Agents tab exists → "Overview, Costs, Tokens, Agents, Tools, Users, Health, Guide"
- ✔ NOT PRESENT (no decision found): no Skills tab → "Overview, Costs, Tokens, Agents, Tools, Users, Health, Guide"


## Step 10 ✔ Open the skill's details in Analytics

- ℹ costs mentions the skill → "false"
- ✔ NOT PRESENT: no per-skill row or details in Analytics → "qa5-hist-12211554"
- ✔ control: the Costs tab renders (figures or its no-price notice) → "Settings\nSettings\nPROJECT\nGeneral\nAI Providers\nProject Context\nSecrets\nWebhooks\nAgent workforce\nSecurity\nHTTP actions\nDB actions\nAnalytics\nUsage\nPERSONAL\nProfil"


## Step 11 ✔ Clean up: delete the Try chat from the chat list

- ✔ the chat disappears from the list → "items: 0"


