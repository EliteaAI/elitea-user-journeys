---
id: "UJ-ARTIFACT-021"
title: "Open every supported kind of file"
priority: "2"
area: "artifact"
feature: "artifacts"
round_journey: "J21"
spec: "specs/artifact/journeys/UJ-ARTIFACT-021-file-types.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "TMS 1857, 1858, 1861, 1862, 1863"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-021 — Open every supported kind of file

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Open every supported kind of file: how each file type is listed, previewed (rendered, table, diagram, picture, text, code, Word) or has no preview |
| Old app path | file row preview icon; Preview/Raw, Table/Raw, Diagram/Raw; editor |
| Old TMS / auto cases | TMS 1857, 1858, 1861, 1862, 1863 |
| NG app equivalent | same rows; Rendered/Code modes; a paged PDF viewer |
| Spec | [`UJ-ARTIFACT-021-file-types.js`](../../specs/artifact/journeys/UJ-ARTIFACT-021-file-types.js) · `./run.sh UJ-ARTIFACT-021` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-021 evidence](../../evidence/artifact/UJ-ARTIFACT-021.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

**Which files the platform previews.** The rules sit in the web code of both apps (v1 `EliteaUI/src/utils/filePreview.js`, v2 `apps/elitea-web/src/features/artifacts/lib/artifactParsers.ts`, a port of v1). A file kind is chosen by the extension (or by the file name for files without one):

| Kind | Extensions | What the preview shows (v1, the reference) |
|---|---|---|
| Markdown | `md`, `markdown` (and a file named `README`) | Rendered text with Preview / Raw |
| Table | `csv`, `tsv` | A table with Table / Raw |
| Diagram | `mmd`, `mermaid` | A drawn diagram with Diagram / Raw |
| MDX | `mdx` | Rendered text and JSX callouts with Preview / Raw (see J7) |
| HTML | `html`, `htm` | The page in a sandbox with Preview / Raw (see J6) |
| Image | `png`, `apng`, `jpg`, `jpeg`, `gif`, `webp`, `svg`, `bmp`, `ico`, `tiff`, `tif`, `avif` | The picture |
| Word | `docx`, `doc` | The text of the document |
| Text and code | `txt`, `json`, `jsonl`, `log`, `py`, `js`, `ts`, `jsx`, `tsx`, `java`, `c`, `cpp`, `cs`, `php`, `rb`, `go`, `rs`, `kt`, `swift`, `scala`, `sh`, `bash`, `ps1`, `css`, `scss`, `less`, `xml`, `yaml`, `yml`, `toml`, `ini`, `conf`, `env`, `sql`, `rst`, `tex`, `proto`, `diff`, `Dockerfile`, `Makefile` and about 100 more | The source in an editor |
| No preview | everything else: `pdf`, `xlsx`, `xls`, `pptx`, `zip`, `tar`, `mp3`, `mp4` …, and any file over 2 MB | No preview icon in the row; only Download and Delete |

The Type column of the table names each type ("Text", "Markdown", "PNG Image", "Python", "ZIP Archive", "Excel Spreadsheet", "Mermaid Diagram"…) in both apps; the map is shared (`fileTypes.js` / `fileTypeName.ts`).

Code check (2026-12-07): the list of previewable extensions is the same in both apps (v1 155, v2 156) except `mdx` (only v1; the preview of MDX is missing in v2, D3) and `doc`, `pdf` (only v2). The 43 file names without an extension (Dockerfile, Makefile, README, LICENSE…) are the same. In v1 the table of kinds maps `readme` to Markdown; v2 treats it as text (D17). v2 has a message for Word files, "Editing DOCX is not available in this release" (D16). v1 is the reference, so a difference of v2 is a defect to report even when the code shows it is a known gap of the release.

**Preconditions.** A project where the user may create and delete artifact buckets; English UI; Chrome. Test data: bucket `qa5-kinds-<run>` with 37 small files: `a.md`, `README`, `a.csv`, `a.tsv`, `a.mmd`, `a.txt`, `a.json`, `a.py`, `a.js`, `a.ts`, `a.java`, `a.go`, `a.sh`, `a.yaml`, `a.sql`, `a.log`, `a.css`, `a.toml`, `a.ini`, `Dockerfile`, `a.xml`, `a.html`, `a.png`, `a.gif`, `a.jpg`, `a.webp`, `a.bmp`, `a.svg`, `a.pdf`, `a.docx`, `a.xlsx`, `a.zip`, `a.mp3`, `a.mp4`, `a.pptx`, `e.md` (empty) and `big.txt` (about 2.2 MB). Created over the API before the steps (not a user step); the bucket is deleted afterwards.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Search the file in the bucket and open `a.md`, then `README` with the preview icon | A rendered view with two modes (Preview / Raw) | both rendered |
| 2 | Open `a.csv` and `a.tsv` | A table with the header and the row `apple` | tables with Table / Raw |
| 3 | Open `a.mmd` | A drawn diagram | Diagram / Raw |
| 4 | Open each text and code file (16 types) | The source in an editor | all in an editor |
| 5 | Open `a.html` | A rendered page with two modes | Preview / Raw |
| 6 | Open `a.png`, `a.gif`, `a.jpg`, `a.webp`, `a.bmp`, `a.svg` | The picture | an image for each |
| 7 | Open `a.docx` | The text of the document (`QA5 docx marker`) | the text is shown |
| 8 | Look at the rows of `a.pdf`, `a.xlsx`, `a.zip`, `a.mp3`, `a.mp4`, `a.pptx` | No preview icon; only Download and Delete | no preview icon in any row |
| 9 | Open `e.md`; look at the row of `big.txt` | The empty file opens without an error; `big.txt` has no preview icon | as expected |

Differences in the new app (not part of the expected result): the Type column and the editor views match. **D17 (Low):** a file named `README` opens as code. **D4:** Mermaid Rendered shows only the source. **D16:** `a.docx` opens as "Preview unavailable" (the v2 code shows "Editing DOCX is not available in this release", a known gap; v1 shows the text, so it stays a defect). **D15:** the rows of xlsx, zip, mp3, mp4, pptx and of a file over 2 MB show a preview icon that opens "Preview unavailable". **D7:** the demo gateway answers 403 to `a.html`, `a.xml` and `a.svg` (tags in the body), so these three cannot be uploaded and are not checked there (HTML is also in J6). `a.pdf` has a paged viewer in the new app (a capability v1 does not have, checked only as "viewer opens"). MDX is covered by J7.
