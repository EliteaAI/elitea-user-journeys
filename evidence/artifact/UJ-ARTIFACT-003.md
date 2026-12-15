# UJ-ARTIFACT-003 — Organise and take files out: latest run

**Corresponds to Old app** · run `12071623` · published 2026-12-07 13:27 UTC · dzianisslava · rerun · demo.elitea.ai 35 · journey verdict **PASS** · old app **WORKS** · priority 1

Journey: [UJ-ARTIFACT-003](../../journeys/artifact/UJ-ARTIFACT-003-organise-export.md) · spec: [UJ-ARTIFACT-003-organise-export.js](../../specs/artifact/journeys/UJ-ARTIFACT-003-organise-export.js) · report: [2026-12-07-1327-dzianisslava-rerun.md](../../reports/artifact/2026-12-07-1327-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-003.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-003-PASS.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-PASS.webm) (download; GitHub doesn't play release videos inline)

## Step 0 ✔ Seed two buckets (API)

- ✔ both buckets are listed in the sidebar → "qa5-org-12071623, qa5-pin-12071623"

![UJ-ARTIFACT-003-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-0.png)

## Step 1 ✔ Pin the second bucket

- ✔ the bucket moves to the top of the list → "qa5-pin-12071623, qa5-org-12071623"
- ✔ its pin button now offers Unpin → "Unpin qa5-pin-12071623"
- ℹ order before → "qa5-org-12071623, qa5-pin-12071623"

![UJ-ARTIFACT-003-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-1.png)
![UJ-ARTIFACT-003-1-pinned.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-1-pinned.png)

## Step 2 ✔ Reload: the pin survives

- ✔ the pinned bucket is still first → "qa5-pin-12071623, qa5-org-12071623"
- ✔ and still offers Unpin → "Unpin qa5-pin-12071623"

![UJ-ARTIFACT-003-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-2.png)

## Step 3 ✔ Navigate into docs/sub and back through the breadcrumb, then switch buckets

- ✔ the bucket root lists docs, qa5-a.txt and qa5-c.txt → "docs, qa5-a.txt, qa5-c.txt"
- ✔ docs/sub shows qa5-s.txt → "qa5-s.txt"
- ✔ the address contains the bucket and the folder → "https://demo.elitea.ai/app/artifacts?bucket=qa5-org-12071623&folder=docs%2Fsub"
- ✔ the bucket name is a link in the header → "qa5-org-12071623"
- ✔ a click on the bucket name returns to the root (docs and qa5-a.txt listed) → "root rows"
- ✔ the address has no folder any more → "https://demo.elitea.ai/app/artifacts?bucket=qa5-org-12071623"
- ✔ the other bucket shows its file → "qa5-x.txt"
- ✔ the address names the other bucket → "https://demo.elitea.ai/app/artifacts?bucket=qa5-pin-12071623"
- ✔ back on the first bucket its files are shown again → "qa5-a.txt"

![UJ-ARTIFACT-003-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-3.png)
![UJ-ARTIFACT-003-3-root.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-3-root.png)
![UJ-ARTIFACT-003-3-sub.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-3-sub.png)
![UJ-ARTIFACT-003-3-switch.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-3-switch.png)

## Step 4 ✔ Rename a file: a taken name is refused, a free name works

- ✔ the dialog is prefilled with the base name (extension kept apart) → "qa5-a"
- ✔ a taken name is refused with a message → "already exists"
- ✔ qa5-a.txt is untouched (still in the table behind the dialog) → "qa5-a.txt"
- ✔ the file shows its new name → "qa5-b.txt"
- ✔ the old name is gone → "qa5-a.txt"

![UJ-ARTIFACT-003-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-4.png)
![UJ-ARTIFACT-003-4-taken.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-4-taken.png)

## Step 5 ✔ Download two files as a ZIP

- ✔ the browser receives a .zip → "qa5-org-12071623.zip"

![UJ-ARTIFACT-003-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-5.png)
![UJ-ARTIFACT-003-5-zip.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-5-zip.png)

## Step 6 ✔ Delete a file, then the docs folder

- ✔ qa5-c.txt is gone → "qa5-c.txt"
- ✔ qa5-b.txt is still there → "qa5-b.txt"
- ✔ the docs folder is gone → "docs"

![UJ-ARTIFACT-003-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-6.png)
![UJ-ARTIFACT-003-6-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-6-after.png)
![UJ-ARTIFACT-003-6-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-6-confirm.png)

