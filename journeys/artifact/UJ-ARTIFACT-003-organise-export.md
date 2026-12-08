---
id: "UJ-ARTIFACT-003"
title: "Organise and take files out"
priority: "1"
area: "artifact"
feature: "artifacts"
round_journey: "J3"
spec: "specs/artifact/journeys/UJ-ARTIFACT-003-organise-export.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1820, Download/Delete/Rename flows; `artifacts/bucket-pinning` TMS"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-003 — Organise and take files out

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Organise and take files out: pin buckets, navigate folders, rename a file, download one or many as ZIP, delete file / subfolder |
| Old app path | sidebar tree, pin icon, row actions, Download/Delete flows |
| Old TMS / auto cases | ELITEA-1820, Download/Delete/Rename flows; `artifacts/bucket-pinning` TMS |
| NG app equivalent | sidebar pin, tree, Rename icon, Download selected → ZIP, Delete |
| Spec | [`UJ-ARTIFACT-003-organise-export.js`](../../specs/artifact/journeys/UJ-ARTIFACT-003-organise-export.js) · `./run.sh UJ-ARTIFACT-003` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-003 evidence](../../evidence/artifact/UJ-ARTIFACT-003.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

**Preconditions.** A project where the user may create and delete artifact buckets; English UI; Chrome. Test data: bucket `qa5-org-<run>` with `qa5-a.txt`, `qa5-c.txt` and `docs/sub/qa5-s.txt`; bucket `qa5-pin-<run>` with `qa5-x.txt`. Both are created over the API before the steps (not a user step) and deleted afterwards.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Click the pin icon of the bucket `qa5-pin-<run>` | The bucket moves to the top of the list and its pin is active. The bucket does not expand | as expected |
| 2 | Reload the page | The pinned bucket is still first and pinned | as expected |
| 3 | Open the `docs` folder, then `sub`. Click the bucket name in the header. Click the other bucket in the sidebar, then the first bucket again | The address shows the bucket and `folder=docs…`. The bucket name in the header leads back to the root and the address loses `folder`. The other bucket shows its own file and the address names it. The first bucket shows its files again | not re-walked in the old app (TMS 1836, 1838) |
| 4 | Click Rename on `qa5-a.txt`, enter the taken name `qa5-c.txt`, then a free name `qa5-b.txt` | The taken name is refused. The free name is accepted: the row shows `qa5-b.txt` and the content is unchanged | taken name refused, rename works |
| 5 | Tick `qa5-b.txt` and `qa5-c.txt` and click Download selected | A ZIP file is downloaded | as expected |
| 6 | Delete `qa5-c.txt`. Then delete the `docs` folder | `qa5-c.txt` is gone and `qa5-b.txt` stays. After deleting the folder it is gone from the table | single and folder delete work |

Observed (old app): selecting a bucket auto-expands it; hover shows two buttons on the bucket row (pin and ⋮); clicking the pin moved `qa5-org-…` to the top and left a single unpin button. File row ⋮ menu = Download / Rename / Delete. Rename dialog "Rename file" with *Enter new file name:*; the extension is not part of the field (typing `qa5-c` targeted `qa5-c.txt`); a taken name keeps the dialog open with the toast *"Destination file already exists: qa5-c.txt"* and changes nothing; a free name renames in place. Select-all + Download → file `qa5-org-<run>.zip` with both files. Row Delete asks *Delete confirmation → Are you sure to delete the …*; deleting the `docs` folder through its checkbox removes its files, and the folder disappears.
Docs: old docs add a bucket search, a storage selector, pin via hover icon or ⋮ menu ("Pin to top"/"Unpin from top"), and Rename/Download/Delete in the row ⋮ menu; new docs put Rename as a row icon. ⚠ new docs: folders can't be renamed; empty folders are not supported.
Control run for J3: list the bucket over the API after each step.
