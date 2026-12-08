---
id: "UJ-ARTIFACT-002"
title: "Preview and edit a file in place"
priority: "1"
area: "artifact"
feature: "artifacts"
round_journey: "J2"
spec: "specs/artifact/journeys/UJ-ARTIFACT-002-preview-edit.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "File Preview/Edit set (md/html/mdx/text); `html-js-execution-preview` (38)"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-002 — Preview and edit a file in place

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Preview and edit a file in place: open, switch Preview↔Raw, edit, save, discard, see the saved result |
| Old app path | file row view/edit icon; Preview/Raw tabs |
| Old TMS / auto cases | File Preview/Edit set (md/html/mdx/text); `html-js-execution-preview` (38) |
| NG app equivalent | view/edit icon → preview; **Open in canvas**; save writes to the same object |
| Spec | [`UJ-ARTIFACT-002-preview-edit.js`](../../specs/artifact/journeys/UJ-ARTIFACT-002-preview-edit.js) · `./run.sh UJ-ARTIFACT-002` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-002 evidence](../../evidence/artifact/UJ-ARTIFACT-002.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

**Preconditions.** A project where the user may create and delete artifact buckets; English UI; Chrome. Test data: bucket `qa5-prev-<run>` holding `qa5-note.md` (the line `Ref: ART-<run>`); the text to add is `Edited: ART-<run>`. The bucket is created over the API before the steps (not a user step) and deleted afterwards.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Open the bucket and click the preview icon of `qa5-note.md` | Markdown opens rendered (Preview / Rendered mode) with the marker line. Save and Discard are inactive | Preview is the default mode |
| 2 | Switch to the source mode (Raw / Code) | The source text with the marker line is shown in an editor | Raw shows syntax highlighting |
| 3 | Add a line `Edited: ART-<run>` at the end and click Save | Saving succeeds. The rendered view shows the new line | the preview refreshes after a Raw save |
| 4 | Make another edit and click Discard. Make an unsaved edit again and close the editor | Discard brings back the saved text. Closing with an unsaved edit asks "Discard unsaved changes?" with Keep editing and Discard: Keep editing leaves the editor and the edit; Discard closes without saving, so the stored file never gets the discarded text | Discard and close both ask for confirmation. The new app asks only on close |
| 5 | Open the file again with Open in canvas, edit and save | The canvas saves into the same file: the table shows the new size and no second file appears | not walked in the old app (the canvas is new there) |

Observed (old app): file row has a **Preview <name>** icon; Preview is the default and renders Markdown (`# QA5 note` as a heading, marker visible); Save and Discard are disabled until an edit. **Raw** shows the source in an editor. After Save the editor returns to Preview with the new line (`Edited: ART-<run>`), Save/Discard disabled again, and the file content is saved (API read). Closing with an unsaved change shows a **Warning** dialog: *"You are editing now. Do you want to discard current changes and continue?"* (Cancel / Confirm); Confirm discards (the file keeps the saved text). Open in canvas does not exist in the old app (step 5 is new-only).
⚠ new docs: files over 2 MB cannot be previewed or edited; editing is last-save-wins.
Control run for J2: re-read the file through the API after Save to tell a UI-state bug from a failed write.
