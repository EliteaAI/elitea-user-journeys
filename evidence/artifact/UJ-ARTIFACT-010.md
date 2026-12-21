# UJ-ARTIFACT-010 — Find and open things fast in a bucket with many files: latest run

**KNOWN** · run `12181007` · published 2026-12-21 11:06 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PASS** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-ARTIFACT-010](../../journeys/artifact/UJ-ARTIFACT-010-find-fast.md) · spec: [UJ-ARTIFACT-010-find-fast.js](../../specs/artifact/journeys/UJ-ARTIFACT-010-find-fast.js) · report: [2026-12-21-1106-dzianisslava-rerun.md](../../reports/artifact/2026-12-21-1106-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-010.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-010-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Seed a bucket with 12 files and a folder, and an empty bucket (API)

- ✔ both buckets and all 14 files were created → "200,200,201,201,201,201,201,201,201,201,201,201,201,201,201,201"

![UJ-ARTIFACT-010-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-0.png)

## Step 1 ✔ Open the big bucket: the first page shows 10 of 13 rows

- ✔ the pager reads "1 - 10 of 13" (12 files + the docs folder) → "1 - 10 of 13"
- ✔ exactly 10 rows are listed → "10"
- ✔ Previous page is disabled, Next page is enabled → "prev disabled, next enabled"
- ✔ the default page size is 10 → "Rows per page: 10"

![UJ-ARTIFACT-010-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-1.png)

## Step 2 ✔ Go to the next page and back

- ✔ page 2 reads "11 - 13 of 13" with 3 rows → "11 - 13 of 13 / 3 rows"
- ✔ on the last page Next is disabled and Previous is enabled → "next disabled, prev enabled"
- ✔ Previous returns to "1 - 10 of 13" → "1 - 10 of 13"

![UJ-ARTIFACT-010-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-2.png)
![UJ-ARTIFACT-010-2-page2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-2-page2.png)

## Step 3 ✔ Show more rows per page

- ✔ the page-size menu offers 10, 25, 50 and 100 → "10, 25, 50, 100"
- ✔ with 25 rows per page everything fits: "1 - 13 of 13", 13 rows → "1 - 13 of 13 / 13 rows"

![UJ-ARTIFACT-010-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-3.png)
![UJ-ARTIFACT-010-3-25rows.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-3-25rows.png)

## Step 4 ✘ Search inside the bucket

- ✔ searching "f1" leaves f10, f11 and f12 → "1 - 3 of 3"
- ✘ a search with no match leaves an empty table and does not say the bucket is empty `[D1]` → "No files in this bucket"
- ✔ clearing the search brings all 13 rows back → "1 - 13 of 13"

![UJ-ARTIFACT-010-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-4.png)
![UJ-ARTIFACT-010-4-search.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-4-search.png)

## Step 5 ✔ Search the bucket list

- ✔ the list narrows to the one matching bucket → "qa5-empty-12181007"
- ✔ a bucket search with no match says so → "No buckets found"

![UJ-ARTIFACT-010-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-5.png)
![UJ-ARTIFACT-010-5-bucket-search.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-5-bucket-search.png)

## Step 6 ✔ Open the empty bucket

- ✔ an empty bucket says "No files in this bucket" → "No files in this bucket"

![UJ-ARTIFACT-010-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-6.png)
![UJ-ARTIFACT-010-6-empty.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-6-empty.png)

## Step 7 ✔ Open a folder, a file and a missing bucket straight from a link

- ✔ ?folder=docs lists the files of that folder → "d1.txt, d2.txt"
- ✔ ?file=… opens that file in the preview → "x docs/d1.txt"
- ✔ a link to a missing bucket says "Bucket not found" → "Bucket not found"

![UJ-ARTIFACT-010-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-7.png)
![UJ-ARTIFACT-010-7-file-link.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-7-file-link.png)
![UJ-ARTIFACT-010-7-folder-link.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-7-folder-link.png)

