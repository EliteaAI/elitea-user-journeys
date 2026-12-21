# UJ-AGENT-018 — Ship a multi-agent team: publish it with its sub-agent's skills, let colleagues read it in Agent Hub and fork it as often as they need: latest run

**Corresponds to Old app** · run `12211742` · published 2026-12-21 18:36 UTC · aliaksandr-valadzko · rerun · demo.elitea.ai · journey verdict **PASS with defects** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-AGENT-018](../../journeys/agent/UJ-AGENT-018-publish-team-refork.md) · spec: [UJ-AGENT-018-publish-team-refork.js](../../specs/agent/journeys/UJ-AGENT-018-publish-team-refork.js) · report: [2026-12-21-1836-aliaksandr-valadzko-rerun.md](../../reports/agent/2026-12-21-1836-aliaksandr-valadzko-rerun.md) · [history](../../history/agent/UJ-AGENT-018.md) · all files: Release [`evidence-agent`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-agent)

🎬 **Video of the whole run:** [UJ-AGENT-018-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-PASS.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D21** not reproduced

## Step 0 ✔ Seed the team, its sub-agent and the skill (API)

- ℹ skill → child · child → team → "HTTP 201 · 201"
- ✔ the skill attaches to the sub-agent and the sub-agent to the team (API) → "201 / 201"
- ✔ the team shows its sub-agent under Tools → "TOOLS\nToolkit\nMCP\nAgent\nPipeline\nQA5-team-child-12211742\nINTERNAL TOOLS\nAttachments\nImage creation\nData Analysis\nAgent & Pipeline Builder\nShow all"

![UJ-AGENT-018-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-0.png)

## Step 1 ✔ Publish → Preparation → Continue → Validation covers the team and passes

- ℹ Publish item disabled while the block is on → false
- ℹ validation report → "Publish version\nPreparation\nValidation\nPublishing\nWARNValidation WARN for version 206\nWarnings\nagent: QA5-team-12211742 (base)no conversation starters — users won't know how to begin\nRecommendations\nconsider a semantic version like 1.0.0 instead of 'qa5-team-pub-12211742'\nCancel\nPublish"
- ✔ validation reports no critical finding (sub-agent included) → "Publish version\nPreparation\nValidation\nPublishing\nWARNValidation WARN for version 206\nWarnings\nagent: QA5-team-12211742 (base)no conversation starters — users won't know how to begin\nRecommendations\nconsider a semantic version like 1.0.0 instead of 'qa5-team-pub-12211742'\nCancel\nPublish"
- ✔ no model finding → "Publish version\nPreparation\nValidation\nPublishing\nWARNValidation WARN for version 206\nWarnings\nagent: QA5-team-12211742 (base)no conversation starters — users won't know how to begin\nRecommendations\nconsider a semantic version like 1.0.0 instead of 'qa5-team-pub-12211742'\nCancel\nPublish"

![UJ-AGENT-018-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-1.png)
![UJ-AGENT-018-1-report.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-1-report.png)

## Step 2 ✔ Publish → the version is published

- ✔ Publish is enabled after validation → "Publish button"
- ℹ publish answer → ""
- ✔ the dialog closes and the version is listed → "closed"

![UJ-AGENT-018-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-2.png)
![UJ-AGENT-018-2-answer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-2-answer.png)

## Step 3 ✔ Agent Hub → the team card shows a clamped welcome with Show more

- ✔ a 13-line welcome is clamped and offers Show more (old app, TMS 4120) `[D21]` → "no Show more: the lines are joined into one short paragraph"

![UJ-AGENT-018-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-3.png)
![UJ-AGENT-018-3-listing.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-3-listing.png)

## Step 4 ✔ Show more → the full welcome text, then Show less

- ✔ the full welcome ends with its last line → "end marker"
- ✔ the button becomes Show less → "Show less"

![UJ-AGENT-018-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-4.png)

## Step 5 ✔ Open Fork → the dialog offers a project (the own project is not listed: parity)

- ℹ fork dialog → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nQA5-team-12211742\nType: agent\nCancel\nFork"
- ℹ project options → ["Select project", "QA TEAM"]
- ℹ PARITY: the own project is not offered (useForkTargetProjects.ts, #954); old app forks into the same project → {"preselected": "", "options": ["Select project", "QA TEAM"]}
- ℹ PARITY: no nested sub-agent / "Include skill" choice in the dialog; the fork carries them (step 6) → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nQA5-team-12211742\nType: agent\nCancel\nFork"
- ✔ the dialog offers another project to fork into → "Select project | QA TEAM"

![UJ-AGENT-018-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-5.png)
![UJ-AGENT-018-5-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-5-dialog.png)

## Step 6 ✔ Fork into the second project (twice) → the copies are listed there

- ℹ fork 1 notice → "A copy was created in the chosen project."
- ✔ fork 1 says a copy was created → "A copy was created in the chosen project."
- ℹ fork 2 notice → "A copy was created in the chosen project."
- ✔ fork 2 says a copy was created → "A copy was created in the chosen project."
- ℹ newest rows in the second project (API read, ids) → ["107 QA5-team-child-12211742", "106 QA5-team-child-12211742", "105 QA5-team-12211742", "104 QA5-team-child-12211742", "103 QA5-team-child-12211742", "102 QA5-team-12211742", "101 Baby Sitter Assistant", "100 Parrot"]
- ✔ two forks of the team are in the list → "rows named QA5-team-12211742: 2"
- ✔ the sub-agent travelled with the fork → "Agents\nQ\nQA5-team-child-12211742\nDraft\nQA5 specialist sub-agent of the team (UJ-AGENT-018): answers factual questions briefly.\nAV\nUpdated less than a minute ago\nForked from\nChat\nQ\nQA5-team-child-12211"

![UJ-AGENT-018-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-6.png)
![UJ-AGENT-018-6-fork1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-6-fork1.png)
![UJ-AGENT-018-6-fork2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-6-fork2.png)

## Step 7 ✔ Rename the first fork; ask the second "Who are you? use your sub-agent"

- ✔ the second fork's name is unchanged → "\"QA5-team-12211742\" vs \"QA5-team-12211742\""
- ✔ the reply carries a sub-agent marker (TCHILD or TSKILL) → "I am an AI assistant, and no sub-agent response is available. Ref: TSKILL-12211742\nRef: TEAM-12211742"
- ✔ the reply carries the team marker → "I am an AI assistant, and no sub-agent response is available. Ref: TSKILL-12211742\nRef: TEAM-12211742"
- ℹ sub-agent skill marker in the reply (LLM-dependent, parity: old app never) → true

![UJ-AGENT-018-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-7.png)

