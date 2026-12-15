# UJ-SKILL-013 — Create a skill by asking in chat: latest run

**KNOWN** · run `12141317` · published 2026-12-14 09:34 UTC · maryna-apanasik · round · demo.elitea.ai <RUN_PID> · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-SKILL-013](../../journeys/skill/UJ-SKILL-013-create-skill-in-chat.md) · spec: [UJ-SKILL-013-create-skill-in-chat.js](../../specs/skill/journeys/UJ-SKILL-013-create-skill-in-chat.js) · report: [2026-12-14-maryna-apanasik-UJ-SKILL-013.md](../../reports/skill/2026-12-14-maryna-apanasik-UJ-SKILL-013.md) · [history](../../history/skill/UJ-SKILL-013.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-013-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Pick unique names and check they are free (API)

- ✔ neither name is in the Skills list yet → "qa5-chlog-091744: false, qa5-nobuilder-091744: false"

![UJ-SKILL-013-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-0.png)
![UJ-SKILL-013-0-skills-list.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-0-skills-list.png)

## Step 1 ✔ New chat, switch the builder module and Ask User on

- ℹ builder module label in this build → "Skills Builder"
- ✔ the Modules list has a skill-builder module (Elitea Builder or Skills Builder) → "Today\n1 needs you\nCreate a skill called 'qa5-nobuilder-073750'. Desc\nFinished\nCreate a skill for onboarding\nFinished\nCreate a skill called 'qa5-chlog-073750'. Descript\nFinished\nCreate a skill called 'qa5-chlog-073544'. Descript\nFinished, unread\nCreate a skill for onboarding\nNeeds your in
- ✔ Skills Builder and Ask User are on → "before: builder false, ask user false"

![UJ-SKILL-013-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-1.png)
![UJ-SKILL-013-1-modules-on.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-1-modules-on.png)

## Step 2 ✔ Ask with full information

- ✔ the chat names the new skill qa5-chlog-091744 as a link → "/app/skills/58"
- ✔ no question card was shown (the information was complete) → "card visible: false"
- ✔ the Skills list has the skill qa5-chlog-091744 → "matches: 1"

![UJ-SKILL-013-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-2.png)
![UJ-SKILL-013-2-full-request.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-2-full-request.png)
![UJ-SKILL-013-2-skills-list.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-2-skills-list.png)

## Step 3 ✘ Open the skill from the chat

- ℹ link target → "https://demo.elitea.ai/app/skills/58"
- ✘ the link opens the skill itself (editor with its instructions) `[D1]` → "no skill editor at https://demo.elitea.ai/app/skills/58 (the Skills list is shown instead)"

![UJ-SKILL-013-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-3.png)
![UJ-SKILL-013-3-link-target.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-3-link-target.png)

## Step 4 ✔ Check the chat's participants

- ✔ the new skill is not a participant of the chat → "Participants / Maryna Apanasik / M / Maryna Apanasik"
- ✔ no skill is pinned to the chat ("Skills (0)") → "side panel"

![UJ-SKILL-013-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-4.png)
![UJ-SKILL-013-4-participants.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-4-participants.png)

## Step 5 ✔ Ask with too little information, answer the card

- ✔ a question card appears (1 to 4 questions) and no skill is created before it is answered → "Question 1 of 3"
- ℹ questions in the card → "3"
- ✔ the card had 1 to 4 questions → "questions: 3"
- ✔ after the answers the reply names the new skill as a link → "Created the Onboarding Assistant skill for guided employee onboarding checklists and progress tracking."
- ✔ the question card does not come back → "card visible: false"
- ✔ the Skills list has the skill "Onboarding Assistant" → "matches: 1 (skills before: 21)"

![UJ-SKILL-013-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-5.png)
![UJ-SKILL-013-5-after-answers.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-5-after-answers.png)
![UJ-SKILL-013-5-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-5-card.png)

## Step 6 ✔ Builder module off: no skill is created

- ✔ the reply has no skill link (nothing was created) → "ave access to a skill-creation tool or API in this chat, so I can’t verify or actually create it. Use the following configuration:\n\nName: qa5-nobuilder-091744\nDescription: Turns a list of ingredients into a recipe idea.\nInstructions: Given a list of ingredients, suggest one simple recipe with s
- ✔ the Skills list has no skill qa5-nobuilder-091744 → "exact matches: 0"
- ℹ builder switch before the request → "builder was off"

![UJ-SKILL-013-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-6.png)
![UJ-SKILL-013-6-builder-off-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-6-builder-off-reply.png)
![UJ-SKILL-013-6-builder-off.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-6-builder-off.png)
![UJ-SKILL-013-6-skills-list.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-013-6-skills-list.png)

