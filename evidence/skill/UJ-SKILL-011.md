# UJ-SKILL-011 — Tune how a skill runs: latest run

**KNOWN** · run `12111531` · published 2026-12-11 11:36 UTC · maryna-apanasik · round · demo.elitea.ai <RUN_PID> · journey verdict **FAIL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-SKILL-011](../../journeys/skill/UJ-SKILL-011-run-settings.md) · spec: [UJ-SKILL-011-run-settings.js](../../specs/skill/journeys/UJ-SKILL-011-run-settings.js) · report: [2026-12-11-maryna-apanasik.md](../../reports/skill/2026-12-11-maryna-apanasik.md) · [history](../../history/skill/UJ-SKILL-011.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-011-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced

## Step 0 ✔ Seed the skill and an agent (API)


![UJ-SKILL-011-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-0.png)

## Step 1 ✘ Open the skill, expand the run settings

- ✘ the accordion "Agent Skills spec & run settings" is on the skill page `[D1]` → "the skill page has no run-settings section (testids: skill-test-button, skill-icon-button, skill-name-input, skill-description-input, skill-tags-input, skill-instructions-input)"

![UJ-SKILL-011-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-1.png)
![UJ-SKILL-011-1-run-settings.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-1-run-settings.png)

## Step 2 ✔ Look for the skill's model

- ✔ the skill page has no model / reasoning / max-tokens control (Test skill uses the project default model) → "model-selector-button: 0, Model/Reasoning/Max tokens labels: 0"
- ℹ old app → "Test panel model chip + ⚙ Model settings (Reasoning Low/Medium/High, Max Completion Tokens), saved to the version"

![UJ-SKILL-011-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-2.png)
![UJ-SKILL-011-2-no-model.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-2-no-model.png)

## Step 3 ✘ Turn the project context off, Save

- ✘ Ignore project context on → Save succeeds `[D1]` → "not reachable: the skill page has no run-settings section (testids: skill-test-button, skill-icon-button, skill-name-input, skill-description-input, skill-tags-input, skill-instructions-input)"

![UJ-SKILL-011-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-3.png)

## Step 4 ✘ Reload the page

- ✘ after a reload the switch "Ignore project context" is still on `[D1]` → "not reachable: the skill page has no run-settings section (testids: skill-test-button, skill-icon-button, skill-name-input, skill-description-input, skill-tags-input, skill-instructions-input)"

![UJ-SKILL-011-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-4.png)

## Step 5 ✘ Test the skill

- ℹ Test skill chat model (project default) → "GPT-5.6-Terra"
- ✔ Test skill opens the chat "Try: qa5-tune-12111531" → "https://demo.elitea.ai/app/chat/14"
- ✘ the reply ends with TUNE-1011 `[D2]` → "Elitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\n2 minutes ago"

![UJ-SKILL-011-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-5.png)
![UJ-SKILL-011-5-try-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-5-try-reply.png)

## Step 6 ✘ Create version v2

- ✔ version v2 is created and open → "v2 – 11.12.2026"
- ✘ v2 shows "Ignore project context" on (copied from base) `[D1]` → "not reachable: the skill page has no run-settings section (testids: skill-test-button, skill-icon-button, skill-name-input, skill-description-input, skill-tags-input, skill-instructions-input)"

![UJ-SKILL-011-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-6.png)
![UJ-SKILL-011-6-v2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-6-v2.png)

## Step 7 ✔ Chat with an agent that has the skill

- ℹ agent chat model (the agent's own) → "GPT-5.6-Terra"
- ✔ the agent's reply follows the skill (ends with TUNE-1011) → "Hello!\nTUNE-1011"
- ℹ skill settings vs agent → "the skill has no run settings in this build, so nothing can override the agent"

![UJ-SKILL-011-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-7.png)
![UJ-SKILL-011-7-agent-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-7-agent-reply.png)

