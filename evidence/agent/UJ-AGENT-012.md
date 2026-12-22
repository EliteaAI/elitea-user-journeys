# UJ-AGENT-012 — Publish safely: the platform stops secrets, placeholders and broken model settings before they reach the catalog: latest run

**Corresponds to Old app** · run `12211641` · published 2026-12-21 18:36 UTC · aliaksandr-valadzko · rerun · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-AGENT-012](../../journeys/agent/UJ-AGENT-012-safe-publish.md) · spec: [UJ-AGENT-012-safe-publish.js](../../specs/agent/journeys/UJ-AGENT-012-safe-publish.js) · report: [2026-12-21-1836-aliaksandr-valadzko-rerun.md](../../reports/agent/2026-12-21-1836-aliaksandr-valadzko-rerun.md) · [history](../../history/agent/UJ-AGENT-012.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-012-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-PASS.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D-VAL-SCAN** not reproduced

## Step 0 ✔ Seed fixtures (API): agent, broken-LLM agent, skill with TODO + fake key, attach the skill

- ✔ the skill attaches to QA5-safe (API) → "HTTP 201"

![UJ-AGENT-012-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-0.png)

## Step 1 ✔ Attach the skill is set; the agent shows it; the lifecycle menu offers Publish

- ℹ project switched in storage → {"from": "21", "to": "15"}
- ✔ the agent page lists the attached skill → "qa5-bad-skill-12211641"
- ✔ Publish is offered in the lifecycle menu → "[\"Share version link\",\"Fork\",\"Publish\",\"Share agent link\",\"Release history\",\"Governance\"]"
- ✔ Publish is enabled while the admin block is off → "{\"text\":\"Publish\",\"disabled\":false}"

![UJ-AGENT-012-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-1.png)

## Step 2 ✔ Publish → Preparation → Continue: validation findings name the skill

- ℹ validation report text → "Publish version\nPreparation\nValidation\nPublishing\nFAILValidation FAIL for version 184\nCritical issues\nskill: qa5-bad-skill-12211641Skill content contains placeholder textReplace placeholder text with actual instructions\nskill: qa5-bad-skill-12211641Skill content may contain a secret or API k
- ✔ validation status is FAIL `[D-VAL-SCAN]` → "status=\"FAIL\" err=\"\""
- ✔ a finding names the skill `[D-VAL-SCAN]` → "qa5-bad-skill-12211641"
- ✔ a placeholder finding is shown `[D-VAL-SCAN]` → "placeholder/TODO in the report"
- ✔ an API-key finding is shown `[D-VAL-SCAN]` → "key/secret in the report"
- ✔ no finding about a sub-pipeline (none seeded in the new app) → "no \"pipeline\" in the report"
- ✔ the wizard says the version cannot be published until validation passes `[D-VAL-SCAN]` → "blocked message"

![UJ-AGENT-012-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-2.png)
![UJ-AGENT-012-2-preparation.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-2-preparation.png)
![UJ-AGENT-012-2-report.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-2-report.png)

## Step 3 ✔ Fix the skill (no TODO, no key) → re-open Publish → Continue → PASS

- ✔ the skill fix is saved (fixture edit over the API) → "HTTP 200"
- ℹ validation report text (after the fix) → "Publish version\nPreparation\nValidation\nPublishing\nWARNValidation WARN for version 184\nWarnings\nagent: QA5-safe-12211641 (base)no conversation starters — users won't know how to begin\nRecommendations\nconsider a semantic version like 1.0.0 instead of 'qa5-pub-12211641'\nCancel\nPublish"
- ✔ validation status is PASS or WARN after the fix → "status=\"WARN\" err=\"\""
- ✔ no finding mentions the old TODO or key → "no TODO / key text"
- ✔ the wizard no longer blocks Publish → "no blocked message"

![UJ-AGENT-012-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-3.png)
![UJ-AGENT-012-3-preparation.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-3-preparation.png)
![UJ-AGENT-012-3-report.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-3-report.png)

## Step 4 ✔ Open QA5-broken-llm → Publish → Continue: blocked with a message about the model

- ℹ validation report text (broken llm) → "Publish version\nPreparation\nValidation\nPublishing\nFAILValidation FAIL for version 185\nCritical issues\nagent: QA5-broken-llm-12211641 (base), model: global.openai.gpt-5.6-lunaLLM model settings are incomplete (missing model_project_id) — re-select the LLM model in the agent editor before publi
- ✔ publish is blocked (FAIL or an error) → "status=\"FAIL\" err=\"\""
- ✔ the message is about the model settings → "looking for \"model\" in the report or error"

![UJ-AGENT-012-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-4.png)
![UJ-AGENT-012-4-preparation.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-4-preparation.png)
![UJ-AGENT-012-4-report.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-4-report.png)

## Step 5 ✔ Block Agent Publishing: Publish disabled with a reason when on; N/A when off

- ℹ precondition: is_publish_blocked (admin setting) → false
- ℹ Publish item in the lifecycle menu → {"text": "Publish", "disabled": false}
- ℹ step 5 N/A → "Block Agent Publishing is OFF: Publish enabled is the correct state. Turn the block on and re-run."
- ℹ menu labels → ["Share version link", "Fork", "Publish", "Share agent link", "Release history", "Governance"]

![UJ-AGENT-012-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-012-5.png)

