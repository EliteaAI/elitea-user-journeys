---
id: "UJ-ARTIFACT-007"
title: "Open files of different kinds in a suitable view"
priority: "1"
area: "artifact"
feature: "artifacts"
round_journey: "J7"
spec: "specs/artifact/journeys/UJ-ARTIFACT-007-preview-types.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "TMS MDX 3870–3876, 2715/2722, preview/edit set; e2e preview, canvas"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-007 — Open files of different kinds in a suitable view

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Open files of different kinds in a suitable view: CSV/TSV as a table, Mermaid as a diagram, MDX rendered with its components, images, PDF, empty and code files |
| Old app path | file row Preview; Table/Raw, Diagram/Raw, Preview/Raw |
| Old TMS / auto cases | TMS MDX 3870–3876, 2715/2722, preview/edit set; e2e preview, canvas |
| NG app equivalent | Preview of each file; Rendered/Code; Open in canvas |
| Spec | [`UJ-ARTIFACT-007-preview-types.js`](../../specs/artifact/journeys/UJ-ARTIFACT-007-preview-types.js) · `./run.sh UJ-ARTIFACT-007` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-007 evidence](../../evidence/artifact/UJ-ARTIFACT-007.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

**Preconditions.** A project where the user may create and delete artifact buckets; English UI; Chrome. Test data: bucket `qa5-types-<run>` with `a.csv` (`name,qty` / `apple,3` / `pear,5`), `a.tsv`, `a.mmd` (`graph TD`), `a.mdx` (heading, bold text, an `import` line and a `<Note>` block), `a.json`, `a.png`, `a.pdf`, `e.md` (empty), `a.xlsx` and `a.zip`. Created over the API before the steps (not a user step) and deleted afterwards. See J21 for every supported file type.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Open `a.csv`. Switch to the source mode | A table shows the header and the cells `apple`, `3`, `pear`, `5`. The source mode shows `name,qty` | Table / Raw |
| 2 | Open `a.tsv` | A table with `apple` and `3` | as expected |
| 3 | Open `a.mmd`: rendered mode, source mode, then Open in canvas | The rendered mode draws a diagram (an SVG with the nodes). The source mode shows `graph TD`. The canvas draws the diagram | Diagram / Raw draws the diagram |
| 4 | Open `a.mdx` | The heading, the bold text and the `<Note>` content are shown. The `import` line is not shown and does not run | Preview / Raw; the `<Note>` block is an info callout |
| 5 | Open `a.json` | The source is shown in an editor with highlighting | as expected |
| 6 | Open `a.png` | The picture is shown and no editor controls are offered | as expected |
| 7 | Open `a.pdf` | The PDF opens in a viewer with pages | the old app offers no preview for a PDF (the TMS says "Preview Not Available" with Download) |
| 8 | Open the empty `e.md` | The preview opens without an error text | as expected |
| 9 | Look at the row of `a.xlsx` (a spreadsheet the viewer cannot show; since #3385 the row has no preview icon, so there is nothing to open) | The file is not previewed: no preview icon, or a page that says the preview is not available with a Download button, and no Preview / Raw tabs | no preview icon (TMS 1863: a "Preview Not Available" page) |
| 10 | Look at the row of `a.zip` | The row offers only Download and Delete, no preview icon | no preview icon |

Differences in the new app (known defects, not part of the expected result): **D4** step 3: the rendered mode shows only the source (the canvas draws the diagram). **D3** step 4: an MDX file opens as "Preview unavailable". **D15** steps 9 and 10: the rows of `a.xlsx` and `a.zip` show a preview icon that opens "Preview unavailable".

Note 2026-12-07: steps 9 and 10 were added for TMS 1863. D15 (Low): an archive row offers a preview icon; the old app and the TMS show none. The preview is only the "Preview unavailable" page.

Docs vs observed: new docs say "code, Markdown, MDX, CSV/TSV, Mermaid, images, and DOCX all render with type-appropriate views": MDX (D3) and the in-preview Mermaid diagram (D4) do not; DOCX was not tested (no fixture could be built without a real DOCX file). PDF is not in the docs list but works (better than the old app).
Control run for J7: each file type is its own step, so one broken viewer does not hide the others; the canvas check isolates D4 to the Rendered tab.
