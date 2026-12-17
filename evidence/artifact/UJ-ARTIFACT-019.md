# UJ-ARTIFACT-019 — Take files out and delete them (every route): latest run

**Corresponds to Old app** · run `12171655` · published 2026-12-17 14:00 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **KNOWN (D13, D14)** · old app **WORKS** · priority 1

Journey: [UJ-ARTIFACT-019](../../journeys/artifact/UJ-ARTIFACT-019-take-out-delete.md) · spec: [UJ-ARTIFACT-019-take-out-delete.js](../../specs/artifact/journeys/UJ-ARTIFACT-019-take-out-delete.js) · report: [2026-12-17-1400-dzianisslava-rerun.md](../../reports/artifact/2026-12-17-1400-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-019.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

Known defects: **D13** not reproduced · **D14** not reproduced

## Step 0 ✔ Seed the bucket and open it

- ✔ the bucket and six files are created → "200,201,201,201,201,201,201"
- ✔ the bucket lists docs, qa5-a.txt, qa5-b.txt, qa5-c.txt, qa5-d.txt → "rows"

![UJ-ARTIFACT-019-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-0.png)
![UJ-ARTIFACT-019-0-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-0-bucket.png)

## Step 1 ✔ Download one file from its row

- ✔ the file is saved under its own name, not as a ZIP → "qa5-a.txt"
- ✔ the saved file has the original text → "Ref: ART-12171655 file qa5-a.txt\n"
- ✔ no packaging dialog is shown for one file → "0"

![UJ-ARTIFACT-019-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-1.png)
![UJ-ARTIFACT-019-1-single.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-1-single.png)

## Step 2 ✔ Download all files as a ZIP with the header checkbox

- ✔ a .zip is saved → "qa5-out-12171655.zip"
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

- ℹ editor buttons → "Toggle sidebar | Notifications | Collapse sidebar | P\nProject:\nPrivate | Chats | Search chats | New folder | New chat | More chat options | Hide chats | Today | Toolkit conversation: 219\nFinished | Toolkit conversation: 219\nFinished | Toolkit conversation: 219\nFinished | Previous 30 days\n19 |
- ✔ the editor offers Copy Content `[D13]` → "Copy Content"
- ✔ the copied text is the file content → "Ref: ART-12171655 file qa5-a.txt\n"
- ✔ the editor download keeps the file name → "qa5-a.txt"
- ✔ and the text → "Ref: ART-12171655 file qa5-a.txt\n"

![UJ-ARTIFACT-019-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-3.png)
![UJ-ARTIFACT-019-3-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-3-editor.png)

## Step 4 ✔ Delete one file from its row: Cancel and close keep it, Delete removes it

- ✔ the dialog names qa5-b.txt `[D14]` → "Delete qa5-b.txt? This will permanently remove qa5-b.txt. This action cannot be undone. Cancel Delete"
- ✔ Cancel keeps qa5-b.txt → "qa5-b.txt"
- ℹ no X in the delete dialog → "closed with Escape"
- ✔ closing the dialog keeps qa5-b.txt → "qa5-b.txt"
- ✔ qa5-b.txt is removed from the table → "qa5-b.txt"
- ✔ qa5-a.txt is still there → "qa5-a.txt"

![UJ-ARTIFACT-019-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-4.png)
![UJ-ARTIFACT-019-4-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-4-after.png)
![UJ-ARTIFACT-019-4-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-4-confirm.png)

## Step 5 ✔ Delete two selected files

- ✔ the dialog speaks about the selected files (by count or by name) → "Delete 2 items? This will permanently remove qa5-d.txt & qa5-c.txt. This action cannot be undone. Cancel Delete"
- ✔ qa5-c.txt and qa5-d.txt are gone → "c, d"
- ✔ docs and qa5-a.txt remain → "docs, a"

![UJ-ARTIFACT-019-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-5.png)
![UJ-ARTIFACT-019-5-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-5-after.png)
![UJ-ARTIFACT-019-5-selected.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-5-selected.png)

## Step 6 ✔ Delete a folder with its checkbox

- ✔ the docs folder is gone from the table → "docs"
- ✔ its files are gone as well (only qa5-a.txt is left in the bucket) → "{\"common_prefixes\":[],\"objects\":[{\"key\":\"qa5-a.txt\",\"size_bytes\":33,\"media_type\":\"text/plain\",\"etag\":\"CPmWnfvL2pgDEAE=\",\"modified_at\":\"2026-12-17T13:55:44.072Z\"}]}\n"

![UJ-ARTIFACT-019-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-6.png)
![UJ-ARTIFACT-019-6-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-6-after.png)

## Step 7 ✔ Delete the last file from the editor

- ✔ the dialog names qa5-a.txt → "Delete file? This will permanently remove qa5-a.txt. Cancel Delete"
- ✔ the bucket shows its empty state → "No files in this bucket"
- ✔ the bucket itself is still listed → "qa5-out-12171655"

![UJ-ARTIFACT-019-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-7.png)
![UJ-ARTIFACT-019-7-empty.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-019-7-empty.png)

