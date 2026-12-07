---
id: "UJ-ARTIFACT-019"
title: "Take files out and delete them (every route)"
priority: "1"
area: "artifact"
feature: "artifacts"
round_journey: "J19"
spec: "specs/artifact/journeys/UJ-ARTIFACT-019-take-out-delete.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1839, 1841, 1844, 1846, 1847, 1856"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-019 — Take files out and delete them (every route)

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Take files out and delete them (every route): download one file, all files as a ZIP, download from the editor, delete a file, selected files, a folder, the last file from the editor |
| Old app path | row menu (⋮) with Download, Rename, Delete; header checkbox; editor menu (Copy Content, Download, Delete) |
| Old TMS / auto cases | ELITEA-1839, 1841, 1844, 1846, 1847, 1856 |
| NG app equivalent | row icons (preview, download, edit, delete); editor header with Download file and Delete file; dialogs "Delete selected artifacts?" and "Delete file?" |
| Spec | [`UJ-ARTIFACT-019-take-out-delete.js`](../../specs/artifact/journeys/UJ-ARTIFACT-019-take-out-delete.js) · `./run.sh UJ-ARTIFACT-019` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-019 evidence](../../evidence/artifact/UJ-ARTIFACT-019.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

New app differences: the row has icons (preview, download, edit, delete) instead of the ⋮ menu; the editor header has Open in canvas, Download file, Delete file, Close preview and **no Copy Content (D13)**; the delete dialog of a row says "Delete selected artifacts? This action cannot be undone." and does not name the file **(D14)**, the editor dialog "Delete file?" does; no X in the delete dialogs (Escape closes them); the ZIP contains the same 6 files plus a `docs/` entry; steps 1, 2, 5, 6 and 7 pass.

**Preconditions.** A project where the user may create and delete artifact buckets; English UI; Chrome. Test data: bucket `qa5-out-<run>` holding `a.txt`, `b.txt`, `c.txt`, `d.txt` (root) and `docs/x.txt`, `docs/y.txt`; every file has the line `Ref: ART-<run> file <name>`. Created over the API before the steps (not a user step); the bucket is deleted afterwards.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Open the bucket. In the row of `a.txt` open the row menu (⋮) and click Download | The file `a.txt` is saved at once, no ZIP dialog; its content is `Ref: ART-<run> file a.txt` | menu items Download, Rename, Delete; `a.txt` downloaded, content intact, no dialog |
| 2 | Tick the checkbox in the table header, then click the Download files icon | The checkbox is fully ticked; a dialog "Preparing <bucket>.zip" shows a counter "n of 6 files" and ends; the ZIP `<bucket>.zip` is saved and contains `a.txt`, `b.txt`, `c.txt`, `d.txt`, `docs/x.txt`, `docs/y.txt` | counter 0/2/3/4/6 of 6, ZIP `qa5-out-12071346.zip` with the 6 files (plus a `docs/` entry) |
| 3 | Untick all. Open `a.txt` in the editor (Preview icon), open the editor menu (⋮) and click Copy Content; then ⋮ → Download | The menu offers Copy Content, Download, Rename, Delete. A message says the content was copied, and pasting gives the file text. The downloaded file is named `a.txt` with the same text | clipboard `Ref: ART-<run> file a.txt`; toast "The file content has been copied to the clipboard."; download OK |
| 4 | Close the editor. Row menu of `b.txt` → Delete. In the confirmation dialog click Cancel; repeat and click the X; repeat and click Delete | The dialog "Delete confirmation" asks "Are you sure to delete the b.txt? It can't be restored." with Cancel and Delete and X. Cancel and X change nothing; Delete removes `b.txt` from the table and from the tree on the left and the counter drops from "1 - 5 of 5" to "1 - 4 of 4" | all as expected (the success toast was not caught in the screenshot) |
| 5 | Tick `c.txt` and `d.txt`. Check the header checkbox, click Delete selected files, confirm | The header checkbox shows a partial state; the dialog says "Are you sure to delete the selected files?"; after Delete only `c.txt` and `d.txt` are gone; `docs` and `a.txt` remain, counter "1 - 2 of 2" | header "mixed", dialog text as expected, `docs` and `a.txt` left |
| 6 | Tick the folder `docs`, click Delete selected files, confirm | The folder `docs` and its files disappear from the table and the tree; `a.txt` remains | folder and `x.txt`, `y.txt` removed (the API lists only `a.txt`) |
| 7 | Open `a.txt` in the editor, menu ⋮ → Delete, confirm | The dialog names `a.txt`; after Delete the editor closes, the table shows "No files in this bucket" with an Upload files button, the tree shows "No files in this bucket", the bucket itself stays | as expected |

Old-app notes: the row menu and the editor menu also have **Rename**, which the TMS cases do not list. The new app shows icons in the row (preview, download, edit, delete) instead of a ⋮ menu: the routes differ, the results are the same, so step 1 and 4 are done through the new routes there.
