# UJ-SKILL-013 — Create a skill by asking in chat: latest run

**FAIL** · run `12221728` · published 2026-12-23 07:05 UTC · maryna-apanasik · rerun · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-SKILL-013](../../journeys/skill/UJ-SKILL-013-create-skill-in-chat.md) · spec: [UJ-SKILL-013-create-skill-in-chat.js](../../specs/skill/journeys/UJ-SKILL-013-create-skill-in-chat.js) · report: [2026-12-23-0705-maryna-apanasik-rerun.md](../../reports/skill/2026-12-23-0705-maryna-apanasik-rerun.md) · [history](../../history/skill/UJ-SKILL-013.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-013-FAIL.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-FAIL.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Pick unique names and check they are free (API)

- ✔ neither name is in the Skills list yet → "qa5-chlog-132838: false, qa5-nobuilder-132838: false"


## Step 1 ✔ New chat, switch the builder module and Ask User on

- ℹ builder module label in this build → "Agent & Pipeline Builder"
- ✔ the Modules list has a skill-builder module (Elitea Builder or Skills Builder) → "Today\nQA5-Files-Agent-12221621\nFinished\nShort Poem About the Sea\nFinished\nqa5-j17-12221440-parent\nFinished\nqa5-j16-12221432-full\nFinished\nCreate Recipe Idea Skill\nFinished, unread\nOnboarding Checklist Skill\nFinished\nGit Changelog Skill Creation\nFinished\nCreate Changelog Skill\nFinish
- ✔ Agent & Pipeline Builder and Ask User are on → "before: builder false, ask user false"


## Step 2 ✘ Ask with full information

- ✘ the chat names the new skill qa5-chlog-132838 as a link → "f git commit messages into a user-friendly changelog.\nInstructions: Groups raw commit messages into Added, Changed, and Fixed, with one short plain-language bullet per item.\nSkill ID: 847\nVersion: 872"
- ✔ no question card was shown (the information was complete) → "card visible: false"
- ✔ the Skills list has the skill qa5-chlog-132838 → "matches: 1"


## Step 3 ✘ Open the skill from the chat

- ✘ the link opens the skill itself (editor with its instructions) → "the reply has no link named qa5-chlog-132838: Created the skill qa5-chlog-132838.\n\nDescription: Turns a list of git commit messages into a user-friendly changelog.\nInstructions: Groups raw commit messages i"


## Step 4 ✔ Check the chat's participants

- ✔ the new skill is not a participant of the chat → "Participants / No participants"
- ✔ no skill is pinned to the chat ("Skills (0)") → "side panel"


## Step 5 ✘ Ask with too little information, answer the card

- ✘ a question card appears (1 to 4 questions) and no skill is created before it is answered → "no card within 120 s"


## Step 6 ✔ Builder module off: no skill is created

- ✔ the reply has no skill link (nothing was created) → "Elitea\nWorked for <1s"
- ✔ the Skills list has no skill qa5-nobuilder-132838 → "exact matches: 0"
- ℹ builder switch before the request → "builder was off"


