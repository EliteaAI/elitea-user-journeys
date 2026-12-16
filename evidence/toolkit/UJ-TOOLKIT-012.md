# UJ-TOOLKIT-012 — Create a toolkit: the form refuses a missing Toolkit Name: latest run

**KNOWN** · run `12151006` · published 2026-12-15 10:36 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-TOOLKIT-012](../../journeys/toolkit/UJ-TOOLKIT-012-toolkit-name-required.md) · spec: [UJ-TOOLKIT-012-toolkit-name-required.js](../../specs/toolkit/journeys/UJ-TOOLKIT-012-toolkit-name-required.js) · report: [2026-12-15-dzianisslava.md](../../reports/toolkit/2026-12-15-dzianisslava.md) · [history](../../history/toolkit/UJ-TOOLKIT-012.md) · all files: Release [`evidence-toolkit`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-toolkit)

🎬 **Video of the whole run:** [UJ-TOOLKIT-012-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-012-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Preconditions: a GitHub configuration exists (nothing is seeded)

- ℹ names for this run → {"toolkit": "qa5-tf-12151006", "repository": "EliteaAI/elitea-testing-public"}

![UJ-TOOLKIT-012-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-012-0.png)

## Step 1 ✔ Toolkits & Indexes → New toolkit → GitHub: the form opens with an empty Toolkit Name

- ℹ toolkit cards before → 2
- ✔ Toolkit Name is empty → "empty"

![UJ-TOOLKIT-012-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-012-1.png)
![UJ-TOOLKIT-012-1-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-012-1-form.png)

## Step 2 ✔ Fill Repository and leave Toolkit Name empty

- ✔ Toolkit Name is still empty → "empty"

![UJ-TOOLKIT-012-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-012-2.png)
![UJ-TOOLKIT-012-2-filled.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-012-2-filled.png)

## Step 3 ✘ Click Save: the form says Toolkit Name is required and stays open

- ✘ the form shows a "required" message for Toolkit Name `[D1]` → "Toolkits & Indexes Configuration Indexes Save Cancel CONFIGURATION Toolkit Name * Description Github Configuration * qa5-gh-public Embedding Model text-embedding-3-small Embedding Model Active Branch Base Branch Repository * TOOLS 0/45 Read Read-only 0 / 27 Get commit changes Get commits Get commit
- ✘ the page stays on the create form `[D1]` → "/app/toolkits/all/160"

![UJ-TOOLKIT-012-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-012-3.png)
![UJ-TOOLKIT-012-3-after-save.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-012-3-after-save.png)

## Step 4 ✘ Back to the list: no toolkit was created

- ✘ the number of toolkit cards is unchanged `[D1]` → "before 2 · after 3"

![UJ-TOOLKIT-012-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-012-4.png)
![UJ-TOOLKIT-012-4-list.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-012-4-list.png)

## Step 5 ✔ Control: with a name filled the same form creates the toolkit

- ✔ the toolkit opens after Save → "/app/toolkits/all/161"
- ✔ its page shows the name → "qa5-tf-12151006"
- ℹ cleanup toolkit → {"id": "161", "name": "qa5-tf-12151006", "status": 204}
- ℹ cleanup toolkit → {"id": "160", "name": "", "status": 204}

![UJ-TOOLKIT-012-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-012-5.png)
![UJ-TOOLKIT-012-5-created.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-toolkit/UJ-TOOLKIT-012-5-created.png)

