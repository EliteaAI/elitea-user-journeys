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

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed a bucket with a.csv, a.tsv, a.mmd, a.mdx, a.json, a.png, a.pdf, e.md (API) | seeded the same way | all eight files listed | [j7-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-0.png) |
| 1 | Open a.csv; switch to Code | Table/Raw: a table with name, qty, apple, 3, pear, 5 | table with those cells; Code shows `name,qty` | [j7-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-1.png) |
| 2 | Open a.tsv | table | table with `apple` and `3` | [j7-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-2.png) |
| 3 | Open a.mmd; Rendered; Code; Open in canvas | Diagram tab draws the diagram | Rendered draws an SVG diagram (D4); Code shows `graph TD`; canvas draws the diagram | [j7-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-3.png) |
| 4 | Open a.mdx | Preview renders heading, bold, `<Note>` callout; `import` line not shown | MDX is previewed (D3), heading and Note content visible, no `import Foo from` text | [j7-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-4.png) |
| 5 | Open a.json | code view with highlighting (language "JSON") | the source is shown | [j7-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-5.png) |
| 6 | Open a.png | image | an image; no editor controls | [j7-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-6.png) |
| 7 | Open a.pdf | "Preview Not Available" + Download | a paged PDF viewer (new capability) | [j7-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-7.png) |
| 8 | Open the empty e.md | opens without error | opens, no error text | [j7-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-8.png) |
| 9 | Open `a.xlsx` (a spreadsheet the viewer cannot show) | a "Preview Not Available" page with a Download button and no Preview/Raw tabs (TMS 1863; the old app was not re-walked for this step) | a "Preview unavailable — This file type cannot be previewed" page with a "Download file" button; the wording differs from the TMS | [j7-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-9.png) |
| 10 | Close the preview and look at the row of `a.zip` | no preview icon, only the actions menu with Download and Delete (TMS 1863) | the row has Download and Delete icons **and** a preview icon (D15) | [j7-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-10.png) |

Note 2026-12-07: steps 9 and 10 were added for TMS 1863. D15 (Low): an archive row offers a preview icon; the old app and the TMS show none. The preview is only the "Preview unavailable" page.

Docs vs observed: new docs say "code, Markdown, MDX, CSV/TSV, Mermaid, images, and DOCX all render with type-appropriate views": MDX (D3) and the in-preview Mermaid diagram (D4) do not; DOCX was not tested (no fixture could be built without a real DOCX file). PDF is not in the docs list but works (better than the old app).
Control run for J7: each file type is its own step, so one broken viewer does not hide the others; the canvas check isolates D4 to the Rendered tab.
