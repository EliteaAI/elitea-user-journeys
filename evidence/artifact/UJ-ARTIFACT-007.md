# UJ-ARTIFACT-007 — Open files of different kinds in a suitable view: latest run

**Corresponds to Old app** · run `12171648` · published 2026-12-17 14:00 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 1

Journey: [UJ-ARTIFACT-007](../../journeys/artifact/UJ-ARTIFACT-007-preview-types.md) · spec: [UJ-ARTIFACT-007-preview-types.js](../../specs/artifact/journeys/UJ-ARTIFACT-007-preview-types.js) · report: [2026-12-17-1400-dzianisslava-rerun.md](../../reports/artifact/2026-12-17-1400-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-007.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

Known defects: **D15** not reproduced · **D3** not reproduced · **D4** not reproduced

## Step 0 ✔ Seed a bucket with one file of each kind (API)

- ✔ all ten files are listed → "201,201,201,201,201,201,201,201,201,201"

![UJ-ARTIFACT-007-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-0.png)

## Step 1 ✔ CSV opens as a table, Code shows the source

- ✔ a table shows the header and the rows → "name qty apple pear"
- ✔ Code shows the comma separated source → "name,qty"

![UJ-ARTIFACT-007-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-1.png)
![UJ-ARTIFACT-007-1-table.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-1-table.png)

## Step 2 ✔ TSV opens as a table too

- ✔ the table shows apple and 3 → "apple 3"

![UJ-ARTIFACT-007-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-2.png)

## Step 3 ✔ Mermaid opens as a diagram, Code shows the source

- ✔ the Rendered mode draws the diagram (an SVG with the nodes), not only the source `[D4]` → "svg"
- ✔ Code shows graph TD → "graph TD"
- ✔ Open in canvas draws the diagram → "svg in canvas"

![UJ-ARTIFACT-007-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-3.png)
![UJ-ARTIFACT-007-3-canvas.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-3-canvas.png)
![UJ-ARTIFACT-007-3-rendered.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-3-rendered.png)

## Step 4 ✔ MDX renders; its import line does not run

- ✔ the MDX file can be previewed (no "Preview unavailable") `[D3]` → "preview"
- ✔ the heading Title and the text are rendered → "Title / plain mdx"
- ✔ the Note component content is shown → "jsx note"
- ✔ the import statement is not shown as content or executed → "import Foo"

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

## Step 9 ✔ A spreadsheet has no preview: no preview icon (or a "Preview not available" page with a Download button)

- ✔ the xlsx row has no preview icon (as in the old app) → "no Preview a.xlsx"
- ✔ the xlsx row offers Download → "Download a.xlsx"
- ✔ the xlsx row offers Delete → "Delete a.xlsx"

![UJ-ARTIFACT-007-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-9.png)
![UJ-ARTIFACT-007-9-xlsx.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-9-xlsx.png)

## Step 10 ✔ An archive has no preview, only Download and Delete

- ✔ the zip row has no preview icon `[D15]` → "no Preview a.zip"
- ✔ the zip row offers Download → "Download a.zip"
- ✔ the zip row offers Delete → "Delete a.zip"

![UJ-ARTIFACT-007-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-10.png)
![UJ-ARTIFACT-007-10-zip.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-007-10-zip.png)

