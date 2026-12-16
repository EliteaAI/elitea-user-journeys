# UJ-ARTIFACT-020 — Create an Artifact toolkit in the UI: latest run

**Corresponds to Old app** · run `12161605` · published 2026-12-16 15:14 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PASS** · old app **WORKS** · priority 2

Journey: [UJ-ARTIFACT-020](../../journeys/artifact/UJ-ARTIFACT-020-toolkit-form.md) · spec: [UJ-ARTIFACT-020-toolkit-form.js](../../specs/artifact/journeys/UJ-ARTIFACT-020-toolkit-form.js) · report: [2026-12-16-1514-dzianisslava-rerun.md](../../reports/artifact/2026-12-16-1514-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-020.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

## Step 0 ✔ Create an empty bucket (API) and open Toolkits & Indexes

- ✔ the bucket is created → "200"
- ✔ the Toolkits & Indexes page is open → "Toolkits & Indexes"

![UJ-ARTIFACT-020-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-020-0.png)

## Step 1 ✔ Choose the toolkit type: search "art" shows only the Artifact toolkit

- ✔ the page asks "Choose the toolkit type" → "Choose the toolkit type"
- ✔ the Artifact card is listed → "Artifact"
- ✔ no other toolkit type is listed (for example Jira) → "no Jira"

![UJ-ARTIFACT-020-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-020-1.png)
![UJ-ARTIFACT-020-1-search.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-020-1-search.png)

## Step 2 ✔ Open the Artifact form: name, description, embedding model, bucket and 16 tools

- ✔ the form has a field /Toolkit Name/ → "/Toolkit Name/"
- ✔ the form has a field /Description/ → "/Description/"
- ✔ the form has a field /Bucket/ → "/Bucket/"
- ✔ the form has an Embedding Model field → "Embedding Model"
- ℹ tool buttons → "P\nProject:\nPrivate | Chats | Previous 30 days\n19 | Archived | Workshop | DS\nDzianis Slava\n, Account menu | Save | Cancel | CONFIGURATION | TOOLS 0/16 | Get file metadata | Grep file | List files | List indexes | Read file | Read multiple files | Search index | Stepback search index | Stepback 
- ✔ the TOOLS section lists all 16 tools → ""
- ✔ Save and Cancel are offered → "Save / Cancel"

![UJ-ARTIFACT-020-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-020-2.png)
![UJ-ARTIFACT-020-2-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-020-2-form.png)

## Step 3 ✔ Fill the form and Save: the toolkit opens with its name, an id in the address and the two tabs

- ✔ the address holds the toolkit id → "https://demo.elitea.ai/app/toolkits/all/199"
- ✔ the header shows the toolkit name → "qa5-tk-12161605"
- ✔ the Configuration and Indexes tabs are shown → "tabs"
- ✔ the saved toolkit keeps the bucket name → "qa5-tkf-12161605"

![UJ-ARTIFACT-020-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-020-3.png)
![UJ-ARTIFACT-020-3-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-020-3-saved.png)

## Step 4 ✔ Test settings: run List files and get a result for the empty bucket

- ✔ the tool runs and does not report a missing bucket → "et Name Folder Include 1 [] Recursive Skip 1 [] RUN TOOL The tool ran and returned: { \"bucket\": \"qa5-tkf-12161605\", \"rows\": [], \"total\": 0, \"truncated\": false }"

![UJ-ARTIFACT-020-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-020-4.png)
![UJ-ARTIFACT-020-4-result.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-020-4-result.png)
![UJ-ARTIFACT-020-4-tool.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-020-4-tool.png)

## Step 5 ✔ Cancel in a new form creates nothing

- ✔ a warning asks whether to cancel the creation → "Are you sure you want to cancel creation of this toolkit?"
- ✔ the form is closed (the page leaves the form) → "https://demo.elitea.ai/app/toolkits/create?query=art"
- ✔ no toolkit with that name was created → "qa5-cancelled-12161605"
- ✔ no bucket with that name was created → "qa5-cancelled-12161605"

![UJ-ARTIFACT-020-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-020-5.png)
![UJ-ARTIFACT-020-5-cancelled.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-020-5-cancelled.png)
![UJ-ARTIFACT-020-5-warning.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-020-5-warning.png)

