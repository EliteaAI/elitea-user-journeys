# UJ-FORK-001 — Copy my agent's chosen version into a team project and keep working on it there: latest run

**KNOWN** · run `12281705` · published 2026-12-28 14:03 UTC · maryna-apanasik · round · demo.elitea.ai · journey verdict **PARTIAL (D1, D2)** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-FORK-001](../../journeys/fork/UJ-FORK-001-fork-chosen-version-to-team.md) · spec: [UJ-FORK-001-fork-chosen-version-to-team.js](../../specs/fork/journeys/UJ-FORK-001-fork-chosen-version-to-team.js) · report: [2026-12-28-maryna-apanasik.md](../../reports/fork/2026-12-28-maryna-apanasik-UJ-FORK-001.md) · [history](../../history/fork/UJ-FORK-001.md) · all files: Release [`evidence-fork`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-fork)

🎬 **Video of the whole run:** [UJ-FORK-001-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced

## Step 0 ✔ Seed the agent with three versions (API)

- ✔ the agent opens on version v2 (route carries the v2 id) → "/app/agents/all/123/192?name=qa5-fork-12281705"

![UJ-FORK-001-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-0.png)

## Step 1 ✔ Open the agent on its non-latest version v2

- ✔ the open version is v2, not the latest v3 (the route carries the v2 id) → "/app/agents/all/123/192?name=qa5-fork-12281705"
- ✔ the v2 instructions carry the v2 marker → "Ref: FORK-V2-12281705"

![UJ-FORK-001-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-1.png)

## Step 2 ✘ Menu → Fork → "Fork parameters": source project excluded, Fork disabled, Editor notes read-only

- ℹ fork dialog → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fork-12281705\nType: agent\nEDITOR NOTES\nEditor note FORK-NOTE-12281705: keep v2 for the team\nCancel\nFork"
- ✔ the dialog title reads "Fork parameters" → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fork-12281705\nType: agent\nEDITOR NOT"
- ✔ the main entity is the agent, type agent → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fork-12281705\nType: agent\nEDITOR NOTES\nEditor note FORK-NOTE-12281705: keep v2 for the team\nCancel\nFork"
- ✘ Fork is disabled until a project is picked `[D1]` → "Fork button"
- ✔ the Editor notes of v2 are shown → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fork-12281705\nType: agent\nEDITOR NOTES\nEditor note FORK-NOTE-12281705: keep v2 for the team\nCancel\nFork"
- ✔ the Editor notes are read-only (no input holds them) → "no field with the note"
- ℹ project options → ["Select project", "project_user_65"]
- ✔ the source project is not offered as a target → "options: Select project | project_user_65; source: QA TEAM"

![UJ-FORK-001-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-2.png)
![UJ-FORK-001-2-options.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-2-options.png)

## Step 3 ✘ Pick the target project → Fork → the copy is created

- ✔ Fork is enabled once a project is picked → "project_user_65"
- ℹ after Fork → "notice:A copy was created in the chosen project."
- ✔ the fork reports success ("Fork Complete" in old app; notice "A copy was created" in NG) → "notice:A copy was created in the chosen project."
- ✘ a "Fork Complete" view with a Got it button is shown (old app) `[D2]` → "notice:A copy was created in the chosen project."

![UJ-FORK-001-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-3.png)

## Step 4 ✘ Got it → the fork opens in the target project: one version, configuration preserved

- ✔ the copy exists in the target project under the same name → "target project_user_65: qa5-fork-12281705, QA5-Files-Agent-12221621, qa5-j18-12221446-agent, qa5-j17-12221440-parent, qa5-j17-12221440-warehouse"
- ✘ after Got it the browser is on the fork `[D2]` → "/app/agents/all/123/192?name=qa5-fork-12281705"
- ✔ the page shows the v2 instructions marker → "Ref: FORK-V2-12281705"
- ✔ the page shows the v2 welcome message → "Welcome v2 FORK-WELCOME-12281705"
- ✔ exactly one version → "versions: v2"
- ✔ the Editor notes of v2 travelled with the fork → "Editor note FORK-NOTE-12281705: keep v2 for the team"
- ℹ the single version is named → "v2 (old app: \"base\")"
- ✔ the fork is marked as forked → "true (list row)"

![UJ-FORK-001-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-4.png)

## Step 5 ✔ "Forked from": card and table view

- ✔ card view: the fork shows a "Forked from" indicator → "list text"
- ✔ table view: the fork shows a "Forked from" indicator → "list text"
- ℹ NG: clicking "Forked from" in the table opens → "/app/agents/all/123 (the source) (old app: the icon is not clickable, its tooltip names the source)"

![UJ-FORK-001-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-5.png)
![UJ-FORK-001-5-card.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-5-card.png)

## Step 6 ✔ Rename the fork → the source keeps its name

- ✔ the source agent still has its own name → "\"qa5-fork-12281705\" vs \"qa5-fork-12281705\""
- ✔ the fork carries the new name → "qa5-fork-12281705-renamed"

![UJ-FORK-001-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-6.png)

## Step 7 ✔ Clean up the fixtures (API)

- ℹ delete fork → "HTTP 204"
- ℹ delete source → "HTTP 204"
- ✔ cleanup requests were sent → "see info rows"

![UJ-FORK-001-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-fork/UJ-FORK-001-7.png)

