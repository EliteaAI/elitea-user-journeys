# UJ-ARTIFACT-002 — Preview and edit a file in place: latest run

**Corresponds to Old app** · run `12161529` · published 2026-12-16 15:14 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PASS** · old app **WORKS** · priority 1

Journey: [UJ-ARTIFACT-002](../../journeys/artifact/UJ-ARTIFACT-002-preview-edit.md) · spec: [UJ-ARTIFACT-002-preview-edit.js](../../specs/artifact/journeys/UJ-ARTIFACT-002-preview-edit.js) · report: [2026-12-16-1514-dzianisslava-rerun.md](../../reports/artifact/2026-12-16-1514-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-002.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

## Step 0 ✔ Seed a bucket with a Markdown file (API)

- ✔ the file is listed in the bucket → "qa5-note.md"

![UJ-ARTIFACT-002-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-002-0.png)

## Step 1 ✔ Open the file: Rendered by default, Save/Discard inactive

- ✔ Markdown is rendered as a heading → "QA5 note"
- ✔ the marker is visible → "Ref: ART-12161529"
- ✔ Rendered is the pressed mode → "Rendered"
- ✔ Save is disabled → "Save"
- ✔ Discard is disabled → "Discard"

![UJ-ARTIFACT-002-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-002-1.png)

## Step 2 ✔ Switch to Code

- ✔ the Markdown source shows the marker → "# QA5 note\nRef: ART-12161529\n\n"

![UJ-ARTIFACT-002-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-002-2.png)

## Step 3 ✔ Edit and Save: the Rendered view shows the new line

- ✔ Save becomes enabled → "Save"
- ✔ Save is disabled again after saving → "Save"
- ✔ the Rendered view shows the edit → "Edited: ART-12161529"
- ✔ the stored file contains the edit (read back) → "# QA5 note\nRef: ART-12161529\n\nEdited: ART-12161529"

![UJ-ARTIFACT-002-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-002-3.png)
![UJ-ARTIFACT-002-3-edited.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-002-3-edited.png)

## Step 4 ✔ Discard reverts; closing with unsaved changes warns

- ✔ Discard is enabled after an edit → "Discard"
- ✔ the edit is gone after Discard → "# QA5 note\nRef: ART-12161529\n\n\nEdited: ART-12161529"
- ✔ a second unsaved edit is pending (Save enabled) → "Save"
- ✔ closing shows "Discard unsaved changes?" → "Discard unsaved changes?"
- ✔ the dialog offers Keep editing and Discard → "Keep editing / Discard"
- ✔ Keep editing leaves the editor open with the edit → "editor"
- ✔ the stored file never received the discarded text → "# QA5 note\nRef: ART-12161529\n\nEdited: ART-12161529"

![UJ-ARTIFACT-002-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-002-4.png)
![UJ-ARTIFACT-002-4-close-warning.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-002-4-close-warning.png)

## Step 5 ✔ Open in canvas and save the edit back to the same file

- ✔ the canvas shows the stored text → "Edited: ART-12161529"
- ✔ the save dialog is prefilled with the same file name → "qa5-note.md"
- ✔ the preview shows the canvas edit → "Canvas: ART-12161529"
- ✔ the same object holds the canvas edit (no second file) → "# QA5 note\n\nRef: ART-12161529\n\nEdited: ART-12161529 Canvas: ART-12161529"
- ✔ the bucket still has exactly one qa5-note row → "1"

![UJ-ARTIFACT-002-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-002-5.png)
![UJ-ARTIFACT-002-5-final.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-002-5-final.png)

