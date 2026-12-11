# UJ-SKILL-008 — Build a skill with AI and improve it with Edit with AI: latest run

**KNOWN** · run `12101450` · published 2026-12-11 11:01 UTC · maryna-apanasik · round · demo.elitea.ai <RUN_PID> · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-SKILL-008](../../journeys/skill/UJ-SKILL-008-build-with-ai.md) · spec: [UJ-SKILL-008-build-with-ai.js](../../specs/skill/journeys/UJ-SKILL-008-build-with-ai.js) · report: [2026-12-09-maryna-apanasik-UJ-SKILL-008.md](../../reports/skill/2026-12-09-maryna-apanasik-UJ-SKILL-008.md) · [history](../../history/skill/UJ-SKILL-008.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-008-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced

## Step 0 ✔ Seed an agent with no skills (API)


![UJ-SKILL-008-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-0.png)

## Step 1 ✔ Open New Skill and the AI generator

- ✔ dialog "Generate skill with AI" with a description field, Cancel and Generate → "Generate skill with AI\nCancel\nGenerate"

![UJ-SKILL-008-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-1.png)

## Step 2 ✔ Try to generate with an empty description

- ✔ generation does not start: a message asks to describe the skill (or Generate is disabled) → "Describe the skill you want to create."
- ✔ no draft is shown → "input step"

![UJ-SKILL-008-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-2.png)

## Step 3 ✔ Describe the skill and Generate while the draft service fails (503, mocked)

- ✔ an error is shown in the dialog → "Failed to generate a skill draft."
- ✔ the prompt is kept → "Create a skill named qa5-j8-gen-12101450 that reviews release notes for clarity and lists unclear sentences. Every reply must end with the exact line: Seal: J8-GEN-12101450"
- ✔ Generate can be pressed again → "Generate enabled"

![UJ-SKILL-008-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-3.png)

## Step 4 ✘ Generate again (service back)

- ✔ the draft Name is the one asked for → "qa5-j8-gen-12101450"
- ✔ the draft Description is filled → "Review release notes for clarity and identify sentences that are unclear, ambiguous, incomplete, or difficult to understand. Provide a concise list of the unclear sentences with brief explanations."
- ✔ the draft Instructions carry the Seal line → "clear sentences.\n7. If no sentences are unclear, state that clearly.\n\nUse a concise, readable format with a heading and bullet points.\n\nEvery reply must end with this exact line:\nSeal: J8-GEN-12101450"
- ✘ no error from the failed try is still shown `[D2]` → "Failed to generate a skill draft."

![UJ-SKILL-008-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-4.png)

## Step 5 ✔ Change the draft Description and take the draft

- ✔ the New Skill form holds the draft name → "qa5-j8-gen-12101450"
- ✔ the New Skill form holds the edited Description → "Edited by QA: reviews release notes for clarity. Ref: J8-EDIT-12101450"

![UJ-SKILL-008-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-5.png)

## Step 6 ✔ Save the new skill

- ✔ the skill page opens → "https://demo.elitea.ai/app/skills/all/35"
- ✔ it shows the name and the edited Description → "Edited by QA: reviews release notes for clarity. Ref: J8-EDIT-12101450"

![UJ-SKILL-008-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-6.png)

## Step 7 ✔ Edit with AI: describe the change and generate

- ✔ the review proposes the new rule and the marker, with Apply → "Edit instructions with AI\nProposed changes\nName *\nName *\nDescription\nDescription\n# Release Notes Clarity Review\n\nReview the provided release notes for clarity.\n\n1. When the user sends an empty message, reply exactly: Nothing to review.\n2. Read all release-note text carefully.\n3. Identif

![UJ-SKILL-008-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-7.png)

## Step 8 ✔ Apply and Save, then reload the skill

- ✔ the editor holds the applied instructions → " sentences are unclear, state that clearly.\n\nUse a concise, readable format with a heading and bullet points.\n\nEvery reply must end with this exact line:\nSeal: J8-GEN-12101450\n\nRef: J8-AIEDIT-12101450"
- ✔ after reload the Instructions keep the AI edit → "sked. Focus on listing unclear sentences.\n8. If no sentences are unclear, state that clearly.\n\nUse a concise, readable format with a heading and bullet points.\n\nEvery reply must end with this exact line:\nSeal: J8-GEN-12101450\n\nRef: J8-AIEDIT-12101450"

![UJ-SKILL-008-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-8.png)

## Step 9 ✘ Agent > Skills + Skill > Create new

- ✘ the skill form opens in this tab and remembers the agent to return to `[D1]` → "NEW TAB https://demo.elitea.ai/app/skills/create"

![UJ-SKILL-008-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-9.png)

## Step 10 ✘ Build the skill there with AI and save it

- ✘ back in the agent editor with the new skill attached `[D1]` → "https://demo.elitea.ai/app/skills/all/36"

![UJ-SKILL-008-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-10.png)

## Step 11 ✘ Reopen the agent

- ✘ the new skill is still attached after reopen `[D1]` → "0/50 skills added."

![UJ-SKILL-008-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-11.png)

## Step 12 ✔ Control: attach the same skill by hand from the picker

- ✔ the skill from step 10 exists → "36"
- ✔ picked by hand, the agent shows it attached → "1/50 skills added."

![UJ-SKILL-008-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-12.png)

