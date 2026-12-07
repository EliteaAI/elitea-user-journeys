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

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed bucket `qa5-many-<run>` (`f01.txt`…`f12.txt`, `docs/d1.txt`, `docs/d2.txt`) and empty bucket `qa5-empty-<run>` (API) | seeded the same way | both exist | [j10-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-0.png) |
| 1 | Open the big bucket | "1 - 10 of 13", Rows per page 10 | pager "1 - 10 of 13" (12 files + the `docs` folder), 10 rows, Previous disabled, Next enabled | [j10-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-1.png) |
| 2 | Next page, then Previous | "11 - 13 of 13" | "11 - 13 of 13", 3 rows, Next disabled; Previous returns to "1 - 10 of 13" | [j10-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-2.png) |
| 3 | Rows per page → 25 | options 10, 25, 50, 100 | same options; "1 - 13 of 13", 13 rows | [j10-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-3.png) |
| 4 | Search `f1`, then `zzz-nothing`, then clear | "1 - 3 of 3"; "No files in this bucket"; all rows back | the same | [j10-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-4.png) |
| 5 | Search the bucket list for the empty bucket, then for nothing | list narrows; "No buckets found" | one bucket left; "No buckets found" | [j10-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-5.png) |
| 6 | Open the empty bucket | "No files in this bucket" | "No files in this bucket" | [j10-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-6.png) |
| 7 | Open `?bucket=…&folder=docs`, `?bucket=…&file=docs/d1.txt`, `?bucket=nope` | all three show the plain Artifacts page (query ignored) | folder contents listed; file opens in preview; "Bucket not found" | [j10-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-010-7.png) |

Observed (new app): every step passes on the first run. A search with no match says "No files in this bucket" in both apps, which reads as an empty bucket rather than "no match" (Q6, Info). The deep links are a new capability.
Control run for J10: the empty bucket (step 6) is a separate fixture, so "no match in a search" and "nothing stored" are compared on the same screen text.
