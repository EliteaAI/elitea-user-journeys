# UJ-ARTIFACT-018 — Resolve upload conflicts (cancel, close, Skip, Keep both): latest run

**KNOWN** · run `12071144` · published 2026-12-07 08:58 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **?** · old app **WORKS** · priority 1

Journey: [UJ-ARTIFACT-018](../../journeys/artifact/UJ-ARTIFACT-018-upload-conflicts.md) · spec: [UJ-ARTIFACT-018-upload-conflicts.js](../../specs/artifact/journeys/UJ-ARTIFACT-018-upload-conflicts.js) · report: [2026-12-02-dzianisslava.md](../../reports/artifact/2026-12-02-dzianisslava.md) · [history](../../history/artifact/UJ-ARTIFACT-018.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-018-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-018-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D12** reproduced

## Step 0 ✔ Seed the bucket and open it

- ✔ bucket and qa5-a.txt are created → "200/201"
- ✔ the bucket shows only qa5-a.txt → "1"

![UJ-ARTIFACT-018-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-018-0.png)
![UJ-ARTIFACT-018-0-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-018-0-bucket.png)

## Step 1 ✔ Cancel in the upload dialog uploads nothing

- ✔ the dialog is closed → "0"
- ✔ qa5-new.txt is not in the table → "qa5-new.txt"
- ✔ no success message → "0"

![UJ-ARTIFACT-018-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-018-1.png)
![UJ-ARTIFACT-018-1-upload-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-018-1-upload-dialog.png)

## Step 2 ✘ Closing the duplicate dialog with X uploads nothing

- ✔ only the colliding file is listed → "qa5-a.txt"
- ✘ the dialog has a close (X) control `[D12]` → "no X in the dialog"
- ✔ the dialog is closed → "0"
- ✔ qa5-new.txt was not uploaded → "qa5-new.txt"
- ✔ still one qa5-a.txt row → "1"

![UJ-ARTIFACT-018-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-018-2.png)
![UJ-ARTIFACT-018-2-duplicate-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-018-2-duplicate-dialog.png)

## Step 3 ✔ Cancel in the duplicate dialog stops the whole upload

- ✔ the dialog is closed → "0"
- ✔ qa5-new.txt was not uploaded → "qa5-new.txt"
- ✔ the bucket still has one file → "1"

![UJ-ARTIFACT-018-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-018-3.png)
![UJ-ARTIFACT-018-3-after-cancel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-018-3-after-cancel.png)

## Step 4 ✔ Skip uploads only the new file and leaves the original

- ✔ qa5-new.txt appears → "qa5-new.txt"
- ✔ exactly two files → "2"
- ✔ qa5-a.txt still holds the original content → "original"

![UJ-ARTIFACT-018-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-018-4.png)
![UJ-ARTIFACT-018-4-after-skip.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-018-4-after-skip.png)
![UJ-ARTIFACT-018-4-original-kept.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-018-4-original-kept.png)

## Step 5 ✔ Keep both stores a copy next to the original

- ℹ files after Keep both → "qa5-a - Copy.txt | qa5-new.txt | qa5-a.txt"
- ✔ a copy of qa5-a.txt exists next to the original (name contains "copy") → "3"
- ✔ three files in the bucket → "3"
- ✔ the original qa5-a.txt is still there → "qa5-a.txt"

![UJ-ARTIFACT-018-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-018-5.png)
![UJ-ARTIFACT-018-5-keep-both.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-018-5-keep-both.png)

