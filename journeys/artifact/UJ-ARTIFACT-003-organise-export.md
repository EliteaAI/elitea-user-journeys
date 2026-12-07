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

| Step | Action (UI) | Old app — documented (TMS) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed two buckets, one with files in `docs/sub` and root, over the API | — | buckets exist | [j3-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-0.png) |
| 1 | Click the pin icon on the second bucket | pin to top (1820); pin icon doesn't expand the bucket | bucket moves to the top, pin icon active; bucket stays collapsed | [j3-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-1.png) |
| 2 | Reload the page | pinned buckets survive refresh | the bucket is still first and pinned | [j3-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-2.png) |
| 3 | Open the `docs` folder, then `sub`. Click the bucket name in the header. Click the other bucket in the sidebar, then the first bucket again | the address shows the bucket and `folder=docs…`; the bucket name in the header leads back to the root and the address loses `folder`; the other bucket shows its own file and the address names it; the first bucket shows its files again (TMS 1836, 1838; the old app was not re-walked for these) | `docs/sub` lists `qa5-s.txt`; address, header link and bucket switch behave as described | [j3-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-3.png) |
| 4 | Rename `qa5-a.txt` → `qa5-b.txt` via the row Rename icon | rename happy path; name taken refused | new name in the row, content unchanged | [j3-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-4.png) |
| 5 | Tick two files, Download selected | multiple files as ZIP | a ZIP download starts | [j3-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-5.png) |
| 6 | Delete one file, then the last files of a subfolder | delete single / subfolder flows | file gone; emptied folder disappears too | [j3-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-003-6.png) |

Observed (old app): selecting a bucket auto-expands it; hover shows two buttons on the bucket row (pin and ⋮); clicking the pin moved `qa5-org-…` to the top and left a single unpin button. File row ⋮ menu = Download / Rename / Delete. Rename dialog "Rename file" with *Enter new file name:*; the extension is not part of the field (typing `qa5-c` targeted `qa5-c.txt`); a taken name keeps the dialog open with the toast *"Destination file already exists: qa5-c.txt"* and changes nothing; a free name renames in place. Select-all + Download → file `qa5-org-<run>.zip` with both files. Row Delete asks *Delete confirmation → Are you sure to delete the …*; deleting the `docs` folder through its checkbox removes its files, and the folder disappears.
Docs: old docs add a bucket search, a storage selector, pin via hover icon or ⋮ menu ("Pin to top"/"Unpin from top"), and Rename/Download/Delete in the row ⋮ menu; new docs put Rename as a row icon. ⚠ new docs: folders can't be renamed; empty folders are not supported.
Control run for J3: list the bucket over the API after each step.
