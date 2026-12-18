---
id: "UJ-ARTIFACT-010"
title: "Find and open things fast in a bucket with many files"
priority: "2"
area: "artifact"
feature: "artifacts"
round_journey: "J10"
spec: "specs/artifact/journeys/UJ-ARTIFACT-010-find-fast.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "TMS 1803–1806 (landing page, >10 files pagination), 0265–0268 (tree)"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-010 — Find and open things fast in a bucket with many files

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Find and open things fast in a bucket with many files: page through rows, change the page size, search inside a bucket and in the bucket list, see empty states, open a folder/file straight from a link |
| Old app path | bucket table (10 rows per page, Rows per page, Search), bucket search |
| Old TMS / auto cases | TMS 1803–1806 (landing page, >10 files pagination), 0265–0268 (tree) |
| NG app equivalent | same table; `?bucket=&folder=&file=` links (the old app has them too) |
| Spec | [`UJ-ARTIFACT-010-find-fast.js`](../../specs/artifact/journeys/UJ-ARTIFACT-010-find-fast.js) · `./run.sh UJ-ARTIFACT-010` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-010 evidence](../../evidence/artifact/UJ-ARTIFACT-010.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

**Preconditions.** A project where the user may create and delete artifact buckets; English UI; Chrome. Test data: bucket `qa5-many-<run>` with `f01.txt` … `f12.txt` and `docs/d1.txt`, `docs/d2.txt`; empty bucket `qa5-empty-<run>`. Created over the API before the steps (not a user step) and deleted afterwards.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Open `qa5-many-<run>` | The pager shows "1 - 10 of 13" (12 files and the folder `docs`), 10 rows are listed, Previous is disabled and Next is enabled | as expected |
| 2 | Click Next, then Previous | Next shows "11 - 13 of 13" with 3 rows and Next disabled. Previous returns to "1 - 10 of 13" | as expected |
| 3 | Set Rows per page to 25 | The options are 10, 25, 50 and 100. The pager shows "1 - 13 of 13" and 13 rows | as expected |
| 4 | Search the files for `f1`, then for `zzz-nothing`, then clear the search | `f1` gives "1 - 3 of 3". The nonsense text leaves the table header and an empty body, with no message. Clearing shows all rows again | as expected (checked again 2026-12-18: an empty table, no message) |
| 5 | Search the bucket list for `qa5-empty`, then for a nonsense text | The list narrows to one bucket. The nonsense text gives "No buckets found" | as expected |
| 6 | Open `qa5-empty-<run>` | The page says "No files in this bucket" | as expected |
| 7 | Open the addresses `…artifacts?bucket=<bucket>&folder=docs`, `…&file=docs/d1.txt` and `?bucket=nope` | The first lists the folder, the second opens the file in the preview, the third says "Bucket not found" | as expected (checked again 2026-12-18: the old app also opens the bucket, the folder and the file from the address, and says "Bucket not found") |

Observed (new app): steps 1 to 3 and 5 to 7 pass. Step 4 passes for `f1` but fails the check for the nonsense text (known D1): the new app shows the empty-bucket state "No files in this bucket" for a search with no match, although the bucket holds files (Q6). The old app shows an empty table and no message (checked 2026-12-18 on dev.elitea.ai, bucket with 13 rows and the bucket `excel`). Filed as bug [elitea-ng/elitea-platform#4075](https://github.com/elitea-ng/elitea-platform/issues/4075) (P3, step 4). The deep links work in both apps: an earlier version of this document said the old app ignores them, which is wrong.
Control run for J10: the empty bucket (step 6) is a separate fixture, so "no match in a search" and "nothing stored" are compared on the same screen text.
