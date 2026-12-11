# UJ-ARTIFACT-021 — Open every supported kind of file: latest run

**KNOWN** · run `12111722` · published 2026-12-11 14:42 UTC · dzianisslava · rerun · demo.elitea.ai 35 · journey verdict **KNOWN (D4, D7, D15, D16, D17, D18)** · old app **WORKS** · priority 2

Journey: [UJ-ARTIFACT-021](../../journeys/artifact/UJ-ARTIFACT-021-file-types.md) · spec: [UJ-ARTIFACT-021-file-types.js](../../specs/artifact/journeys/UJ-ARTIFACT-021-file-types.js) · report: [2026-12-11-1442-dzianisslava-rerun.md](../../reports/artifact/2026-12-11-1442-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-021.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-021-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D15** reproduced · **D16** reproduced · **D17** reproduced · **D18** reproduced · **D4** reproduced · **D7** not reproduced

## Step 0 ✔ Seed the bucket with the files of every type and open it

- ✔ the bucket is created → "200"
- ✔ the server stores a.html `[D7]` → "stored"
- ✔ the server stores a.xml `[D7]` → "stored"
- ✔ the server stores a.svg `[D7]` → "stored"

![UJ-ARTIFACT-021-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-0.png)
![UJ-ARTIFACT-021-0-bucket.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-0-bucket.png)

## Step 1 ✘ Markdown files and README open rendered, with a way to see the source

- ✔ a.md: the Type column says "Markdown" → "Markdown"
- ℹ a.md observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[\"bold\"]}"
- ✔ a.md: a rendered view with two modes → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[\"bold\"]}"
- ✔ a.markdown: the Type column says "Markdown" → "Markdown"
- ℹ a.markdown observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[\"bold\"]}"
- ✔ a.markdown: a rendered view with two modes → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[\"bold\"]}"
- ✔ my.notes.v2.md: the Type column says "Markdown" → "Markdown"
- ℹ my.notes.v2.md observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[\"bold\"]}"
- ✔ my.notes.v2.md: a rendered view with two modes → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[\"bold\"]}"
- ✔ README: the Type column says "Unknown" → "Unknown"
- ℹ README observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✘ README: a rendered view with two modes `[D17]` → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"

![UJ-ARTIFACT-021-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-1.png)

## Step 2 ✔ CSV and TSV open as a table

- ✔ a.csv: the Type column says "CSV" → "CSV"
- ℹ a.csv observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":2,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[\"apple\"]}"
- ✔ a.csv: a table with the data → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":2,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[\"apple\"]}"
- ✔ a.tsv: the Type column says "TSV" → "TSV"
- ℹ a.tsv observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":2,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[\"apple\"]}"
- ✔ a.tsv: a table with the data → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":2,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[\"apple\"]}"

![UJ-ARTIFACT-021-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-2.png)

## Step 3 ✘ Mermaid files open as a diagram

- ✔ a.mmd: the Type column says "Mermaid Diagram" → "Mermaid Diagram"
- ℹ a.mmd observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[]}"
- ✘ a.mmd: a drawn diagram `[D4]` → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[]}"
- ✔ a.mermaid: the Type column says "Mermaid Diagram" → "Mermaid Diagram"
- ℹ a.mermaid observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[]}"
- ✘ a.mermaid: a drawn diagram `[D4]` → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[\"Code\",\"Rendered\"],\"markers\":[]}"

![UJ-ARTIFACT-021-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-3.png)

## Step 4 ✘ Text and code files open in the editor

- ✔ a.txt: the Type column says "Text" → "Text"
- ℹ a.txt observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.txt: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ A.TXT: the Type column says "Text" → "Text"
- ℹ A.TXT observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ A.TXT: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.json: the Type column says "JSON" → "JSON"
- ℹ a.json observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.json: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.jsonl: the Type column says "JSON Lines" → "JSON Lines"
- ℹ a.jsonl observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.jsonl: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.ndjson: the Type column says "Newline Delimited JSON" → "Newline Delimited JSON"
- ℹ a.ndjson observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.ndjson: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.py: the Type column says "Python" → "Python"
- ℹ a.py observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.py: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.js: the Type column says "JavaScript" → "JavaScript"
- ℹ a.js observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.js: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.ts: the Type column says "TypeScript" → "TypeScript"
- ℹ a.ts observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.ts: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.java: the Type column says "Java" → "Java"
- ℹ a.java observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.java: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.go: the Type column says "Go" → "Go"
- ℹ a.go observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.go: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.sh: the Type column says "Shell Script" → "Shell Script"
- ℹ a.sh observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.sh: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.yaml: the Type column says "YAML" → "YAML"
- ℹ a.yaml observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.yaml: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.sql: the Type column says "SQL" → "SQL"
- ℹ a.sql observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.sql: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.log: the Type column says "Log File" → "Log File"
- ℹ a.log observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.log: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.css: the Type column says "CSS" → "CSS"
- ℹ a.css observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.css: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.toml: the Type column says "TOML" → "TOML"
- ℹ a.toml observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.toml: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.ini: the Type column says "INI" → "INI"
- ℹ a.ini observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.ini: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.rst: the Type column says "reStructuredText" → "reStructuredText"
- ℹ a.rst observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.rst: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.proto: the Type column says "Protocol Buffer" → "Protocol Buffer"
- ℹ a.proto observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.proto: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.diff: the Type column says "Diff File" → "Diff File"
- ℹ a.diff observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.diff: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ Dockerfile: the Type column says "Unknown" → "Unknown"
- ℹ Dockerfile observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ Dockerfile: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ Makefile: the Type column says "Unknown" → "Unknown"
- ℹ Makefile observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ Makefile: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ LICENSE: the Type column says "Unknown" → "Unknown"
- ℹ LICENSE observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ LICENSE: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✘ .gitignore: the Type column says "Git Ignore" `[D18]` → "Unknown"
- ℹ .gitignore observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ .gitignore: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✘ .env: the Type column says "Environment" `[D18]` → "Unknown"
- ℹ .env observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ .env: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✘ .dockerignore: the Type column says "Docker Ignore" `[D18]` → "Unknown"
- ℹ .dockerignore observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ .dockerignore: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✘ .editorconfig: the Type column says "Editor Config" `[D18]` → "Unknown"
- ℹ .editorconfig observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ .editorconfig: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✘ .npmrc: the Type column says "NPM Config" `[D18]` → "Unknown"
- ℹ .npmrc observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ .npmrc: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.xml: the Type column says "XML" → "XML"
- ℹ a.xml observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✔ a.xml: the source in an editor → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"

![UJ-ARTIFACT-021-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-4.png)

## Step 5 ✘ HTML opens rendered

- ✔ a.html: the Type column says "HTML" → "HTML"
- ℹ a.html observed → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"
- ✘ a.html: a rendered view with two modes `[D1]` → "{\"unavailable\":\"\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":true,\"modes\":[],\"markers\":[]}"

![UJ-ARTIFACT-021-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-5.png)

## Step 6 ✔ Images open as pictures

- ✔ a.png: the Type column says "PNG Image" → "PNG Image"
- ℹ a.png observed → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.png: the picture → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.apng: the Type column says "APNG" → "APNG"
- ℹ a.apng observed → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.apng: the picture → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.gif: the Type column says "GIF Image" → "GIF Image"
- ℹ a.gif observed → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.gif: the picture → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.jpg: the Type column says "JPEG Image" → "JPEG Image"
- ℹ a.jpg observed → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.jpg: the picture → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.jpeg: the Type column says "JPEG Image" → "JPEG Image"
- ℹ a.jpeg observed → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.jpeg: the picture → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.webp: the Type column says "WebP Image" → "WebP Image"
- ℹ a.webp observed → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.webp: the picture → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.bmp: the Type column says "BMP Image" → "BMP Image"
- ℹ a.bmp observed → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.bmp: the picture → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.ico: the Type column says "Icon" → "Icon"
- ℹ a.ico observed → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.ico: the picture → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.tiff: the Type column says "TIFF" → "TIFF"
- ℹ a.tiff observed → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.tiff: the picture → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.avif: the Type column says "AVIF" → "AVIF"
- ℹ a.avif observed → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.avif: the picture → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.svg: the Type column says "SVG" → "SVG"
- ℹ a.svg observed → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.svg: the picture → "{\"unavailable\":\"\",\"images\":1,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"

![UJ-ARTIFACT-021-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-6.png)

## Step 7 ✘ Word documents show their text

- ✔ a.docx: the Type column says "Word Document" → "Word Document"
- ℹ a.docx observed → "{\"unavailable\":\"Preview unavailable\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✘ a.docx: the text of the document `[D16]` → "{\"unavailable\":\"Preview unavailable\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✔ a.doc: the Type column says "Word Document" → "Word Document"
- ℹ a.doc observed → "{\"unavailable\":\"Preview unavailable\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✘ a.doc: the text of the document `[D16]` → "{\"unavailable\":\"Preview unavailable\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"

![UJ-ARTIFACT-021-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-7.png)

## Step 8 ✘ PDF, spreadsheet, archives, audio, video and slides have no preview, only Download and Delete

- ✔ a.xlsx: the Type column says "Excel Spreadsheet" → "Excel Spreadsheet"
- ✘ a.xlsx: no preview icon in the row `[D15]` → "the row has a preview icon"
- ✔ a.xlsx: the row offers Download and Delete → "a.xlsx"
- ✔ a.zip: the Type column says "ZIP Archive" → "ZIP Archive"
- ✘ a.zip: no preview icon in the row `[D15]` → "the row has a preview icon"
- ✔ a.zip: the row offers Download and Delete → "a.zip"
- ✔ a.tar: the Type column says "TAR Archive" → "TAR Archive"
- ✘ a.tar: no preview icon in the row `[D15]` → "the row has a preview icon"
- ✔ a.tar: the row offers Download and Delete → "a.tar"
- ✔ a.gz: the Type column says "Gzip Archive" → "Gzip Archive"
- ✘ a.gz: no preview icon in the row `[D15]` → "the row has a preview icon"
- ✔ a.gz: the row offers Download and Delete → "a.gz"
- ✔ a.rar: the Type column says "RAR Archive" → "RAR Archive"
- ✘ a.rar: no preview icon in the row `[D15]` → "the row has a preview icon"
- ✔ a.rar: the row offers Download and Delete → "a.rar"
- ✔ a.7z: the Type column says "7-Zip Archive" → "7-Zip Archive"
- ✘ a.7z: no preview icon in the row `[D15]` → "the row has a preview icon"
- ✔ a.7z: the row offers Download and Delete → "a.7z"
- ✔ a.mp3: the Type column says "MP3 Audio" → "MP3 Audio"
- ✘ a.mp3: no preview icon in the row `[D15]` → "the row has a preview icon"
- ✔ a.mp3: the row offers Download and Delete → "a.mp3"
- ✔ a.mp4: the Type column says "MP4 Video" → "MP4 Video"
- ✘ a.mp4: no preview icon in the row `[D15]` → "the row has a preview icon"
- ✔ a.mp4: the row offers Download and Delete → "a.mp4"
- ✔ a.pptx: the Type column says "PowerPoint" → "PowerPoint"
- ✘ a.pptx: no preview icon in the row `[D15]` → "the row has a preview icon"
- ✔ a.pptx: the row offers Download and Delete → "a.pptx"
- ✔ a.pdf: the Type column says "PDF Document" → "PDF Document"
- ✔ a.pdf: the new app opens a paged viewer → "viewer"

![UJ-ARTIFACT-021-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-8.png)

## Step 9 ✘ An empty file opens; files over 2 MB are not previewed, except a Word document

- ✔ the empty file opens without an error → "e.md"
- ✔ big.txt: the Type column says "Text" → "Text"
- ✘ big.txt: a file over 2 MB has no preview icon `[D15]` → "the row has a preview icon"
- ✔ big.txt: the row offers Download and Delete → "big.txt"
- ✔ big.csv: the Type column says "CSV" → "CSV"
- ✘ big.csv: a file over 2 MB has no preview icon `[D15]` → "the row has a preview icon"
- ✔ big.csv: the row offers Download and Delete → "big.csv"
- ✔ big.md: the Type column says "Markdown" → "Markdown"
- ✘ big.md: a file over 2 MB has no preview icon `[D15]` → "the row has a preview icon"
- ✔ big.md: the row offers Download and Delete → "big.md"
- ✔ big.png: the Type column says "PNG Image" → "PNG Image"
- ✘ big.png: a file over 2 MB has no preview icon `[D15]` → "the row has a preview icon"
- ✔ big.png: the row offers Download and Delete → "big.png"
- ✔ big.pdf: the Type column says "PDF Document" → "PDF Document"
- ✘ big.pdf: a file over 2 MB has no preview icon `[D15]` → "the row has a preview icon"
- ✔ big.pdf: the row offers Download and Delete → "big.pdf"
- ✔ big.docx: the Type column says "Word Document" → "Word Document"
- ℹ big.docx observed → "{\"unavailable\":\"Preview unavailable\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"
- ✘ big.docx: a Word document over 2 MB still shows its text (the size limit does not apply) `[D16]` → "{\"unavailable\":\"Preview unavailable\",\"images\":0,\"canvas\":0,\"pdfIndicator\":false,\"columnHeaders\":0,\"diagram\":false,\"editor\":false,\"modes\":[],\"markers\":[]}"

![UJ-ARTIFACT-021-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-9.png)
![UJ-ARTIFACT-021-9-big.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-9-big.png)
![UJ-ARTIFACT-021-9-empty.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-021-9-empty.png)

