# UJ-SKILL-006 — Run a Catalog skill and keep talking: latest run

**KNOWN** · run `12211548` · published 2026-12-21 14:55 UTC · maryna-apanasik · rerun · demo.elitea.ai · journey verdict **FAIL** · old app **WORKS** · priority 1

Journey: [UJ-SKILL-006](../../journeys/skill/UJ-SKILL-006-catalog-run.md) · spec: [UJ-SKILL-006-catalog-run.js](../../specs/skill/journeys/UJ-SKILL-006-catalog-run.js) · report: [2026-12-21-1455-maryna-apanasik-rerun.md](../../reports/skill/2026-12-21-1455-maryna-apanasik-rerun.md) · [history](../../history/skill/UJ-SKILL-006.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-006-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-006-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced

## Step 0 ✔ Seed a skill with a fixed answer format and publish it (fixture)

- ✔ the skill has a published version → "qa5-pub-12211548"


## Step 1 ✔ Find the skill in the catalog by name

- ✔ exactly one card of the skill → "cards: 1"
- ✔ the card has Try it → "no Try on the card"


## Step 2 ✔ Open the skill's details

- ℹ listing → "https://demo.elitea.ai/app/marketplace/skills/89"
- ✔ the listing shows the instructions → "instructions not shown"
- ✔ the listing has Try it → "no Try it"


## Step 3 ✔ Run it (Try it)

- ℹ chat → "94"
- ✔ a chat opens → "https://demo.elitea.ai/app/chat/94"
- ✔ the chat is named "Try: qa5-reviewer-12211548" → "name not shown"
- ✔ the thread is empty → "messages: 0"


## Step 4 ✘ See what the chat runs

- ℹ pinned row → "Skills (1) Applied to every reply here, whichever agent or model answers. Let the model use project skills The model can find and load skills it is allowed to r"
- ℹ model → "GPT-5.6-Terra"
- ℹ untrusted badge → "true"
- ✔ the chat shows the skill as pinned → "Skills (1)\n\nApplied to every reply here, whichever agent or model answers.\n\nLet the model use project skills\n\nThe model "
- ✘ the own published skill is not marked Untrusted `[D2]` → "Skills (1) Applied to every reply here, whichever agent or model answers. Let the model use project skills The model can find and load skills it is allowed to r"


## Step 5 ✘ Ask it to review qa5Seal12211548

- ✘ the reply starts with the skill seal `[D1]` → "Elitea\nWorked for <1s\n\nThe runtime operation failed.\n\nINTERNAL\nDetails for support\n1 minute ago"
- ✘ the reply has Summary, Issues and Suggestions `[D1]` → "Elitea\nWorked for <1s\n\nThe runtime operation failed.\n\nINTERNAL\nDetails for support\n1 minute ago"
- ✘ the reply names the function `[D1]` → "Elitea\nWorked for <1s\n\nThe runtime operation failed.\n\nINTERNAL\nDetails for support\n1 minute ago"


## Step 6 ✔ Follow-up: the function name

- ✔ the reply names the function `[D1]` → "qa5Seal12211548"


## Step 7 ✔ Switch the model for this chat and ask for one more review

- ℹ models → "Claude Haiku 5.5 | GPT-5.6-Terra | GPT-6-Luna | GPT-6.1-Sol"
- ℹ switch to → "Claude Haiku 5.5"
- ✔ the chat shows the chosen model → "GPT-5.6-Terra → Claude Haiku 5.5"
- ✔ the reply keeps the skill format and names the function `[D1]` → "Summary: The function is correct for numeric input: it returns twice the value of x.\n\nIssues\n\nqa5Turn12211548: No input validation. A non-numeric string or undefined is coerced by *, so the result is "


## Step 8 ✔ Reload the chat

- ✔ earlier replies are shown `[D1]` → "has qa5Seal12211548: true, qa5Turn12211548: true"
- ✔ the chat is in the chat list → "Try: qa5-reviewer-12211548"


## Step 9 ✔ Delete the chat from the chat list

- ✔ the chat disappears from the list → "items: 0"


