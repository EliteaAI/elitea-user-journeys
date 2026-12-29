# UJ-FORK-007 — Fork safeguards: cancel leaves nothing, forking the same agent again gives another copy, a 50-skill agent forks at the skill limit: latest run

**KNOWN** · run `12292053` · 2026-12-29 · maryna-apanasik · round · demo.elitea.ai · cross-project (source project to a second project) · journey verdict **PARTIAL (D1, D2, D3)** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-FORK-007](../../journeys/fork/UJ-FORK-007-fork-safeguards.md) · spec: [UJ-FORK-007-fork-safeguards.js](../../specs/fork/journeys/UJ-FORK-007-fork-safeguards.js) · report: [2026-12-29-maryna-apanasik-UJ-FORK-007.md](../../reports/fork/2026-12-29-maryna-apanasik-UJ-FORK-007.md) · [history](../../history/fork/UJ-FORK-007.md)

Video and screenshots are not part of this PR (Release `evidence-fork` is uploaded separately).

Known defects: **D1** reproduced ([#4950](https://github.com/elitea-ng/elitea-platform/issues/4950) (open)) · **D2** reproduced ([#4951](https://github.com/elitea-ng/elitea-platform/issues/4951) (open)) · **D3** reproduced ([#4954](https://github.com/elitea-ng/elitea-platform/issues/4954) (open))

## Step 0 ✔ Seed the agent and the 50-skill agent (API)

- ℹ skills seeded and attached → 50
- ℹ target project resolved by name → "<TARGET_PROJECT>"
- ✔ the fixture agent opens in the editor → "qa5-fk007-12292053"

## Step 1 ✘ Open Fork, then Cancel → nothing is created

- ℹ dialog text → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fk007-12292053\nType: agent\nCancel\nFork"
- ✔ the dialog is titled "Fork parameters" → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fk007-12292053\nType: agent\nCancel\nFork"
- ✔ it names the agent being forked (MAIN ENTITY) and its type → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fk007-12292053\nType: agent\nCancel\nFork"
- ℹ PROJECT field shows → "(blank)"
- ✘ the PROJECT field shows a project name or a "Select project" prompt, never a blank `[D1]` → "\"\""
- ℹ project options → ["Select project", "<TARGET_PROJECT>"]
- ✔ the source project is not offered as a target → "options: Select project | <TARGET_PROJECT>; source: <SOURCE_PROJECT>"
- ✔ Cancel closes the dialog → "fork-entity-dialog gone"
- ✔ the user stays on the source agent → "/app/agents/all/141?name=qa5-fk007-12292053"
- ✔ exactly one agent with this name is in the Agents list → "agents named qa5-fk007-12292053"
- ✔ Cancel left nothing in the target project (API) → "agents named qa5-fk007-12292053 in <TARGET_PROJECT>"

## Step 2 ✔ Open Fork, close with X → nothing is created

- ℹ project options → ["Select project", "<TARGET_PROJECT>"]
- ✔ the source project is not offered as a target → "options: Select project | <TARGET_PROJECT>; source: <SOURCE_PROJECT>"
- ✔ X closes the dialog → "fork-entity-dialog gone"
- ✔ the user stays on the source agent → "/app/agents/all/141?name=qa5-fk007-12292053"
- ✔ still exactly one agent with this name → "agents named qa5-fk007-12292053"
- ✔ X left nothing in the target project (API) → "agents named qa5-fk007-12292053 in <TARGET_PROJECT>"

## Step 3 ✘ Fork my agent into the project → a copy there, with a confirmation

- ℹ project options → ["Select project", "<TARGET_PROJECT>"]
- ✔ the source project is not offered as a target → "options: Select project | <TARGET_PROJECT>; source: <SOURCE_PROJECT>"
- ✘ a "Fork Complete" confirmation names the forked agent (as the old app: "1 agents: <name>", Got it) `[D2]` → "a notice appeared, no Fork Complete dialog"
- ℹ copy ids → ["147"]
- ✔ the Agents list of the target project shows 1 agent(s) with this name → "agents named qa5-fk007-12292053 in <TARGET_PROJECT>"
- ✔ the copy shows "Forked from" its source (card or table view) → "entity-card-forked-from / entity-row-forked-from"
- ℹ project switched in storage → {"from": "33", "to": "21"}
- ✔ the source project still has exactly one such agent → "agents named qa5-fk007-12292053 in the source"

## Step 4 ✔ Fork the same agent again → a third copy, no "already exists" refusal

- ℹ project options → ["Select project", "<TARGET_PROJECT>"]
- ✔ the source project is not offered as a target → "options: Select project | <TARGET_PROJECT>; source: <SOURCE_PROJECT>"
- ✔ no "already exist" / error message appears → "Q\nProject:\n<SOURCE_PROJECT>\nChats\nPinned\nhi all, nice purple\nArchived\nApplications\nArtifacts\nMarketplace\nWorkshop\nAgents\nPipelines\nSkills\nToolkits & Indexes\nMCPs\nMA\nMaryna Apanasik\n, Account menu\nAgents\nqa5-fk007-12292053\nbase\nSave As Version\nOpen in Chats\nStop agent\nA copy was created in the chosen project."
- ✔ the Agents list of the target project shows 2 agents with this name → "agents named qa5-fk007-12292053 in <TARGET_PROJECT>"
- ✔ the two copies are different agents → "147, 148"
- ✔ the second copy opens as its own agent and keeps the instructions marker → "148"

## Step 5 ✘ Fork the agent that has 50 skills (at the limit) → the copy keeps all 50

- ℹ project switched in storage → {"from": "33", "to": "21"}
- ✔ the source agent shows 50/50 skills → "50/50 skills added."
- ℹ dialog text → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fk007-full-12292053\nType: agent\nCancel\nFork"
- ℹ project options → ["Select project", "<TARGET_PROJECT>"]
- ✔ the source project is not offered as a target → "options: Select project | <TARGET_PROJECT>; source: <SOURCE_PROJECT>"
- ✘ the dialog has a Skills section saying "50 of 50 skills selected (the target project allows at most 50 per agent)" `[D3]` → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fk007-full-12292053\nType: agent\nCancel\nFork"
- ✔ a copy of the 50-skill agent exists in the target project → "149"
- ℹ skill records named like the fixture skills: source / target project → "50 / 50 (the fork creates NEW skill records for the copy; same project: 50 = 50 + 50 new)"
- ✔ the copy shows 50/50 skills, none dropped → "50/50 skills added."

## Step 6 ✔ Fork into a project that already holds the maximum — over the limit

- ℹ NOT RUN → "the over-limit message (#7233) needs max_skills_per_agent < 50 set by an admin; the env limit is 50 and a 50-skill agent is the maximum"

## Step 7 ✔ Clean up the fixtures: copies and forked skills in the target, sources in the source project (API)

- ℹ delete agent qa5-fk007-12292053 #147 in 33 → "HTTP 204"
- ℹ delete agent qa5-fk007-12292053 #148 in 33 → "HTTP 204"
- ℹ delete agent qa5-fk007-full-12292053 #149 in 33 → "HTTP 204"
- ℹ delete agent qa5-fk007-12292053 #141 in 21 → "HTTP 204"
- ℹ delete agent qa5-fk007-full-12292053 #142 in 21 → "HTTP 204"
- ✔ nothing of this run is left in the source and target projects → "105 deleted, 0 left"
