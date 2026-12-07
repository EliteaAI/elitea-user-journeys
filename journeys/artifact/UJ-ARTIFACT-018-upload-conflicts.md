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

| Step | Action (UI) | Old app — observed | New app — result |
|---|---|---|---|
| 0 | Seed bucket `qa5-dup-<run>` with `qa5-a.txt` (API), open it | one file, 27 B | same |
| 1 | Pick `qa5-new.txt`, Cancel in the upload dialog | dialog closes, nothing uploaded, no success toast | same |
| 2 | Pick `qa5-a.txt` (colliding) + `qa5-new.txt`, Continue; close the duplicate dialog with X | only `qa5-a.txt` is listed; X closes it, nothing uploaded | dialog lists only `qa5-a.txt`; **no X (D12)**; Escape closes it, nothing uploaded |
| 3 | Same files, **Cancel** in the duplicate dialog | whole upload stops, `qa5-new.txt` not uploaded | same |
| 4 | Same files, **Skip** (new app: "Skip duplicates") | toast "Your file(s) have been successfully uploaded!", `qa5-new.txt` added, `qa5-a.txt` unchanged (27 B, same time) | `qa5-new.txt` added, `qa5-a.txt` content still original |
| 5 | Upload `qa5-a.txt` again, **Keep both** | `qa5-a - Copy.txt` next to the original | `qa5-a - Copy.txt` next to the original |

Defect D12 (Low): the "Files already exist" dialog has no close (X) button (TMS 1825 part 2 expects one; the old app has it). Escape works. The button label also differs: "Skip duplicates" vs old "Skip".
Not asserted: the success toast text in the new app. Keep-both name is "<name> - Copy.<ext>" in both apps (TMS 1831 guessed "-copy").
