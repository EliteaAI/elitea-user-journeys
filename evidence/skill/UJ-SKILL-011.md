# UJ-SKILL-011 — Tune how a skill runs: latest run

**FAIL** · run `12211611` · published 2026-12-21 14:55 UTC · maryna-apanasik · rerun · demo.elitea.ai · journey verdict **FAIL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-SKILL-011](../../journeys/skill/UJ-SKILL-011-run-settings.md) · spec: [UJ-SKILL-011-run-settings.js](../../specs/skill/journeys/UJ-SKILL-011-run-settings.js) · report: [2026-12-21-1455-maryna-apanasik-rerun.md](../../reports/skill/2026-12-21-1455-maryna-apanasik-rerun.md) · [history](../../history/skill/UJ-SKILL-011.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-011-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-011-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** not reproduced · **D2** not reproduced

## Step 0 ✔ Seed the skill and an agent (API)



## Step 1 ✔ Open the skill, expand the run settings

- ✔ the accordion "Agent Skills spec & run settings" is on the skill page `[D1]` → "Agent Skills spec & run settings\nDisable model auto-invocation\nUser invocable (/ command)\nIgnore project context\nArgument hint\nArgument hint\nLicense\nLicense\nCompatibility\nCompatibility\nAllowed tools\nAllowed tools"
- ✔ the switch "Ignore project context" is shown and off → "switch state"


## Step 2 ✔ Look for the skill's model

- ✔ the skill page has no model / reasoning / max-tokens control (Test skill uses the project default model) → "model-selector-button: 0, Model/Reasoning/Max tokens labels: 0"
- ℹ old app → "Test panel model chip + ⚙ Model settings (Reasoning Low/Medium/High, Max Completion Tokens), saved to the version"


## Step 3 ✔ Turn the project context off, Save

- ✔ Save succeeds (Save is disabled again) → "Save disabled after click"


## Step 4 ✔ Reload the page

- ✔ the switch "Ignore project context" is still on after a reload → "checked=true"


## Step 5 ✔ Test the skill

- ℹ Test skill chat model (project default) → "GPT-5.6-Terra"
- ✔ Test skill opens the chat "Try: qa5-tune-12211611" → "https://demo.elitea.ai/app/chat/100"
- ✔ the reply ends with TUNE-1011 `[D2]` → "Hello.\nTUNE-1011"


## Step 6 ✘ Create version v2

- ✔ version v2 is created and open → "v2 – 21.12.2026"
- ✘ v2 shows "Ignore project context" on (copied from base) → "v2 switch"


## Step 7 ✔ Chat with an agent that has the skill

- ℹ agent chat model (the agent's own) → "GPT-5.6-Terra"
- ✔ the agent's reply follows the skill (ends with TUNE-1011) → "Hello!\nTUNE-1011"
- ℹ skill settings vs agent → "agent model shown above"


