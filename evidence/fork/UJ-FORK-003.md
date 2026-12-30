# UJ-FORK-003 — Fork and the Viewer role: latest run

**KNOWN** · run `12301429` · published 2026-12-30 10:37 UTC · maryna-apanasik · round · demo.elitea.ai · journey verdict **FAIL (D4; D1, D2 known)** · old app **WORKS** · priority 1

Journey: [UJ-FORK-003](../../journeys/fork/UJ-FORK-003-fork-viewer-role.md) · spec: [UJ-FORK-003-fork-viewer-role.js](../../specs/fork/journeys/UJ-FORK-003-fork-viewer-role.js) · report: [2026-12-30-maryna-apanasik-UJ-FORK-003.md](../../reports/fork/2026-12-30-maryna-apanasik-UJ-FORK-003.md) · [history](../../history/fork/UJ-FORK-003.md) · all files: Release [`evidence-fork`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-fork)

Video and screenshots are not part of this PR (Release `evidence-fork` is uploaded separately).

Known defects: **D1** reproduced · **D2** reproduced · **D4** reproduced

## Step 0 ✔ Seed an agent and a pipeline in the source project (API)

- ✔ the agent opens in the source project → "/app/agents/all/187?name=qa5-fk3-agent-12301429"

`UJ-FORK-003-0.png`

## Step 1 ✘ Agent: ⋮ → Fork → "Fork parameters": agent entity, the source project is not in the target list

- ℹ fork dialog → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fk3-agent-12301429\nType: agent\nCancel\nFork"
- ✔ the dialog title reads "Fork parameters" → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fk3-agent-12301429\nType: agent\nCance"
- ✔ the main entity is the agent, type agent → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fk3-agent-12301429\nType: agent\nCancel\nFork"
- ✘ Fork is disabled until a project is picked `[D1]` → "Fork button"
- ℹ project options → ["Select project", "<VIEWER>", "<TARGET>"]
- ✔ the source project is not offered as a target → "options: Select project | <VIEWER> | <TARGET>"
- ℹ the Viewer project is offered in the list → "true"

`UJ-FORK-003-1.png`
`UJ-FORK-003-1-options.png`

## Step 2 ✘ Viewer: fork the agent into a project where the account is only a Viewer → rejected

- ℹ project options → ["Select project", "<VIEWER>", "<TARGET>"]
- ℹ after Fork → "notice:A copy was created in the chosen project."
- ✘ the fork of the agent into the Viewer project is rejected with an error in the dialog `[D4]` → "notice:A copy was created in the chosen project."
- ℹ wording of the refusal not evaluated → "the fork was not refused (D4)"
- ✘ no success notice and no "Got it" `[D4]` → "dialog state"

`UJ-FORK-003-2.png`
`UJ-FORK-003-2-options.png`
`UJ-FORK-003-2-rejected.png`

## Step 3 ✘ Viewer: fork the pipeline into the same project → rejected

- ℹ project options → ["Select project", "<VIEWER>", "<TARGET>"]
- ℹ after Fork → "notice:A copy was created in the chosen project."
- ✘ the fork of the pipeline into the Viewer project is rejected with an error in the dialog `[D4]` → "notice:A copy was created in the chosen project."
- ℹ wording of the refusal not evaluated → "the fork was not refused (D4)"
- ✘ no success notice and no "Got it" `[D4]` → "dialog state"

`UJ-FORK-003-3.png`
`UJ-FORK-003-3-options.png`
`UJ-FORK-003-3-rejected.png`

## Step 4 ✘ Nothing was created in the Viewer project; the account has no create permission there

- ✔ the role check: the account has no models.applications.applications.create in the Viewer project → "78 permissions"
- ℹ the account holds models.applications.fork.post in the Viewer project → "true"
- ✔ a direct create in the Viewer project answers 403 (control: creating is refused) → "HTTP 403 {\"error\":\"insufficient permissions\"}"
- ✘ no copy of the agent exists in the Viewer project `[D4]` → "qa5-fk3-pipe-12301429, qa5-fk3-agent-12301429, qa5-fk3-pipe-12301421, qa5-fk3-agent-12301421"
- ✘ no copy of the pipeline exists in the Viewer project `[D4]` → "qa5-fk3-pipe-12301429, qa5-fk3-pipe-12301421"

`UJ-FORK-003-4.png`

## Step 5 ✔ SIMULATED 403: how the dialog words a refused fork (the real Viewer project does not refuse, D4)

- ℹ real 403 body from a project the account may not use (GET, shape only) → "HTTP 403 {\"error\":\"insufficient permissions\"}"
- ℹ simulated 403 shown as → "error:insufficient permissions"
- ✔ the fork request went out once and the stub answered 403 (nothing reached the server) → "hits 1"
- ✔ the dialog shows an error and no success notice → "error:insufficient permissions"
- ℹ wording of a refused fork (old app: Access denied: you don't have permission to fork into the "<project>" project) → "error:insufficient permissions"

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
- ✔ in the Viewer project Hire is disabled (no applications.create) → "marketplace-hire"
- ℹ Hire/Fork wizard not walked to the end → "NOT RUN: the Catalog hire creates a copy; covered by the dialog fork of steps 6-7"
- ℹ delete agent → "HTTP 204"
- ℹ delete pipeline → "HTTP 204"
- ℹ delete agent → "HTTP 403"
- ℹ delete pipeline → "HTTP 403"
- ℹ delete agent → "HTTP 204"
- ℹ delete pipeline → "HTTP 204"

`UJ-FORK-003-8.png`
`UJ-FORK-003-8-hire-menu.png`
`UJ-FORK-003-8-viewer-hire.png`

## Step 9 ✔ Cleanup: delete the copies and the fixtures (API)

- ℹ blocked steps → "none"

`UJ-FORK-003-9.png`

