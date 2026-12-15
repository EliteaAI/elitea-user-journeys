# UJ-TOOLKIT-001 — Connect a system once: a GitHub toolkit with its credential, tools, save, reopen: latest run

**Corresponds to Old app** · run `12141106` · published 2026-12-14 07:11 UTC · SamvelSimonyan · round · demo.elitea.ai 16 · journey verdict **PASS** · old app **WORKS** · priority 1

Journey: [UJ-TOOLKIT-001](../../journeys/toolkit/UJ-TOOLKIT-001-connect-once.md) · spec: [UJ-TOOLKIT-001-connect-once.js](../../specs/toolkit/journeys/UJ-TOOLKIT-001-connect-once.js) · report: [2026-12-11-SamvelSimonyan.md](../../reports/toolkit/2026-12-11-SamvelSimonyan.md) · [history](../../history/toolkit/UJ-TOOLKIT-001.md) · all files: Release [`evidence-toolkit`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-toolkit)

🎬 **Video of the whole run:** [UJ-TOOLKIT-001-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Preconditions: secret, repo and marker named in round.env

- ℹ names for this run → {"credential": "qa5-tk-cred-12141106", "toolkit": "qa5-tk-j1-12141106"}

![UJ-TOOLKIT-001-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-0.png)

## Step 1 ✔ Toolkits & Indexes → New toolkit → GitHub type

- ✔ the GitHub form shows Toolkit Name, Description, Github Configuration, Embedding Model, Repository and branches → "Toolkits & Indexes New Toolkit Save Cancel CONFIGURATION Toolkit Name * Description Github Configuration * ​ Embedding Model ​ Embedding Model Active Branch Base Branch Repository * TOOLS 0/45 Read Read-only 0 / 27 Get commit changes Get commits Get commits diff Get files from directory Get issue G
- ✔ a TOOLS section with a count is shown → "TOOLS 0/45"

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
- ✔ the Tools header counts 2 selected → "TOOLS 2/45"
- ✔ the toolkit saves and its detail page opens → "https://demo.elitea.ai/app/toolkits/all/38"

![UJ-TOOLKIT-001-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-4.png)
![UJ-TOOLKIT-001-4-cred-list.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-4-cred-list.png)

## Step 5 ✔ Reopen it from the Toolkits list

- ✔ the card is in the list → "qa5-tk-j1-12141106"
- ✔ the same name comes back → "qa5-tk-j1-12141106"
- ✔ the same credential comes back → "qa5-tk-cred-12141106"
- ✔ the same repository comes back → "SamvelSimonyan/testRepo"
- ✔ the same two tools are selected → "TOOLS 2/45"

![UJ-TOOLKIT-001-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-5.png)

## Step 6 ✔ Raw JSON shows the same configuration

- ✔ the JSON has the name, repository, the credential and both tools → "Toolkits & Indexes qa5-tk-j1-12141106 Configuration Indexes Save Cancel JSON 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 ⌄ ⌄ ⌄ ⌄ { \"name\": \"qa5-tk-j1-12141106\", \"settings\": { \"active_branch\": \"main\", \"app_id\": null, \"base_branch\": \"main\", \"base_url\": \"https://api.github

![UJ-TOOLKIT-001-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-6.png)

## Step 7 ✔ Unsaved edit → Cancel reverts it

- ✔ Save becomes active while the form is dirty → "save enabled"
- ✔ Cancel reverts the description to the saved value → "before \"\" · after \"\""

![UJ-TOOLKIT-001-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-7.png)

## Step 8 ✔ Test → Read file of the marker file → the marker comes back

- ✔ the result shows "Marker: QA5-TK-4101" → "The tool ran and returned:\n# QA5 toolkit journeys\n\nMarker: QA5-TK-4101\n\nThis file is read by the Elitea NG toolkit user journeys (UJ-TOOLKIT-*). Do not edit.\n"
- ℹ cleanup toolkit → 204
- ℹ cleanup credential → 204

![UJ-TOOLKIT-001-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-8.png)
![UJ-TOOLKIT-001-8-result.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-001-8-result.png)

