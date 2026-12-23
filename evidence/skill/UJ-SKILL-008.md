# UJ-SKILL-008 — Build a skill with AI and improve it with Edit with AI: latest run

**Corresponds to Old app** · run `12221354` · published 2026-12-23 07:05 UTC · maryna-apanasik · rerun · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-SKILL-008](../../journeys/skill/UJ-SKILL-008-build-with-ai.md) · spec: [UJ-SKILL-008-build-with-ai.js](../../specs/skill/journeys/UJ-SKILL-008-build-with-ai.js) · report: [2026-12-23-0705-maryna-apanasik-rerun.md](../../reports/skill/2026-12-23-0705-maryna-apanasik-rerun.md) · [history](../../history/skill/UJ-SKILL-008.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-008-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-008-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** not reproduced · **D2** not reproduced

## Step 0 ✔ Seed an agent with no skills (API)



## Step 1 ✔ Open New Skill and the AI generator

- ✔ dialog "Generate skill with AI" with a description field, Cancel and Generate → "Generate skill with AI\nCancel\nGenerate"


## Step 2 ✔ Try to generate with an empty description

- ✔ generation does not start: a message asks to describe the skill (or Generate is disabled) → "Describe the skill you want to create."
- ✔ no draft is shown → "input step"


## Step 3 ✔ Describe the skill and Generate while the draft service fails (503, mocked)

- ✔ an error is shown in the dialog → "Failed to generate a skill draft."
- ✔ the prompt is kept → "Create a skill named qa5-j8-gen-12221354 that reviews release notes for clarity and lists unclear sentences. Every reply must end with the exact line: Seal: J8-GEN-12221354"
- ✔ Generate can be pressed again → "Generate enabled"


## Step 4 ✔ Generate again (service back)

- ✔ the draft Name is the one asked for → "qa5-j8-gen-12221354"
- ✔ the draft Description is filled → "Reviews release notes for clarity and identifies sentences that are unclear, ambiguous, incomplete, or difficult to understand. Produces a focused list of unclear sentences with concise explanations."
- ✔ the draft Instructions carry the Seal line → "  - **Suggested clarification:** [optional clearer wording]\n\nIf there are no issues, use:\n\n## Unclear sentences\n\nNo unclear sentences found.\n\nEnd every reply with the exact line:\nSeal: J8-GEN-12221354"
- ✔ no error from the failed try is still shown `[D2]` → "no alert"


## Step 5 ✔ Change the draft Description and take the draft

- ✔ the New Skill form holds the draft name → "qa5-j8-gen-12221354"
- ✔ the New Skill form holds the edited Description → "Edited by QA: reviews release notes for clarity. Ref: J8-EDIT-12221354"


## Step 6 ✔ Save the new skill

- ✔ the skill page opens → "https://demo.elitea.ai/app/skills/all/766"
- ✔ it shows the name and the edited Description → "Edited by QA: reviews release notes for clarity. Ref: J8-EDIT-12221354"


## Step 7 ✔ Edit with AI: describe the change and generate

- ✔ the review proposes the new rule and the marker, with Apply → "Edit instructions with AI\nProposed changes\nName *\nName *\nDescription\nDescription\n# Release Notes Clarity Review\n\nWhen the user sends an empty message, reply exactly:\nNothing to review.\nDo not add any other text, including the Seal line.\n\nReview the provided release notes for clarity. Fo


## Step 8 ✔ Apply and Save, then reload the skill

- ✔ the editor holds the applied instructions → "ation:** [optional clearer wording]\n\nIf there are no issues, use:\n\n## Unclear sentences\n\nNo unclear sentences found.\n\nEnd every reply with the exact line:\nSeal: J8-GEN-12221354\nRef: J8-AIEDIT-12221354"
- ✔ after reload the Instructions keep the AI edit → "ar:** [brief explanation]\n  - **Suggested clarification:** [optional clearer wording]\n\nIf there are no issues, use:\n\n## Unclear sentences\n\nNo unclear sentences found.\n\nEnd every reply with the exact line:\nSeal: J8-GEN-12221354\nRef: J8-AIEDIT-12221354"


## Step 9 ✔ Agent > Skills + Skill > Create new

- ✔ the skill form opens in this tab and remembers the agent to return to `[D1]` → "https://demo.elitea.ai/app/skills/create?return_url=%2Fagents%2Fall%2F71%3Fname%3Dqa5-j8-agent-12221354&source_application_id=%2271%22"


## Step 10 ✔ Build the skill there with AI and save it

- ✔ back in the agent editor with the new skill attached `[D1]` → "https://demo.elitea.ai/app/agents/all/71?name=qa5-j8-agent-12221354"


## Step 11 ✔ Reopen the agent

- ✔ the new skill is still attached after reopen `[D1]` → "1/50 skills added."


## Step 12 ✔ Control: attach the same skill by hand from the picker

- ✔ the skill from step 10 exists → "767"
- ✔ picked by hand, the agent shows it attached → "1/50 skills added."


