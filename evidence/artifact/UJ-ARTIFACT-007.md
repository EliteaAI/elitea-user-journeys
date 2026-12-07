# UJ-ARTIFACT-007 — Open files of different kinds in a suitable view: latest run

**KNOWN** · run `12021732` · published 2026-12-02 14:53 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-ARTIFACT-007](../../journeys/artifact/UJ-ARTIFACT-007-preview-types.md) · spec: [UJ-ARTIFACT-007-preview-types.js](../../specs/artifact/journeys/UJ-ARTIFACT-007-preview-types.js) · report: [2026-12-02-dzianisslava.md](../../reports/artifact/2026-12-02-dzianisslava.md) · [history](../../history/artifact/UJ-ARTIFACT-007.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

Known defects: **D3** reproduced · **D4** reproduced

## Step 0 ✔ Seed a bucket with one file of each kind (API)

- ✔ all eight files are listed → "201,201,201,201,201,201,201,201"

![UJ-ARTIFACT-007-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-0.png)

## Step 1 ✔ CSV opens as a table, Code shows the source

- ✔ a table shows the header and the rows → "name qty apple pear"
- ✔ Code shows the comma separated source → "name,qty"

![UJ-ARTIFACT-007-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-1.png)
![UJ-ARTIFACT-007-1-table.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-1-table.png)

## Step 2 ✔ TSV opens as a table too

- ✔ the table shows apple and 3 → "apple 3"

![UJ-ARTIFACT-007-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-2.png)

## Step 3 ✘ Mermaid opens as a diagram, Code shows the source

- ✘ the Rendered mode draws the diagram (an SVG with the nodes), not only the source `[D4]` → "source only: Live Mermaid rendering is not enabled. The diagram definition is shown below."
- ✔ Code shows graph TD → "graph TD"
- ✔ Open in canvas draws the diagram → "svg in canvas"

![UJ-ARTIFACT-007-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-3.png)
![UJ-ARTIFACT-007-3-canvas.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-3-canvas.png)
![UJ-ARTIFACT-007-3-rendered.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-3-rendered.png)

## Step 4 ✘ MDX renders; its import line does not run

- ✘ the MDX file can be previewed (no "Preview unavailable") `[D3]` → "Preview unavailable: This file type cannot be previewed"
- ℹ rest of step 4 skipped → "no MDX preview (D3)"

![UJ-ARTIFACT-007-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-4.png)
![UJ-ARTIFACT-007-4-mdx.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-4-mdx.png)

## Step 5 ✔ JSON opens as code

- ✔ the JSON source is shown in the editor → "{\"a\":1}"

![UJ-ARTIFACT-007-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-5.png)

## Step 6 ✔ PNG opens as an image

- ✔ an image is shown → "a.png"
- ✔ the editor controls are not offered for an image → "Save"

![UJ-ARTIFACT-007-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-6.png)
![UJ-ARTIFACT-007-6-image.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-6-image.png)

## Step 7 ✔ PDF opens as pages

- ✔ the PDF viewer shows a page indicator or canvas → "pdf viewer"

![UJ-ARTIFACT-007-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-7.png)
![UJ-ARTIFACT-007-7-pdf.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-7-pdf.png)

## Step 8 ✔ An empty file opens without an error

- ✔ the preview opens (header with the file name) → "e.md"
- ✔ no error text is shown → "no error"

![UJ-ARTIFACT-007-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-8.png)

