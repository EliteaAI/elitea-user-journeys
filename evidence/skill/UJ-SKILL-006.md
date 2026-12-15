# UJ-SKILL-006 — Run a Catalog skill and keep talking: latest run

**KNOWN** · run `12071915` · published 2026-12-08 06:50 UTC · maryna-apanasik · round · demo.elitea.ai <RUN_PID> · journey verdict **FAIL** · old app **WORKS** · priority 1

Journey: [UJ-SKILL-006](../../journeys/skill/UJ-SKILL-006-catalog-run.md) · spec: [UJ-SKILL-006-catalog-run.js](../../specs/skill/journeys/UJ-SKILL-006-catalog-run.js) · report: [2026-12-07-maryna-apanasik.md](../../reports/skill/2026-12-07-maryna-apanasik.md) · [history](../../history/skill/UJ-SKILL-006.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-006-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced

## Step 0 ✔ Seed a skill with a fixed answer format and publish it (fixture)

- ✔ the skill has a published version → "qa5-pub-12071915"

![UJ-SKILL-006-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-0.png)

## Step 1 ✔ Find the skill in the catalog by name

- ✔ exactly one card of the skill → "cards: 1"
- ✔ the card has Try it → "no Try on the card"

![UJ-SKILL-006-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-1.png)

## Step 2 ✔ Open the skill's details

- ℹ listing → "https://demo.elitea.ai/app/marketplace/skills/14"
- ✔ the listing shows the instructions → "instructions not shown"
- ✔ the listing has Try it → "no Try it"

![UJ-SKILL-006-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-2.png)

## Step 3 ✔ Run it (Try it)

- ℹ chat → "6"
- ✔ a chat opens → "https://demo.elitea.ai/app/chat/6"
- ✔ the chat is named "Try: qa5-reviewer-12071915" → "name not shown"
- ✔ the thread is empty → "messages: 0"

![UJ-SKILL-006-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-3.png)

## Step 4 ✘ See what the chat runs

- ℹ pinned row → "Skills (1) Applied to every reply here, whichever agent or model answers. qa5-reviewer-12071915 Marketplace qa5-pub-12071915 Pinned by you Untrusted"
- ℹ model → "GPT-5.6-Terra"
- ℹ untrusted badge → "true"
- ✔ the chat shows the skill as pinned → "Skills (1)\n\nApplied to every reply here, whichever agent or model answers.\n\nqa5-reviewer-12071915\n\nMarketplace qa5-pub-1"
- ✘ the own published skill is not marked Untrusted `[D2]` → "Skills (1) Applied to every reply here, whichever agent or model answers. qa5-reviewer-12071915 Marketplace qa5-pub-12071915 Pinned by you Untrusted"

![UJ-SKILL-006-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-4.png)
![UJ-SKILL-006-4-skills.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-4-skills.png)

## Step 5 ✘ Ask it to review qa5Seal12071915

- ✘ the reply starts with the skill seal `[D1]` → "Elitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\nless than a minute ago"
- ✘ the reply has Summary, Issues and Suggestions `[D1]` → "Elitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\nless than a minute ago"
- ✘ the reply names the function `[D1]` → "Elitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\nless than a minute ago"

![UJ-SKILL-006-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-5.png)
![UJ-SKILL-006-5-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-5-reply.png)

## Step 6 ✘ Follow-up: the function name

- ✘ the reply names the function `[D1]` → "Elitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\nless than a minute ago"

![UJ-SKILL-006-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-6.png)
![UJ-SKILL-006-6-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-6-reply.png)

## Step 7 ✘ Switch the model for this chat and ask for one more review

- ℹ models → "Claude Haiku 5.5 | GPT-5.6-Terra | GPT-6-Luna | GPT-6.1-Sol"
- ℹ switch to → "Claude Haiku 5.5"
- ✔ the chat shows the chosen model → "GPT-5.6-Terra → Claude Haiku 5.5"
- ✘ the reply keeps the skill format and names the function `[D1]` → "Elitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\nless than a minute ago"

![UJ-SKILL-006-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-7.png)
![UJ-SKILL-006-7-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-7-reply.png)

## Step 8 ✘ Reload the chat

- ✘ earlier replies are shown `[D1]` → "has qa5Seal12071915: false, qa5Turn12071915: false"
- ✔ the chat is in the chat list → "Try: qa5-reviewer-12071915"

![UJ-SKILL-006-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-8.png)

## Step 9 ✔ Delete the chat from the chat list

- ✔ the chat disappears from the list → "items: 0"

![UJ-SKILL-006-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-9.png)
![UJ-SKILL-006-9-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-9-confirm.png)

