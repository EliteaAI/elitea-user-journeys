---
id: "UJ-ARTIFACT-018"
title: "Resolve upload conflicts (cancel, close, Skip, Keep both)"
priority: "1"
area: "artifact"
feature: "artifacts"
round_journey: "J18"
spec: "specs/artifact/journeys/UJ-ARTIFACT-018-upload-conflicts.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1825, 1829, 1831, 1832"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-018 — Resolve upload conflicts (cancel, close, Skip, Keep both)

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Resolve upload conflicts: cancel the upload dialog; close, Cancel, Skip or Keep both in the duplicate dialog |
| Old app path | Upload files → Path → Resolve duplicates (Cancel / Skip / Replace / Keep both, X) |
| Old TMS / auto cases | ELITEA-1825, 1829, 1831, 1832 |
| NG app equivalent | same upload flow; dialog "Files already exist" (no X: D12) |
| Spec | [`UJ-ARTIFACT-018-upload-conflicts.js`](../../specs/artifact/journeys/UJ-ARTIFACT-018-upload-conflicts.js) · `./run.sh UJ-ARTIFACT-018` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-018 evidence](../../evidence/artifact/UJ-ARTIFACT-018.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

**Preconditions.** A project where the user may create and delete artifact buckets; English UI; Chrome. Test data: bucket `qa5-dup-<run>` with one file `qa5-a.txt` (`Ref: ART-<run> original`). Two local files: `qa5-a.txt` (same name, other text) and `qa5-new.txt`. The bucket is created over the API before the steps (not a user step) and deleted afterwards.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Open the bucket. Click Upload files and select `qa5-new.txt`. In the upload dialog click Cancel | The dialog closes. `qa5-new.txt` is not in the table. No success message | as expected |
| 2 | Click Upload files and select `qa5-a.txt` and `qa5-new.txt`. Click Continue (Upload). In the duplicate dialog click the close (X) button | The dialog lists only `qa5-a.txt`. The X closes the dialog. Nothing is uploaded and no success message appears. The table still shows one `qa5-a.txt` | as expected |
| 3 | Select the same two files again. In the duplicate dialog click Cancel | The whole upload stops. `qa5-new.txt` is not uploaded. The bucket still has one file | as expected |
| 4 | Select the same two files again. In the duplicate dialog click Skip | Only `qa5-new.txt` is uploaded. `qa5-a.txt` keeps its original text and its original change time | toast "Your file(s) have been successfully uploaded!"; `qa5-a.txt` unchanged (27 B) |
| 5 | Select `qa5-a.txt` (other text) again. In the duplicate dialog click Keep both | The bucket holds the original `qa5-a.txt` and a copy whose name contains "Copy" | `qa5-a - Copy.txt` next to the original |

Differences in the new app (not part of the expected result): the duplicate dialog is titled "Files already exist", the button is named "Skip duplicates" and the dialog has **no close (X) button (D12)**; Escape closes it. The copy name is `qa5-a - Copy.txt` as in the old app (TMS 1831 guessed "-copy"). The success message text of Skip was not asserted.
