# UJ-TOOLKIT-001 — Connect a system once: a GitHub toolkit with its credential, tools, save, reopen: latest run

**Corresponds to Old app** · run `12211158` · published 2026-12-22 12:35 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PASS** · old app **WORKS** · priority 1

Journey: [UJ-TOOLKIT-001](../../journeys/toolkit/UJ-TOOLKIT-001-connect-once.md) · spec: [UJ-TOOLKIT-001-connect-once.js](../../specs/toolkit/journeys/UJ-TOOLKIT-001-connect-once.js) · report: [2026-12-22-1235-dzianisslava-rerun.md](../../reports/toolkit/2026-12-22-1235-dzianisslava-rerun.md) · [history](../../history/toolkit/UJ-TOOLKIT-001.md) · all files: Release [`evidence-toolkit`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-toolkit)

🎬 **Video of the whole run:** [UJ-TOOLKIT-001-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Preconditions: secret, repo and marker named in round.env

- ℹ names for this run → {"credential": "qa5-tk-cred-12211158", "toolkit": "qa5-tk-j1-12211158"}

![UJ-TOOLKIT-001-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-0.png)

## Step 1 ✔ Toolkits & Indexes → New toolkit → GitHub type

- ✔ the GitHub form shows Toolkit Name, Description, Github Configuration, Embedding Model, Repository and branches → "Toolkits & Indexes New Toolkit Save Cancel CONFIGURATION Toolkit Name * Description Github Configuration * ​ Embedding Model ​ Embedding Model Active Branch Always Draft Pull Requests Base Branch Repository * TOOLS 0/49 Read Read-only 0 / 31 Get check runs for ref Get combined status for ref Get co
- ✔ a TOOLS section with a count is shown → "TOOLS 0/49"

![UJ-TOOLKIT-001-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-1.png)

## Step 2 ✔ Credential menu → New private github credentials opens the credential form in a new tab

- ✔ the menu offers "New private github credentials" → "create row"
- ✔ a new tab opens the GitHub credential form → "https://demo.elitea.ai/app/credentials/create-credential/github"

![UJ-TOOLKIT-001-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-2.png)
![UJ-TOOLKIT-001-2-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-2-menu.png)

## Step 3 ✔ Create the credential in the new tab: token from a project secret, Test connection, Save

- ✔ Test connection reports success → "Connection successful"
- ✔ Save creates the credential → "https://demo.elitea.ai/app/credentials/all"

![UJ-TOOLKIT-001-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-3.png)
![UJ-TOOLKIT-001-3-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-3-saved.png)
![UJ-TOOLKIT-001-3-test.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-3-test.png)

## Step 4 ✔ Back in the toolkit: pick the new credential, name, repository, two tools, Save

- ✔ the new credential is offered and carries no warning → "warning icons: 0"
- ✔ the Tools header counts 2 selected → "TOOLS 2/49"
- ✔ the toolkit saves and its detail page opens → "https://demo.elitea.ai/app/toolkits/all/270"

![UJ-TOOLKIT-001-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-4.png)
![UJ-TOOLKIT-001-4-cred-list.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-4-cred-list.png)

## Step 5 ✔ Reopen it from the Toolkits list

- ✔ the card is in the list → "qa5-tk-j1-12211158"
- ✔ the same name comes back → "qa5-tk-j1-12211158"
- ✔ the same credential comes back → "qa5-tk-cred-12211158"
- ✔ the same repository comes back → "dzianisslava/qa5-tk-fixtures"
- ✔ the same two tools are selected → "TOOLS 2/49"

![UJ-TOOLKIT-001-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-5.png)

## Step 6 ✔ Raw JSON shows the same configuration

- ✔ the JSON has the name, repository, the credential and both tools → "Toolkits & Indexes qa5-tk-j1-12211158 Configuration Indexes Save Discard JSON 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 ⌄ ⌄ ⌄ ⌄ { \"name\": \"qa5-tk-j1-12211158\", \"description\": \"\", \"settings\": { \"active_branch\": \"main\", \"always_draft_pull_requests\": false, \"app_id\"

![UJ-TOOLKIT-001-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-6.png)

## Step 7 ✔ Unsaved edit → Cancel reverts it

- ✔ Save becomes active while the form is dirty → "save enabled"
- ✔ Cancel reverts the description to the saved value → "before \"\" · after \"\""

![UJ-TOOLKIT-001-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-7.png)

## Step 8 ✔ Test → Read file of the marker file → the marker comes back

- ✔ the result shows "Marker: QA5-TK-4101" → "read_file (0.53 s round trip)\nThe tool ran and returned:\nMarker: QA5-TK-4101\n"
- ℹ cleanup toolkit → 204
- ℹ cleanup credential → 204

![UJ-TOOLKIT-001-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-8.png)
![UJ-TOOLKIT-001-8-result.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-8-result.png)

