# UJ-FORK-001 — Copy my agent's chosen version into a team project and keep working on it there: latest run

**FAIL** · run `12280944` · published 2026-12-28 06:45 UTC · maryna-apanasik · round · demo.elitea.ai · journey verdict **BLOCKED (steps 3-6; step 2 FAIL, D1)** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-FORK-001](../../journeys/fork/UJ-FORK-001-fork-chosen-version-to-team.md) · spec: [UJ-FORK-001-fork-chosen-version-to-team.js](../../specs/fork/journeys/UJ-FORK-001-fork-chosen-version-to-team.js) · report: [2026-12-28-maryna-apanasik.md](../../reports/fork/2026-12-28-maryna-apanasik-UJ-FORK-001.md) · [history](../../history/fork/UJ-FORK-001.md) · all files: Release [`evidence-fork`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-fork)

🎬 **Video of the whole run:** [UJ-FORK-001-FAIL.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-FAIL.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Seed the agent with three versions (API)

- ✔ the agent opens on version v2 (route carries the v2 id) → "/app/agents/all/118/142?name=qa5-fork-12280944"

![UJ-FORK-001-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-0.png)

## Step 1 ✔ Open the agent on its non-latest version v2

- ✔ the open version is v2, not the latest v3 (the route carries the v2 id) → "/app/agents/all/118/142?name=qa5-fork-12280944"
- ✔ the v2 instructions carry the v2 marker → "Ref: FORK-V2-12280944"

![UJ-FORK-001-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-1.png)

## Step 2 ✘ Menu → Fork → "Fork parameters": source project excluded, Fork disabled, Editor notes read-only

- ℹ fork dialog → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fork-12280944\nType: agent\nEDITOR NOTES\nEditor note FORK-NOTE-12280944: keep v2 for the team\nCancel\nFork"
- ✔ the dialog title reads "Fork parameters" → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fork-12280944\nType: agent\nEDITOR NOT"
- ✔ the main entity is the agent, type agent → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fork-12280944\nType: agent\nEDITOR NOTES\nEditor note FORK-NOTE-12280944: keep v2 for the team\nCancel\nFork"
- ✘ Fork is disabled until a project is picked `[D1]` → "Fork button"
- ✔ the Editor notes of v2 are shown → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fork-12280944\nType: agent\nEDITOR NOTES\nEditor note FORK-NOTE-12280944: keep v2 for the team\nCancel\nFork"
- ✔ the Editor notes are read-only (no input holds them) → "no field with the note"
- ℹ project options → ["Select project"]
- ℹ source exclusion not decidable: the dialog offers no project at all → "options: Select project; source: Private"

![UJ-FORK-001-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-2.png)
![UJ-FORK-001-2-options.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-2-options.png)

## Step 3 ✘ Pick the target project → Fork → the copy is created

- ℹ delete source → "HTTP 204"
- ✘ spec ran to the end (no exception) → "Error: BLOCKED: the Fork dialog offers no project besides \"Select project\" (account has only the source project <RUN_PID>); a second project the account can write to is needed"
- error: BLOCKED: the Fork dialog offers no project besides "Select project" (account has only the source project <RUN_PID>); a second project the account can write to is needed

![UJ-FORK-001-3-error.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-3-error.png)

