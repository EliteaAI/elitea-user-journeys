# UJ-FORK-003 — Fork and the Viewer role: latest run

**KNOWN** · run `12301339` · published 2026-12-30 09:53 UTC · maryna-apanasik · round · demo.elitea.ai · journey verdict **PARTIAL (D1, D2, D3 candidate; Viewer steps BLOCKED)** · old app **WORKS** · priority 1

Journey: [UJ-FORK-003](../../journeys/fork/UJ-FORK-003-fork-viewer-role.md) · spec: [UJ-FORK-003-fork-viewer-role.js](../../specs/fork/journeys/UJ-FORK-003-fork-viewer-role.js) · report: [2026-12-30-maryna-apanasik-UJ-FORK-003.md](../../reports/fork/2026-12-30-maryna-apanasik-UJ-FORK-003.md) · [history](../../history/fork/UJ-FORK-003.md) · all files: Release [`evidence-fork`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-fork)

Video and screenshots are not part of this PR (Release `evidence-fork` is uploaded separately).

Known defects: **D1** reproduced · **D2** reproduced · **D3** reproduced

## Step 0 ✔ Seed an agent and a pipeline in the source project (API)

- ✔ the agent opens in the source project → "/app/agents/all/170?name=qa5-fk3-agent-12301339"

`UJ-FORK-003-0.png`

## Step 1 ✘ Agent: ⋮ → Fork → "Fork parameters": agent entity, the source project is not in the target list

- ℹ fork dialog → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fk3-agent-12301339\nType: agent\nCancel\nFork"
- ✔ the dialog title reads "Fork parameters" → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fk3-agent-12301339\nType: agent\nCance"
- ✔ the main entity is the agent, type agent → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fk3-agent-12301339\nType: agent\nCancel\nFork"
- ✘ Fork is disabled until a project is picked `[D1]` → "Fork button"
- ℹ project options → ["Select project", "<TARGET>"]
- ✔ the source project is not offered as a target → "options: Select project | <TARGET>"

`UJ-FORK-003-1.png`
`UJ-FORK-003-1-options.png`

## Step 2 ✔ Viewer: fork the agent into a project where the account is only a Viewer → rejected

- ℹ BLOCKED step 2 → "no Viewer project: pass RUN_VARS=\"VIEWER:'<name>',VIEWER_PID:'<id>'\" (an account with the Viewer role only in that project)"

`UJ-FORK-003-2.png`

## Step 3 ✔ Viewer: fork the pipeline into the same project → rejected

- ℹ BLOCKED step 3 → "no Viewer project: pass RUN_VARS=\"VIEWER:'<name>',VIEWER_PID:'<id>'\" (an account with the Viewer role only in that project)"

`UJ-FORK-003-3.png`

## Step 4 ✔ Nothing was created in the Viewer project; the API answers 403 for the account

- ℹ BLOCKED step 4 → "no VIEWER_PID: pass RUN_VARS=\"VIEWER:'<name>',VIEWER_PID:'<id>'\""

`UJ-FORK-003-4.png`

## Step 5 ✘ SIMULATED 403: how the dialog shows a refused fork (the Viewer project itself is not needed)

- ℹ real 403 body from a project the account may not use (GET, shape only) → "HTTP 403 {\"error\":\"insufficient permissions\"}"
- ℹ simulated 403 shown as → "error:insufficient permissions"
- ✔ the fork request went out once and the stub answered 403 (nothing reached the server) → "hits 1"
- ✔ the dialog shows an error and no success notice → "error:insufficient permissions"
- ✘ the message says "Access denied" and names the project (old app: Access denied: you don't have permission to fork into the "<project>" project) `[D3]` → "error:insufficient permissions"

`UJ-FORK-003-5.png`
`UJ-FORK-003-5-simulated-403.png`

## Step 6 ✘ Editor/Admin: fork the agent into a project with edit rights → no error

- ✔ Fork is enabled once an editable project is picked → "<TARGET>"
- ℹ after Fork → "notice:A copy was created in the chosen project."
- ✔ the agent fork into the editable project works with no error ("Access denied" never appears) → "notice:A copy was created in the chosen project."
- ✘ a "Fork Complete" view with a Got it button is shown (old app) `[D2]` → "notice:A copy was created in the chosen project."
- ✔ the agent copy exists in the editable project under the same name → "target has the copy"

`UJ-FORK-003-6.png`
`UJ-FORK-003-6-forked.png`

## Step 7 ✘ Editor/Admin: fork the pipeline into the same project → no error

- ✔ Fork is enabled once an editable project is picked → "<TARGET>"
- ℹ after Fork → "notice:A copy was created in the chosen project."
- ✔ the pipeline fork into the editable project works with no error ("Access denied" never appears) → "notice:A copy was created in the chosen project."
- ✘ a "Fork Complete" view with a Got it button is shown (old app) `[D2]` → "notice:A copy was created in the chosen project."
- ✔ the pipeline copy exists in the editable project under the same name → "target has the copy"

`UJ-FORK-003-7.png`
`UJ-FORK-003-7-forked.png`

## Step 8 ✔ Catalog (Marketplace): Hire / Fork is offered in a project with edit rights

- ✔ Hire is enabled in a project where the account can create agents → "marketplace-hire"
- ✔ the Hire menu offers Fork → "marketplace-hire-fork"
- ℹ BLOCKED step 8 → "Viewer half: no VIEWER_PID, so \"Hire is disabled in a Viewer project\" was not looked at"
- ℹ Hire/Fork wizard not walked to the end → "NOT RUN: the Catalog hire creates a copy; covered by the dialog fork of steps 6-7"
- ℹ delete agent → "HTTP 204"
- ℹ delete pipeline → "HTTP 204"
- ℹ delete agent → "HTTP 204"
- ℹ delete pipeline → "HTTP 204"

`UJ-FORK-003-8.png`
`UJ-FORK-003-8-hire-menu.png`

## Step 9 ✔ Cleanup: delete the copies and the fixtures (API)

- ℹ blocked steps → "2, 3, 4, 8"

`UJ-FORK-003-9.png`

