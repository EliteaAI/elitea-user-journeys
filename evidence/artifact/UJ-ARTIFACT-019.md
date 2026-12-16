# UJ-ARTIFACT-019 — Take files out and delete them (every route): latest run

**FAIL** · run `12161604` · published 2026-12-16 15:14 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **KNOWN (D13, D14)** · old app **WORKS** · priority 1

Journey: [UJ-ARTIFACT-019](../../journeys/artifact/UJ-ARTIFACT-019-take-out-delete.md) · spec: [UJ-ARTIFACT-019-take-out-delete.js](../../specs/artifact/journeys/UJ-ARTIFACT-019-take-out-delete.js) · report: [2026-12-16-1514-dzianisslava-rerun.md](../../reports/artifact/2026-12-16-1514-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-019.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

Known defects: **D13** not reproduced

## Step 0 ✔ Seed the bucket and open it

- ✔ the bucket and six files are created → "200,201,201,201,201,201,201"
- ✔ the bucket lists docs, qa5-a.txt, qa5-b.txt, qa5-c.txt, qa5-d.txt → "rows"

![UJ-ARTIFACT-019-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-0.png)
![UJ-ARTIFACT-019-0-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-0-bucket.png)

## Step 1 ✔ Download one file from its row

- ✔ the file is saved under its own name, not as a ZIP → "qa5-a.txt"
- ✔ the saved file has the original text → "Ref: ART-12161604 file qa5-a.txt\n"
- ✔ no packaging dialog is shown for one file → "0"

![UJ-ARTIFACT-019-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-1.png)
![UJ-ARTIFACT-019-1-single.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-1-single.png)

## Step 2 ✔ Download all files as a ZIP with the header checkbox

- ✔ a .zip is saved → "qa5-out-12161604.zip"
- ℹ zip content → "docs/ | docs/qa5-x.txt | docs/qa5-y.txt | qa5-d.txt | qa5-c.txt | qa5-b.txt | qa5-a.txt"
- ✔ the ZIP contains qa5-a.txt → "docs/,docs/qa5-x.txt,docs/qa5-y.txt,qa5-d.txt,qa5-c.txt,qa5-b.txt,qa5-a.txt"
- ✔ the ZIP contains qa5-b.txt → "docs/,docs/qa5-x.txt,docs/qa5-y.txt,qa5-d.txt,qa5-c.txt,qa5-b.txt,qa5-a.txt"
- ✔ the ZIP contains qa5-c.txt → "docs/,docs/qa5-x.txt,docs/qa5-y.txt,qa5-d.txt,qa5-c.txt,qa5-b.txt,qa5-a.txt"
- ✔ the ZIP contains qa5-d.txt → "docs/,docs/qa5-x.txt,docs/qa5-y.txt,qa5-d.txt,qa5-c.txt,qa5-b.txt,qa5-a.txt"
- ✔ the ZIP contains docs/qa5-x.txt → "docs/,docs/qa5-x.txt,docs/qa5-y.txt,qa5-d.txt,qa5-c.txt,qa5-b.txt,qa5-a.txt"
- ✔ the ZIP contains docs/qa5-y.txt → "docs/,docs/qa5-x.txt,docs/qa5-y.txt,qa5-d.txt,qa5-c.txt,qa5-b.txt,qa5-a.txt"

![UJ-ARTIFACT-019-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-2.png)
![UJ-ARTIFACT-019-2-zip.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-2-zip.png)

## Step 3 ✔ Editor header: Copy Content and Download

- ℹ editor buttons → "Toggle sidebar | Notifications | Collapse sidebar | P\nProject:\nPrivate | Chats | Search chats | New folder | New chat | More chat options | Hide chats | Previous 30 days\n19 | Archived | New application | New bucket | Workshop | New agent | New pipeline | New skill | New toolkit | New MCP | DS\nD
- ✔ the editor offers Copy Content `[D13]` → "Copy Content"
- ✔ the copied text is the file content → "Ref: ART-12161604 file qa5-a.txt\n"
- ✔ the editor download keeps the file name → "qa5-a.txt"
- ✔ and the text → "Ref: ART-12161604 file qa5-a.txt\n"

![UJ-ARTIFACT-019-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-3.png)
![UJ-ARTIFACT-019-3-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-3-editor.png)

## Step 4 ✘ Delete one file from its row: Cancel and close keep it, Delete removes it

- ✘ spec ran to the end (no exception) → "locator.waitFor: Timeout 10000ms exceeded."
- error: locator.waitFor: Timeout 10000ms exceeded.

![UJ-ARTIFACT-019-4-error.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-4-error.png)

