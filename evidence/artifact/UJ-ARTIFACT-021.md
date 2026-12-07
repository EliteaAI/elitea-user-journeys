# UJ-ARTIFACT-021 — Open every supported kind of file: latest run

**KNOWN** · run `12071754` · published 2026-12-07 15:02 UTC · dzianisslava · round · demo.elitea.ai 35 · journey verdict **KNOWN (D4, D7, D15, D16, D17)** · old app **WORKS** · priority 2

Journey: [UJ-ARTIFACT-021](../../journeys/artifact/UJ-ARTIFACT-021-file-types.md) · spec: [UJ-ARTIFACT-021-file-types.js](../../specs/artifact/journeys/UJ-ARTIFACT-021-file-types.js) · report: [2026-12-02-dzianisslava.md](../../reports/artifact/2026-12-02-dzianisslava.md) · [history](../../history/artifact/UJ-ARTIFACT-021.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-021-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D15** reproduced · **D16** reproduced · **D17** reproduced · **D4** reproduced · **D7** reproduced

## Step 0 ✘ Seed the bucket with one file of each type and open it

- ✔ the bucket is created → "200"
- ✘ the server stores a.html `[D7]` → "a.html:403"
- ✘ the server stores a.xml `[D7]` → "a.xml:403"
- ✘ the server stores a.svg `[D7]` → "a.svg:403"

![UJ-ARTIFACT-021-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-0.png)
![UJ-ARTIFACT-021-0-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-0-bucket.png)

## Step 1 ✘ Markdown and README open rendered, with a way to see the source

- ℹ a.md observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[\"bold\"]}"
- ✔ a.md: a rendered view with two modes → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[\"bold\"]}"
- ℹ README observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✘ README: a rendered view with two modes `[D17]` → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"

![UJ-ARTIFACT-021-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-1.png)

## Step 2 ✔ CSV and TSV open as a table

- ℹ a.csv observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":2,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[\"apple\"]}"
- ✔ a.csv: a table with the data → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":2,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[\"apple\"]}"
- ℹ a.tsv observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":2,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[\"apple\"]}"
- ✔ a.tsv: a table with the data → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":2,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[\"apple\"]}"

![UJ-ARTIFACT-021-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-2.png)

## Step 3 ✘ A Mermaid file opens as a diagram

- ℹ a.mmd observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[]}"
- ✘ a.mmd: a drawn diagram `[D4]` → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[]}"

![UJ-ARTIFACT-021-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-3.png)

## Step 4 ✔ Text and code files open in the editor

- ℹ a.txt observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.txt: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ℹ a.json observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.json: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ℹ a.py observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.py: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ℹ a.js observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.js: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ℹ a.ts observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.ts: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ℹ a.java observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.java: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ℹ a.go observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.go: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ℹ a.sh observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.sh: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ℹ a.yaml observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.yaml: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ℹ a.sql observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.sql: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ℹ a.log observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.log: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ℹ a.css observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.css: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ℹ a.toml observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.toml: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ℹ a.ini observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.ini: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ℹ Dockerfile observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ Dockerfile: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ℹ a.xml was refused by the server → "a.xml:403"

![UJ-ARTIFACT-021-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-4.png)

## Step 5 ✔ HTML opens rendered

- ℹ a.html was refused by the server → "a.html:403"

![UJ-ARTIFACT-021-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-5.png)

## Step 6 ✔ Images open as pictures

- ℹ a.png observed → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.png: the picture → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ℹ a.gif observed → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.gif: the picture → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ℹ a.jpg observed → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.jpg: the picture → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ℹ a.webp observed → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.webp: the picture → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ℹ a.bmp observed → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.bmp: the picture → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ℹ a.svg was refused by the server → "a.svg:403"

![UJ-ARTIFACT-021-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-6.png)

## Step 7 ✘ A Word document shows its text

- ℹ a.docx observed → "{\"unavailable\":\"Preview unavailable\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✘ a.docx: the text of the document `[D16]` → "{\"unavailable\":\"Preview unavailable\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"

![UJ-ARTIFACT-021-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-7.png)

## Step 8 ✘ PDF, spreadsheet, archive, audio, video and slides have no preview, only Download and Delete

- ✘ a.xlsx: no preview icon in the row `[D15]` → "the row has a preview icon"
- ✔ a.xlsx: the row offers Download and Delete → "a.xlsx"
- ✘ a.zip: no preview icon in the row `[D15]` → "the row has a preview icon"
- ✔ a.zip: the row offers Download and Delete → "a.zip"
- ✘ a.mp3: no preview icon in the row `[D15]` → "the row has a preview icon"
- ✔ a.mp3: the row offers Download and Delete → "a.mp3"
- ✘ a.mp4: no preview icon in the row `[D15]` → "the row has a preview icon"
- ✔ a.mp4: the row offers Download and Delete → "a.mp4"
- ✘ a.pptx: no preview icon in the row `[D15]` → "the row has a preview icon"
- ✔ a.pptx: the row offers Download and Delete → "a.pptx"
- ✔ a.pdf: the new app opens a paged viewer → "viewer"

![UJ-ARTIFACT-021-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-8.png)

## Step 9 ✘ An empty file opens, a file over 2 MB is not previewed

- ✔ the empty file opens without an error → "e.md"
- ✘ big.txt (over 2 MB) has no preview icon `[D15]` → "the row has a preview icon"

![UJ-ARTIFACT-021-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-9.png)
![UJ-ARTIFACT-021-9-big.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-9-big.png)
![UJ-ARTIFACT-021-9-empty.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-9-empty.png)

