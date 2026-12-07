# UJ-ARTIFACT-003 — Organise and take files out: latest run

**Corresponds to Old app** · run `12021610` · published 2026-12-02 13:28 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **PASS** · old app **WORKS** · priority 1

Journey: [UJ-ARTIFACT-003](../../journeys/artifact/UJ-ARTIFACT-003-organise-export.md) · spec: [UJ-ARTIFACT-003-organise-export.js](../../specs/artifact/journeys/UJ-ARTIFACT-003-organise-export.js) · report: [2026-12-02-dzianisslava.md](../../reports/artifact/2026-12-02-dzianisslava.md) · [history](../../history/artifact/UJ-ARTIFACT-003.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

## Step 0 ✔ Seed two buckets (API)

- ✔ both buckets are listed in the sidebar → "qa5-org-12021610, qa5-pin-12021610"

![UJ-ARTIFACT-003-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-0.png)

## Step 1 ✔ Pin the second bucket

- ✔ the bucket moves to the top of the list → "qa5-pin-12021610, qa5-org-12021610"
- ✔ its pin button now offers Unpin → "Unpin qa5-pin-12021610"
- ℹ order before → "qa5-org-12021610, qa5-pin-12021610"

![UJ-ARTIFACT-003-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-1.png)
![UJ-ARTIFACT-003-1-pinned.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-1-pinned.png)

## Step 2 ✔ Reload: the pin survives

- ✔ the pinned bucket is still first → "qa5-pin-12021610, qa5-org-12021610"
- ✔ and still offers Unpin → "Unpin qa5-pin-12021610"

![UJ-ARTIFACT-003-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-2.png)

## Step 3 ✔ Navigate into docs/sub

- ✔ the bucket root lists docs, qa5-a.txt and qa5-c.txt → "docs, qa5-a.txt, qa5-c.txt"
- ✔ docs/sub shows qa5-s.txt → "qa5-s.txt"

![UJ-ARTIFACT-003-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-3.png)
![UJ-ARTIFACT-003-3-sub.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-3-sub.png)

## Step 4 ✔ Rename a file: a taken name is refused, a free name works

- ✔ the dialog is prefilled with the base name (extension kept apart) → "qa5-a"
- ✔ a taken name is refused with a message → "already exists"
- ✔ qa5-a.txt is untouched (still in the table behind the dialog) → "qa5-a.txt"
- ✔ the file shows its new name → "qa5-b.txt"
- ✔ the old name is gone → "qa5-a.txt"

![UJ-ARTIFACT-003-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-4.png)
![UJ-ARTIFACT-003-4-taken.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-4-taken.png)

## Step 5 ✔ Download two files as a ZIP

- ✔ the browser receives a .zip → "qa5-org-12021610.zip"

![UJ-ARTIFACT-003-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-5.png)
![UJ-ARTIFACT-003-5-zip.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-5-zip.png)

## Step 6 ✔ Delete a file, then the docs folder

- ✔ qa5-c.txt is gone → "qa5-c.txt"
- ✔ qa5-b.txt is still there → "qa5-b.txt"
- ✔ the docs folder is gone → "docs"

![UJ-ARTIFACT-003-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-6.png)
![UJ-ARTIFACT-003-6-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-6-after.png)
![UJ-ARTIFACT-003-6-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-6-confirm.png)

