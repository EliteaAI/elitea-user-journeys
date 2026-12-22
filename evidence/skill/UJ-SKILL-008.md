# UJ-SKILL-008 — Build a skill with AI and improve it with Edit with AI: latest run

**FAIL** · run `12211557` · published 2026-12-21 14:55 UTC · maryna-apanasik · rerun · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-SKILL-008](../../journeys/skill/UJ-SKILL-008-build-with-ai.md) · spec: [UJ-SKILL-008-build-with-ai.js](../../specs/skill/journeys/UJ-SKILL-008-build-with-ai.js) · report: [2026-12-21-1455-maryna-apanasik-rerun.md](../../reports/skill/2026-12-21-1455-maryna-apanasik-rerun.md) · [history](../../history/skill/UJ-SKILL-008.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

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
- ✔ the prompt is kept → "Create a skill named qa5-j8-gen-12211557 that reviews release notes for clarity and lists unclear sentences. Every reply must end with the exact line: Seal: J8-GEN-12211557"
- ✔ Generate can be pressed again → "Generate enabled"


## Step 4 ✔ Generate again (service back)

- ✔ the draft Name is the one asked for → "qa5-j8-gen-12211557"
- ✔ the draft Description is filled → "Review release notes for clarity and identify sentences that are unclear, ambiguous, incomplete, or difficult to understand. Provide a concise list of the problematic sentences with brief explanations"
- ✔ the draft Instructions carry the Seal line → "s.\n6. Keep the review focused on clarity rather than validating technical accuracy, implementation details, or product behavior.\n7. Ensure every reply ends with this exact line:\n\nSeal: J8-GEN-12211557"
- ✔ no error from the failed try is still shown `[D2]` → "no alert"


## Step 5 ✔ Change the draft Description and take the draft

- ✔ the New Skill form holds the draft name → "qa5-j8-gen-12211557"
- ✔ the New Skill form holds the edited Description → "Edited by QA: reviews release notes for clarity. Ref: J8-EDIT-12211557"


## Step 6 ✔ Save the new skill

- ✔ the skill page opens → "https://demo.elitea.ai/app/skills/all/638"
- ✔ it shows the name and the edited Description → "Edited by QA: reviews release notes for clarity. Ref: J8-EDIT-12211557"


## Step 7 ✔ Edit with AI: describe the change and generate

- ✔ the review proposes the new rule and the marker, with Apply → "Edit instructions with AI\nProposed changes\nName *\nName *\nDescription\nDescription\nReview the provided release notes for clarity.\n\n1. When the user sends an empty message, reply exactly: Nothing to review.\n2. Read the release notes carefully and evaluate each sentence for ambiguity, vaguenes


## Step 8 ✔ Apply and Save, then reload the skill

- ✔ the editor holds the applied instructions → "used on clarity rather than validating technical accuracy, implementation details, or product behavior.\n8. Ensure every reply ends with this exact line:\n\nSeal: J8-GEN-12211557\n\nRef: J8-AIEDIT-12211557"
- ✔ after reload the Instructions keep the AI edit → "ot list unnecessary issues.\n7. Keep the review focused on clarity rather than validating technical accuracy, implementation details, or product behavior.\n8. Ensure every reply ends with this exact line:\n\nSeal: J8-GEN-12211557\n\nRef: J8-AIEDIT-12211557"


## Step 9 ✔ Agent > Skills + Skill > Create new

- ✔ the skill form opens in this tab and remembers the agent to return to `[D1]` → "https://demo.elitea.ai/app/skills/create?return_url=%2Fagents%2Fall%2F58%3Fname%3Dqa5-j8-agent-12211557&source_application_id=%2258%22"


## Step 10 ✔ Build the skill there with AI and save it

- ✔ back in the agent editor with the new skill attached `[D1]` → "https://demo.elitea.ai/app/agents/all/58?name=qa5-j8-agent-12211557"


## Step 11 ✔ Reopen the agent

- ✔ the new skill is still attached after reopen `[D1]` → "1/50 skills added."


## Step 12 ✘ Control: attach the same skill by hand from the picker

- ✘ the skill from step 10 exists → "https://demo.elitea.ai/app/agents/all/58?name=qa5-j8-agent-12211557"
- ✘ spec ran to the end (no exception) → "locator.click: Timeout 15000ms exceeded."
- error: locator.click: Timeout 15000ms exceeded.


