# UJ-FORK-008 — What travels with a fork: model fallback, starters above the limit, Auto-discovery, editor notes, avatar: latest run

**KNOWN** · run `12292118` · 2026-12-29 · maryna-apanasik · round · demo.elitea.ai · cross-project (source project to a second project) · journey verdict **PARTIAL (D0, D1, D2, D3, D5)** · old app **WORKS** · priority 2

Journey: [UJ-FORK-008](../../journeys/fork/UJ-FORK-008-fork-keeps-settings.md) · spec: [UJ-FORK-008-fork-keeps-settings.js](../../specs/fork/journeys/UJ-FORK-008-fork-keeps-settings.js) · report: [2026-12-29-maryna-apanasik-UJ-FORK-008.md](../../reports/fork/2026-12-29-maryna-apanasik-UJ-FORK-008.md) · [history](../../history/fork/UJ-FORK-008.md)

Video and screenshots are not part of this PR (Release `evidence-fork` is uploaded separately).

Known defects: **D0** reproduced ([#4950](https://github.com/EliteaAI/elitea_issues/issues/4950)) · **D1** reproduced ([#4955](https://github.com/EliteaAI/elitea_issues/issues/4955)) · **D2** reproduced ([#4951](https://github.com/EliteaAI/elitea_issues/issues/4951)) · **D3** reproduced ([#4956](https://github.com/EliteaAI/elitea_issues/issues/4956)) · **D5** reproduced (new, not filed)

## Step 0 ✔ Seed the source agent (API): 8 starters, notes, welcome, a model no project lists

- ℹ target project resolved by name → "<TARGET_PROJECT>"
- ✔ the source opens with its name → "qa5-fk8-src-12292118"

## Step 1 ✘ Source editor: 8 starters (over the limit), editor notes, Auto-discovery, upload an avatar still

- ✔ the source shows all 8 starters in order → "Starter 1 FK8-12292118 | Starter 2 FK8-12292118 | Starter 3 FK8-12292118 | Starter 4 FK8-12292118 | Starter 5 FK8-12292118 | Starter 6 FK8-12292118 | Starter 7 FK8-12292118 | Starter 8 FK8-12292118"
- ✔ the source shows its editor notes → "FK8 editor notes original 12292118"
- ✘ the editor has an Auto-discovery switch (old app: General, under the description) `[D1]` → "no Auto-discovery text on the editor"
- ✔ the Still slot shows "Own file" after the upload → "Own file"

## Step 2 ✘ Open ⋮ → Fork: the dialog names the agent and shows its editor notes

- ℹ fork dialog → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fk8-src-12292118\nType: agent\nEDITOR NOTES\nFK8 editor notes original 12292118\nCancel\nFork"
- ✔ the dialog is titled Fork parameters → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fk8-src-12292118\nType: agent\nEDITOR "
- ✔ the dialog names the agent and its type → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fk8-src-12292118\nType: agent\nEDITOR NOTES\nFK8 editor notes original 12292118\nCancel\nFork"
- ✔ the dialog shows the open version's editor notes → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fk8-src-12292118\nType: agent\nEDITOR NOTES\nFK8 editor notes original 12292118\nCancel\nFork"
- ✘ the PROJECT field shows a project name or a "Select project" prompt, never a blank `[D0]` → """"
- ℹ PROJECT field before choosing → "(blank)"
- ℹ project options → ["Select project", "<TARGET_PROJECT>"]
- ✔ the project the agent lives in is not offered as a target → "options: Select project | <TARGET_PROJECT>; own: <SOURCE_PROJECT>"
- ℹ target project → "<TARGET_PROJECT>"

## Step 3 ✘ Fork → a copy is created and the app opens it

- ℹ fork notice → "A copy was created in the chosen project."
- ✔ the fork reports a created copy (old: "Fork Complete") → "A copy was created in the chosen project."
- ✘ the app opens the copy (NG docs: "takes you to it"; old: Got it opens the fork) `[D2]` → "https://demo.elitea.ai/app/agents/all/146?name=qa5-fk8-src-12292118"
- ✔ one fork exists in the target project → "rows named qa5-fk8-src-12292118 besides the source: 1"
- ✔ the source project got no extra copy → "no extra row in the source project"

## Step 4 ✔ The fork keeps the 8 starters in order, the welcome and the editor notes

- ✔ the fork shows all 8 starters in source order → "Starter 1 FK8-12292118 | Starter 2 FK8-12292118 | Starter 3 FK8-12292118 | Starter 4 FK8-12292118 | Starter 5 FK8-12292118 | Starter 6 FK8-12292118 | Starter 7 FK8-12292118 | Starter 8 FK8-12292118"
- ✔ the fork shows the source's editor notes → "FK8 editor notes original 12292118"
- ✔ the fork is not labelled as forked from an unrelated Marketplace listing (old: no banner for a fork of a private agent) → "Forked from:"

## Step 5 ✔ The fork's model is one the project lists (the source's model is missing)

- ℹ model selector text → "GPT-6.1-Terra"
- ℹ PARITY: old app stores the first model of the list on the fork; NG editor shows a model name → "GPT-6.1-Terra"
- ℹ INFO stored model on the fork (API): the stored name is kept, the editor shows the project default → "qa5-ghost-model-not-in-any-project"
- ✔ the fork's editor shows a model the project lists → "GPT-6.1-Terra"

## Step 6 ✘ Auto-discovery stays OFF on the fork

- ✘ the fork's editor has an Auto-discovery switch `[D1]` → "Auto-discovery text"

## Step 7 ✔ The avatar still travels with the fork

- ✔ the fork's Still slot shows "Own file" → "Own file"

## Step 8 ✘ The fork answers with the source's marker

- ✘ the reply carries the source's marker (the fork runs on a model that exists) `[D5]` → "y\n\nThe model service rejected this request. Check the selected model and its settings, or ask an administrator to inspect the execution logs.\n\nMODEL_REQUEST_REJECTED\n\nDetails for support\n2 minutes ago"

## Step 9 ✘ Editor notes over two forks: A → B (edited) → C; A stays

- ✘ right after Save the fork dialog already shows B's new notes (TMS 3767 step 21) `[D3]` → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fk8-src-12292118\nType: agent\nEDITOR NOTES\nFK8 editor notes original 12292118\nCancel\nFork"
- ✔ B shows the edited notes after a reload → "FK8 editor notes MODIFIED IN B 12292118"
- ✔ the fork dialog of B shows B's current notes → "Fork parameters\nPROJECT\n​\n​\nMAIN ENTITY\nqa5-fk8-src-12292118\nType: agent\nEDITOR NOTES\nFK8 editor notes MODIFIED IN B 12292118\nCancel\nFork"
- ℹ PROJECT field before choosing → "(blank)"
- ℹ project options → ["Select project", "<SOURCE_PROJECT>"]
- ✔ the project the agent lives in is not offered as a target → "options: Select project | <SOURCE_PROJECT>; own: <TARGET_PROJECT>"
- ℹ second fork notice → "A copy was created in the chosen project."
- ✔ a second fork C exists in the source project → "rows: 1"
- ℹ project switched in storage → {"from": "33", "to": "21"}
- ✔ C carries B's edited notes → "FK8 editor notes MODIFIED IN B 12292118"
- ✔ A still has the original notes → "FK8 editor notes original 12292118"

## Step 10 ✔ Clean up: the source and the forks in both projects (API, exact run name only)

- ℹ delete agent qa5-fk8-src-12292118 #152 in <TARGET_PROJECT> → "HTTP 204"
- ℹ delete agent qa5-fk8-src-12292118 #147 in <RUN_PID> → "HTTP 204"
- ℹ delete agent qa5-fk8-src-12292118 #146 in <RUN_PID> → "HTTP 204"
- ✔ nothing of this run is left in the source and target projects → "3 deleted, 0 left"
