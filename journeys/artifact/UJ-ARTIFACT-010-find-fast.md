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
| NG app equivalent | same table; `?bucket=&folder=&file=` links (new) |
| Spec | [`UJ-ARTIFACT-010-find-fast.js`](../../specs/artifact/journeys/UJ-ARTIFACT-010-find-fast.js) · `./run.sh UJ-ARTIFACT-010` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-010 evidence](../../evidence/artifact/UJ-ARTIFACT-010.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

**Preconditions.** A project where the user may create and delete artifact buckets; English UI; Chrome. Test data: bucket `qa5-many-<run>` with `f01.txt` … `f12.txt` and `docs/d1.txt`, `docs/d2.txt`; empty bucket `qa5-empty-<run>`. Created over the API before the steps (not a user step) and deleted afterwards.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Open `qa5-many-<run>` | The pager shows "1 - 10 of 13" (12 files and the folder `docs`), 10 rows are listed, Previous is disabled and Next is enabled | as expected |
| 2 | Click Next, then Previous | Next shows "11 - 13 of 13" with 3 rows and Next disabled. Previous returns to "1 - 10 of 13" | as expected |
| 3 | Set Rows per page to 25 | The options are 10, 25, 50 and 100. The pager shows "1 - 13 of 13" and 13 rows | as expected |
| 4 | Search the files for `f1`, then for `zzz-nothing`, then clear the search | `f1` gives "1 - 3 of 3". The nonsense text gives "No files in this bucket". Clearing shows all rows again | as expected |
| 5 | Search the bucket list for `qa5-empty`, then for a nonsense text | The list narrows to one bucket. The nonsense text gives "No buckets found" | as expected |
| 6 | Open `qa5-empty-<run>` | The page says "No files in this bucket" | as expected |
| 7 | Open the addresses `…artifacts?bucket=<bucket>&folder=docs`, `…&file=docs/d1.txt` and `?bucket=nope` | The first lists the folder, the second opens the file in the preview, the third says "Bucket not found" | the old app ignores the query and shows the plain Artifacts page |

Observed (new app): every step passes on the first run. A search with no match says "No files in this bucket" in both apps, which reads as an empty bucket rather than "no match" (Q6, Info). The deep links are a new capability.
Control run for J10: the empty bucket (step 6) is a separate fixture, so "no match in a search" and "nothing stored" are compared on the same screen text.
