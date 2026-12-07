# UJ-ARTIFACT-016 — Send a stored file to Confluence: latest run

**Corresponds to Old app** · run `12041226` · published 2026-12-04 11:41 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **PASS** · old app **WORKS** · priority 3

Journey: [UJ-ARTIFACT-016](../../journeys/artifact/UJ-ARTIFACT-016-confluence-attach.md) · spec: [UJ-ARTIFACT-016-confluence-attach.js](../../specs/artifact/journeys/UJ-ARTIFACT-016-confluence-attach.js) · report: [2026-12-02-dzianisslava.md](../../reports/artifact/2026-12-02-dzianisslava.md) · [history](../../history/artifact/UJ-ARTIFACT-016.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

## Step 0 ✔ Seed a bucket with a text file, a Confluence toolkit and an agent (API)

- ✔ bucket, file, Confluence toolkit and agent exist → "200,201,201,201,201"

![UJ-ARTIFACT-016-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-016-0.png)

## Step 1 ✔ The agent attaches the stored file to the Confluence page

- ✔ the agent answers → "File 'qa5-conf-12041226.txt' uploaded and added to page 3024971670 as file. View at: <link to the Confluence page>"
- ✔ the reply reports the file as added → "File 'qa5-conf-12041226.txt' uploaded and added to page 3024971670 as file. View at: <link to the Confluence page>"

![UJ-ARTIFACT-016-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-016-1.png)
![UJ-ARTIFACT-016-1-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-016-1-reply.png)

## Step 2 ✔ The page lists the file as an attachment

- ✔ the reply lists the file name → "qa5-conf-12041226.txt"
- ℹ left on the Confluence page → "attachment qa5-conf-12041226.txt on page 3024971670: delete it by hand"

![UJ-ARTIFACT-016-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-016-2.png)
![UJ-ARTIFACT-016-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-016-2-reply.png)

