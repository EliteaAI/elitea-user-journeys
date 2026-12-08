> Published 2026-12-02 by dzianisslava. `evidence/…` and `old/…` below are the round's local files: the latest run of each journey is in [`evidence/artifact/`](../../evidence/artifact/) (one page per journey ID, screenshots inline), the files themselves in the Release `evidence-artifact`.

# artifacts — top-5 user journeys on demo.elitea.ai (2026-12-02)

Scope: does the new platform (elitea-ng/elitea-platform, https://demo.elitea.ai, project 35, the project's default chat model) deliver the business value of the
old ELITEA artifacts feature (dev.elitea.ai build 2.0.8)? Journeys and sources: `JOURNEYS.md`, `FEATURE.md`, `SOURCES.md`.
Fixtures were created over the API; **every verdict below was observed in the UI** and comes from a recorded run of the
journey's repro spec (`specs/jN-*.js`: video, a screenshot per step and a JSON result in `evidence/`).
Fixtures carry a unique marker line (`Ref: ART-<run>` / `Seal: ART-<run>`) so the UI result proves which content the product used.

QA: dzianisslava · started 2026-12-02 · Build: demo.elitea.ai (version not shown in the UI)
Filed: not yet (D1-D11, pending triage)

## Verdicts

| # | Journey | Verdict | Business value delivered? | Run |
|---|---|---|---|---|
| J1 | Create a bucket and get files into it (UJ-ARTIFACT-001) | **PASS** | Yes: invalid names are blocked, duplicates refused, one/many files and nested folders upload, the duplicate dialog's Replace overwrites. | `12021608` · `evidence/j1-PASS.webm` |
| J2 | Preview and edit a file in place (UJ-ARTIFACT-002) | **PASS** | Yes: Rendered/Code, edit + Save, Discard, unsaved-close warning, and Open in canvas saves back to the same file. | `12021609` · `evidence/j2-PASS.webm` |
| J3 | Organise and take files out (UJ-ARTIFACT-003) | **PASS** | Yes: pin (survives reload), folder navigation, rename (taken name refused), ZIP download, delete file and folder. | `12021610` · `evidence/j3-PASS.webm` |
| J4 | Agent writes files, user downloads them (UJ-ARTIFACT-004) | **PASS** | Yes: the agent creates a root and a `reports/` file, both listed, previewable and zippable. No approval prompt appears (the old app asked for each `create_file`). | `12021612` · `evidence/j4-PASS.webm` |
| J5 | Use bucket content in chat (UJ-ARTIFACT-005) | **PASS** | Yes: the agent quotes a stored file and an attached file; the attachment sits in `chat-attachments/<conversation uuid>/`. | `12021613` · `evidence/j5-PASS.webm` |
| J6 | Run an HTML mini-app safely (UJ-ARTIFACT-006) | **PARTIAL** | The agent writes the file and it is listed, but HTML has no rendered Preview in the new app (D1), so JS execution and the sandbox cannot be used or tested; on demo saving HTML also fails behind a WAF (D2). | `12021717` · `evidence/j6-KNOWN.webm` |
| J7 | Open files of different kinds (UJ-ARTIFACT-007) | **PARTIAL** | CSV/TSV tables, JSON, images, a paged PDF viewer (new), empty files all work; MDX cannot be previewed (D3) and the Mermaid Rendered tab shows only the source (D4; the diagram exists in Open in canvas). | `12021732` · `evidence/j7-KNOWN.webm` |
| J8 | Agent maintains a file (UJ-ARTIFACT-008) | **PASS** | Yes: append, replace, an accurate failed-edit message and delete all work, each checked in the file preview; no Authorize prompt even for `delete_file` (the old app asked). | `12030901` · `evidence/j8-PASS.webm` |
| J9 | Pipeline with an Artifact node writes a file (UJ-ARTIFACT-009) | **KNOWN (D5)** | No: a pipeline's `toolkit` node refuses to run even though the Artifact toolkit is genuinely attached (shown in both the Flow node and the Tools panel) — the chat reply is an attachment error, not a file. The same `create_file` call works from an agent (J4, J8). | `12031104` · `evidence/j9-KNOWN.webm` |
| J10 | Find and open things fast in a big bucket (UJ-ARTIFACT-010) | **PASS** | Yes: 10 rows per page with a correct pager, page sizes 10/25/50/100, search in a bucket and in the bucket list, empty states, and `?bucket=&folder=&file=` links (the old app ignores them). | `12031152` · `evidence/j10-PASS.webm` |
| J11 | Keep storage tidy with retention (UJ-ARTIFACT-011) | **PASS** | Yes: retention in days at create and in Edit, validation (0 refused), Cancel keeps the old value, Bucket info shows the policy ("No expiration" when empty), a pinned bucket stays pinned after an edit. | `12031227` · `evidence/j11-PASS.webm` |
| J12 | Upload hygiene (UJ-ARTIFACT-012) | **PARTIAL** | Forbidden names and bad folder paths are refused with clear messages, depth limit 10 works, existing folders are not duplicated; but files named with `@ + & = ,` or a space plus parentheses upload and then cannot be opened (D6; the old app opens them). | `12031305` · `evidence/j12-KNOWN.webm` |
| J13 | An agent reads an image and big files (UJ-ARTIFACT-013) | **PARTIAL** | The 80k-character file is read in full and the 300k one reports the size limit, as in the old app (old app also reads an uploaded PNG in the chat); but a PNG cannot be uploaded at all (the demo answers 403, D7) so reading an image is not checkable, and a line range on the big file still returns `content_too_large` (D8; the old app returns the slice). | `12031357` · `evidence/j13-KNOWN.webm` |
| J14 | Chat output becomes an artifact (UJ-ARTIFACT-014) | **PARTIAL** | The agent creates the file and it lands in the bucket, and the file can be edited and saved from the Artifacts page; but the chat shows no file item for it, so there is no View/Edit to open it in the canvas from the chat (D9; the old app has it). | `12031635` · `evidence/j14-KNOWN.webm` |
| J15 | Agent works with files through the other Artifact tools (UJ-ARTIFACT-015) | **PARTIAL** | Search with context, file metadata and editing an empty file behave as in the old app; but the agent cannot create a bucket (D10) and deleting a file that does not exist is reported as a success (D11). | `12041130` · `evidence/j15-KNOWN.webm` |
| J16 | Send a stored file to Confluence (UJ-ARTIFACT-016) | **PASS** | Yes: the agent attaches a bucket file to a Confluence page and the page lists it as an attachment (confirmed by a separate read-only call); same message as in the old app. | `12041226` · screenshots only (video withheld) |
| J18 | Resolve upload conflicts (UJ-ARTIFACT-018) | **KNOWN (D12)** | Mostly: Cancel, Skip and Keep both work as in the old app; the "Files already exist" dialog has no close (X) button. | `12071144` |
| J19 | Take files out and delete them (UJ-ARTIFACT-019) | **KNOWN (D13, D14)** | Mostly: single and ZIP download, delete of a file, selected files, a folder and from the editor work; the editor has no Copy Content and the row delete dialog does not name the file. | `12071413` |
| J21 | Open every supported kind of file (UJ-ARTIFACT-021) | **KNOWN (D4, D7, D15, D16, D17)** | Mostly: markdown, tables, text and code, images and the Type column behave as in the old app; Mermaid, Word, README and the rows of types without a preview differ; HTML, XML and SVG cannot be uploaded on demo. | `12071754` |
| J20 | Create an Artifact toolkit in the UI (UJ-ARTIFACT-020) | **PASS** | Yes: the type chooser, the form, saving, the test panel with List files and Cancel work as in the old app (the TMS claim that saving creates the bucket holds in neither app). | `12071650` |

## Evidence per journey

**J1.** spec `specs/j1-bucket-upload.js`, run `12021608` → PASS, video `evidence/j1-PASS.webm`, result `evidence/j1.json`
- Step 1 → the Create bucket button is disabled for `1bad` and `qa5_bad` (`evidence/j1-1-invalid.png`).
- Step 3 → "a bucket with this name already exists in the project" (`evidence/j1-3-duplicate.png`).
- Step 6 → "Files already exist" dialog with Cancel / Skip duplicates / Keep both / Replace (`evidence/j1-6-duplicate-dialog.png`).
- Step 7 → one `qa5-a.txt` row, preview shows the replaced content (`evidence/j1-7-preview.png`).
- Attempts: 2 (try 1 FAIL: my step-7 locators counted the sidebar tree and expected a Size column that is not in the table; fixed).

**J2.** spec `specs/j2-preview-edit.js`, run `12021609` → PASS, video `evidence/j2-PASS.webm`
- Step 1 → Markdown rendered, Rendered pressed, Save and Discard disabled (`evidence/j2-1.png`).
- Step 4 → closing with an unsaved edit shows "Discard unsaved changes? Your edits to qa5-note.md will be lost." (Keep editing / Discard) (`evidence/j2-4-close-warning.png`).
- Step 5 → Open in canvas, edit, Save to artifacts writes the same file (`evidence/j2-5.png`).
- Attempts: 2 (try 1 FAIL: the second edit after Discard was not typed, so no warning was due; checked by hand that a real unsaved edit shows the dialog; spec now asserts Save is enabled first).

**J3.** spec `specs/j3-organise-export.js`, run `12021610` → PASS, video `evidence/j3-PASS.webm`
- Step 1 → `Unpin <bucket>` offered and the bucket first in the list (`evidence/j3-1-pinned.png`).
- Step 4 → "A file with that name already exists." and the file untouched (`evidence/j3-4-taken.png`).
- Step 5 → a `.zip` download (`evidence/j3-5-zip.png`).
- Attempts: 2 (try 1 FAIL: a role locator cannot see the table while the rename dialog is open; fixed with a text locator).

**J4.** spec `specs/j4-toolkit-writes.js`, run `12021612` → PASS, video `evidence/j4-PASS.webm`
- Step 1 → the agent replies Done with no approval prompt (`evidence/j4-1-reply.png`).
- Step 2 → `QA5-r1.txt` at the root and `reports/QA5-r2.txt` (`evidence/j4-2-reports.png`).
- Attempts: 1.

**J5.** spec `specs/j5-chat-reads.js`, run `12021613` → PASS, video `evidence/j5-PASS.webm`
- Step 1 → reply quotes `Seal: ART-<run>` (`evidence/j5-1-reply.png`); step 2 → the attached file's Seal line is quoted (`evidence/j5-2-reply.png`); step 3 → folder named by the conversation uuid holds `qa5-d.txt` (`evidence/j5-3-attachments.png`).
- Attempts: 5 (try 1–3 FAIL, spec locators only: no file input before the "plus menu" opens, bucket is `chat-attachments`, folder rows have no Size cell; then rewritten to find the conversation's own folder by uuid; final runs PASS).

**J9.** spec `specs/j9-pipeline-writes.js`, run `12031104` → KNOWN (D5), video `evidence/j9-KNOWN.webm`
- Step 0 → bucket, Artifact toolkit and pipeline created and attached (API); step 1 → the Flow node's Toolkit field and the Tools panel both already show the toolkit attached (`evidence/j9-1-attached.png`).
- Step 2 → the chat reply is *"Node \"WriteFile\" uses the … toolkit, which is not attached to this pipeline…"* (`evidence/j9-2-reply.png`) — tagged D5; step 3 skipped (no file to check).
- Attempts: 2 (try 1 FAIL: a leftover `beforeunload` dialog from earlier manual exploration blocked navigation; dismissed, reran clean). D5 also reproduced twice manually before the spec existed (4/4 total).

**J10.** spec `specs/j10-find-fast.js`, run `12031152` → PASS, video `evidence/j10-PASS.webm`, result `evidence/j10.json`
- Step 1 → "1 - 10 of 13" with 10 rows (`evidence/j10-1.png`); step 2 → "11 - 13 of 13" (`evidence/j10-2-page2.png`); step 3 → 25 rows per page shows all 13 (`evidence/j10-3-25rows.png`).
- Step 4 → search `f1` leaves 3 rows (`evidence/j10-4-search.png`); step 5 → bucket list narrows and says "No buckets found" (`evidence/j10-5-bucket-search.png`).
- Step 7 → folder link lists `d1.txt` and `d2.txt`, file link opens the preview, missing bucket says "Bucket not found" (`evidence/j10-7-folder-link.png`, `evidence/j10-7-file-link.png`).
- Attempts: 1.

**J11.** spec `specs/j11-retention.js`, run `12031227` → PASS, video `evidence/j11-PASS.webm`, result `evidence/j11.json`
- Step 1 → Bucket info "Retention Policy: 10 days" (`evidence/j11-1.png`); step 2 → "Retention must be greater than 0." and Save disabled (`evidence/j11-2.png`).
- Step 4 → 20 days after Save (`evidence/j11-4.png`); step 5 → 7 days from the create form; step 6 → "No expiration" when empty (`evidence/j11-6.png`).
- Step 7 → the pinned bucket stays pinned and shows 30 days (`evidence/j11-7.png`).
- Attempts: 1 (second run only to record the video after ffmpeg was installed).

**J12.** spec `specs/j12-upload-hygiene.js`, run `12031305` → KNOWN (D6), video `evidence/j12-KNOWN.webm`
- Step 1 → `test#.txt`, `~test.txt`, `tes..t.txt` refused with a message that names the character (`evidence/j12-1-refused.png`); step 2 → the folder-path rules (`evidence/j12-2.png`).
- Step 4 → `report (final).txt` and `ts uplo@ad @!.txt` say "Failed to load file content" (`evidence/j12-4-failed.png`), D6.
- Steps 5–6 → no duplicate `docs` folder; a 10 level path uploads.
- Attempts: 1.

**J13.** spec `specs/j13-agent-reads-media.js`, run `12031357` → KNOWN (D7, D8), video `evidence/j13-KNOWN.webm`
- Step 1 → the PNG upload through the dialog answers 403, so the agent says the file does not exist (`evidence/j13-1.png`), D7.
- Step 2 → the last line of the 80k file is quoted (`evidence/j13-2.png`); step 3 → the 300k file reports a size limit and the last line is not returned (`evidence/j13-3.png`).
- Step 4 → "content_too_large … above the 200,000-character limit" for `start_line 1 / end_line 3` (`evidence/j13-4.png`), D8.
- Attempts: 4 (the first runs only tried other PNG sizes before the cause was found).

**J14.** spec `specs/j14-chat-output.js`, run `12031635` → KNOWN (D9), video `evidence/j14-KNOWN.webm`
- Step 1 → "Created qa5-note.md" and the file is in the bucket with its marker (`evidence/j14-1.png`).
- Steps 2–3 → no file item under the reply and no View/Edit action (`evidence/j14-2.png`, `evidence/j14-3.png`), D9.
- Step 4 → the file is edited and saved from the Artifacts page and holds both lines (`evidence/j14-4.png`).
- Attempts: 4 (a markdown file opens in Rendered mode, the spec had to switch to Code first).

**J15.** spec `specs/j15-agent-tools.js`, run `12041130` → KNOWN (D10, D11), video `evidence/j15-KNOWN.webm`
- Step 1 → the match and two lines before and after (`evidence/j15-1.png`); step 2 → size in bytes and a text type (`evidence/j15-2.png`); step 5 → nothing changed, file still empty (`evidence/j15-5.png`).
- Step 3 → "this runtime has no access to the platform's bucket API", no bucket created (`evidence/j15-3.png`), D10.
- Step 4 → `File "qa5-ghost.txt" deleted successfully.` for a file that never existed (`evidence/j15-4.png`), D11.
- Attempts: 3 (the first run read the reply before the platform's automatic continuation ended).

**J16.** spec `specs/j16-confluence-attach.js`, run `12041226` → PASS, screenshots `evidence/j16-*.png` (the video shows a personal page link and is withheld)
- Step 1 → "File '…txt' uploaded and added to page … as file." (`evidence/j16-1.png`); step 2 → the file name is listed (`evidence/j16-2.png`).
- Separate read-only check of the page's attachments: name, 35 bytes, marker text, created by the QA user.
- Attempts: 1. The attachment stays on the Confluence page after the run (no delete tool): one file per run, removed by hand.

## Defects / quality findings

Eleven defects from J6, J7, J9, J12, J13, J14 and J15 (J1–J5, J8, J10, J11, J16: no defects).

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| D1 | **Medium** | **HTML files cannot be previewed or run in the new Artifacts.** The old app rendered an `.html` file in a sandboxed iframe (`sandbox="allow-scripts"`) and ran its JavaScript (probes: JS ran, `fetch`/external script/parent blocked, form inert); the new app opens `.html` in the code editor only (no Rendered/Preview, same in Open in canvas). Reproduces 4/4 runs. Cause in code: `features/artifacts/ui/ArtifactPreviewContent.tsx:123-129` renders only markdown, csv/tsv and mermaid; no `iframe`/`srcDoc` outside `PdfPreview.tsx`. Docs: new docs list code, Markdown, MDX, CSV/TSV, Mermaid, images, DOCX; HTML is not mentioned and has no parity item. Impact: the "AI makes an HTML mini-app, open it" flow (old TMS ELITEA-3145…3182, 3181) is gone; workaround: download the file and open it locally. | `./run.sh 6` (step 2, check tagged D1); `evidence/j6-2.png`, `evidence/j6-KNOWN.webm`; old `old/j6-1-preview.png` |
| D2 | Low | **Saving an edited HTML file fails with only "Failed to save file."** while the upload dialog explains "blocked before it reached Elitea (HTTP 403 from a proxy)". On demo a Cloudflare WAF refuses every request body with HTML tags (HTML upload, `.txt` with tags, editor save); the editor does not say why. Reproduces 4/4. | `./run.sh 6` (step 5, check tagged D2); `evidence/j6-5.png`; `notes/new-j6-ui-upload.png` |
| D3 | **Medium** | **A `.mdx` file cannot be previewed in the new Artifacts**: it shows "Preview unavailable — This file type cannot be previewed. Download file". The old app rendered MDX (heading, bold, a `<Note>` as an info callout, `import` line hidden); the new docs list MDX among the types that render; the code has no `mdx` kind (`features/artifacts/lib/artifactParsers.ts`). Reproduces 3/3. Impact: old TMS MDX cases (ELITEA-3870…3876) cannot pass; workaround: download. | `./run.sh 7` (step 4, check tagged D3); `evidence/j7-4.png`; old `old/j7-a_mdx.png` |
| D4 | Low | **The Mermaid "Rendered" tab shows only the source**: "Live Mermaid rendering is not enabled. The diagram definition is shown below." (`ArtifactPreviewContent.tsx:129-138`). The old app drew the diagram; in the new app the diagram appears only after Open in canvas. The docs say Mermaid renders. Reproduces 3/3. | `./run.sh 7` (step 3, check tagged D4); `evidence/j7-3-rendered.png`, `evidence/j7-3-canvas.png`; old `old/j7-a_mmd-wait.png` |
| D5 | **Medium** | **A pipeline's `toolkit` node refuses to run an attached Artifact toolkit, reporting it as not attached.** The toolkit genuinely is attached: `GET /elitea_core/application/prompt_lib/{pid}/{id}` lists it under `version_details.tools`; the Flow editor's own Toolkit dropdown on the node resolves and pre-selects it (it would not be a valid option otherwise); the editor's Tools panel lists it with a working delete icon. Chatting with the pipeline (the only way to trigger an unattended pipeline from the UI) answers *"Node \"WriteFile\" uses the \"<toolkit>\" toolkit, which is not attached to this pipeline. Attach \"<toolkit>\" under Tools → Toolkit, then run the pipeline again"* — i.e. it tells the user to do exactly what is already done. Reproduces 4/4 (2 manual runs, 2 spec runs). Pipeline execution is not part of this workspace's cloned repos (`elitea_core`, `elitea-sdk`), so no code line is cited; by elimination (identical attach call works for agents — J4, J8) the desync is specific to how the pipeline *execution* engine resolves `toolkit_name`, not to the attach API or the editor. Impact: a pipeline cannot use the Artifact toolkit at all in this build — the only documented workaround is to delegate the file-writing step to an agent instead of doing it directly in the pipeline. | `./run.sh 9` (step 2, check tagged D5); `evidence/j9-2-reply.png`, `evidence/j9-KNOWN.webm` |
| D6 | **Medium** | **Files whose name contains `@`, `+`, `&`, `=` or `,` (or a space together with parentheses) upload but cannot be opened.** The preview and editor show "Failed to load file content"; `GET /artifacts/objects/{pid}/{bucket}/<name>` answers 404 for `at%40x.txt`, `pl%2Bus.txt`, `am%26p.txt`, `eq%3D1.txt`, `cm%2Ca.txt` and `report%20(final).txt`, but 200 for the same key written with the literal character or fully percent-encoded (`report%20%28final%29.txt`). The UI encodes with `encodeURIComponent` (`shared/api/artifacts.ts:48`), so the fault is in how the server or gateway decodes the path. The old app opens all of these names; TMS ELITEA-0293 expects them to open. Reproduces 3/3 (spec run, API-seeded files, manual probe). Impact: a user can upload a report named `report (final).txt` and then not read or edit it; workaround: rename it. | `./run.sh 12` (step 4, checks tagged D6); `evidence/j12-4-failed.png`; old `old/j14-0-list.png` |
| D7 | **High** | **A real PNG cannot be uploaded.** The demo answers 403 with an HTML page to every PNG from about 700 bytes up, in the UI upload dialog and in a plain request: a blank 420×90 PNG (1,181 B), an 82 KB screenshot and text images from 100×20 up were refused, while a 265-byte PNG and 3,000 zero bytes went through; 1,000–3,000 bytes of other content were refused whatever the name or content type. The old app takes the same file (200). Looks like the gateway rule that already refuses HTML bodies (D2). Impact: a user cannot keep a picture in a bucket, and agents cannot read images from it. | `./run.sh 13` (step 1); `evidence/j13-1.png` |
| D8 | **Medium** | **`read_file` with `start_line`/`end_line` on a file over 200,000 characters still returns `content_too_large`.** The 300k-character file answers with the size limit even for lines 1–3 (two runs; parameter names taken from the toolkit schema), although the message itself suggests a line range. The old app returns the requested slice. TMS ELITEA-0351 expects it. Impact: a big log or data file cannot be read at all through an agent; workaround: split the file. | `./run.sh 13` (step 4); `evidence/j13-4.png` |
| D9 | **Medium** | **A file an agent creates in chat gets no file item and no View/Edit.** The agent creates `qa5-note.md` (reply "Created qa5-note.md", file in the bucket) but the chat shows no file card and no View/Edit or Open in canvas action (3 runs; also after a reload). The reply menu's "Open as document" opens only the reply text, not the bucket file. The old app shows an item that opens the file in the canvas (Preview/Raw, Save) and saves back into the bucket. The web code has the card (`NormalAttachment.tsx`), but the team's e2e notes the server stores no attachment rows, so the card never gets data. TMS ELITEA-2709 and 3861 expect it. Impact: after the agent writes a document the user must go to Artifacts and find it by name. | `./run.sh 14` (steps 2–3); `evidence/j14-2.png`; old `old/j14-2-main-chat.png`, `old/j14-4-canvas.png` |
| D10 | **Medium** | **An agent cannot create a bucket with `create_new_bucket`.** In an ordinary chat the tool answers "Could not create the bucket: this runtime has no access to the platform's bucket API (a desktop or pipeline run without it). Nothing was created; ask the user to create the bucket in the product." (3 runs, the bucket list stays unchanged). The old app creates the bucket and answers `{"message": "Created", "name": …}`. TMS ELITEA-1430 (ART01) expects a created bucket. Impact: an agent cannot set up its own storage; the user must create buckets in the UI. | `./run.sh 15` (step 3); `evidence/j15-3.png`; old `old/j15-3-bucket.png` |
| D11 | **Medium** | **`delete_file` on a file that does not exist reports success.** `File "qa5-ghost.txt" deleted successfully.` for a file that never existed (3 runs); the old app answers with a tool error. TMS ELITEA-1413 (ART17) expects a proper error. Impact: an agent tells the user a file was deleted when nothing happened, so a wrong name or a wrong bucket goes unnoticed. | `./run.sh 15` (step 4); `evidence/j15-4.png`; old `old/j15-4-ghost.png` |

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| Q1 | Info | **The Sensitive Action approval on `create_file` is gone in the new app.** The old app stopped `create_file` and `delete_file` at "Sensitive Action Authorization Required" (Authorize / Block; `append_data` and `edit_file` were not gated); the new app writes and deletes straight away (J4 and J8, 0 prompts). Neither set of docs mentions it. If the gate was meant to stay, this is a security regression; if it was dropped on purpose, say so in the docs. | `old/j4-2-approval.png`; `evidence/j4-1-reply.png`; `./run.sh 4` |
| Q2 | Info | **Docs drift: chat attachments are stored in `chat-attachments`, not `attachments`.** New docs say `attachments`; the new app opens `chat-attachments` (folder per conversation uuid) and `attachments` shows "Bucket not found". | `evidence/j5-3-attachments.png` |
| Q3 | Info | **Docs drift: retention.** New docs say a bucket has no retention at creation; the create form has an optional "Retention (days)". | `notes/new-j1-1.png` |
| Q4 | Info | **The file table hides the Size column at ~1200 px width** (visible at 2000 px). Old app always showed it. | `evidence/j1-7.png` (hidden) vs `evidence/j2-4-close-warning.png` (shown) |
| Q5 | Info | **`Save As Version` on a pipeline answered HTTP 500 once** during manual investigation of D5 (`PUT /elitea_core/versions/prompt_lib/{pid}/{id}`); not reproduced by the spec (which never calls it) and not pursued further — noted here so it isn't lost. | manual testing only, 2026-12-03 |
| Q6 | Info | **A search with no match says "No files in this bucket"** (new and old app alike). It reads as an empty bucket; "No results for …" would tell the user to change the search. | `./run.sh 10` (step 4); `evidence/j10-4.png` |
| Q7 | Info | **Parity improvement: deep links and named paging arrows.** The new app opens `?bucket=&folder=&file=` links (folder listing, file preview, "Bucket not found"); the old app drops the query and shows the plain page. The new paging arrows are named "Go to previous/next page"; the old ones have no accessible name. | `evidence/j10-7-folder-link.png`; old `old/j10-1-many.png` |
| Q8 | Info | **Retention changed from unit + value to whole days.** The old form took Days/Weeks/Months/Years plus a value (default 1 year); the new form takes days only and an empty value means no expiration. After Cancel in the Edit form the selection moved to another bucket once in a manual probe. | `evidence/j11-2.png`; old `old/j13-2-edit.png` |
| Q9 | Info | **Forbidden-name message is shorter than before.** The old UI code says "Filenames cannot contain \"#\". Please rename your file and try again."; the new toast stops after the character, and a name with several problems (`test#~..combo.txt`) names only one of them. A trailing slash in the folder path is accepted (dropped) in both apps although TMS 0315 expects it to be refused. | `evidence/j12-1-refused.png` |
| Q10 | Info | **The Confluence credential's "Test connection" is refused for the corporate Confluence host although the tools work.** The red message says the host is refused by the egress policy of the toolkit connection check (`ELITEA_TOOLKIT_CHECK_ALLOWLIST` of `elitea-main`); saving works and `get_page_attachments` and `add_file_to_page` reach the host from an agent (J16). A user sees a red error for a credential that works. | J16 notes; credential form screenshot (not published) |
| Q11 | Info | **Part of the Confluence toolkit is not served in the toolkit's inline test.** `create_page`, `search_pages`, `get_page_id_by_title` and `execute_generic_confluence` answer "The toolkit family is not supported", `read_page_by_id` answered a gateway time-out (504) and `add_file_to_page` is refused as data-changing; `get_page_attachments` works. Unclear which of these an agent can use. | API probes of `POST /elitea_core/test_tool/prompt_lib/{pid}/{toolkit}` |


Severity: High = a journey's core value is blocked with no workaround · Medium = value reachable only by a workaround or
a documented rule is not enforced · Low = friction, cosmetic, recoverable · a11y · Info = observation, no change asked.

## Repro

Each journey replays with `./run.sh N` from this folder (log in to the `PW_SESSION` browser session first; another
env: `RUN_BASE=… RUN_PID=… RUN_SESSION=…`). How to re-run and read the result: `specs/README.md`. Verdicts: PASS ·
KNOWN (only defect-tagged checks failed: `known Dn: reproduced`) · FAIL · ENV · LOGIN.

| N | Spec | Steps | Needs in the project | Known defects asserted | Last run |
|---|---|---|---|---|---|
| 1 | `specs/j1-bucket-upload.js` | 0–7 | create/delete bucket permission | none | `12021608` PASS |
| 2 | `specs/j2-preview-edit.js` | 0–5 | as J1 + canvas feature | none | `12021609` PASS |
| 3 | `specs/j3-organise-export.js` | 0–6 | as J1 | none | `12021610` PASS |
| 4 | `specs/j4-toolkit-writes.js` | 0–4 | as J1 + toolkit/agent create + tool-calling default model | none | `12021612` PASS |
| 5 | `specs/j5-chat-reads.js` | 0–3 | as J4 + chat attachments | none | `12021632` PASS |
| 8 | `specs/j8-agent-keeps-file.js` | 0–4 | as J4 | none | `12030901` PASS |
| 7 | `specs/j7-preview-types.js` | 0–8 | as J1 (no HTML/SVG fixtures: WAF) | D3 (step 4), D4 (step 3) | `12021732` KNOWN |
| 6 | `specs/j6-html-sandbox.js` | 0–5 | as J4 | D1 (step 2), D2 (step 5) | `12021717` KNOWN |
| 9 | `specs/j9-pipeline-writes.js` | 0–3 | create buckets, toolkits and pipelines (no chat model needed) | D5 (step 2) | `12031104` KNOWN |
| 10 | `specs/j10-find-fast.js` | 0–7 | as J1 (no model, no second user) | none | `12031152` PASS |
| 11 | `specs/j11-retention.js` | 0–7 | as J1 (create, edit and pin buckets; no model, no second user) | none | `12031227` PASS |
| 12 | `specs/j12-upload-hygiene.js` | 0–6 | as J1 (no model, no second user) | D6 (step 4) | `12031305` KNOWN |
| 13 | `specs/j13-agent-reads-media.js` | 0–4 | as J4 (toolkit and agent; a model that calls tools) | D7 (step 1), D8 (step 4) | `12031357` KNOWN |
| 14 | `specs/j14-chat-output.js` | 0–4 | as J4 (toolkit and agent; a model that calls tools) | D9 (steps 2–3) | `12031635` KNOWN |
| 15 | `specs/j15-agent-tools.js` | 0–5 | as J4 (toolkit and agent; a model that calls tools) | D10 (step 3), D11 (step 4) | `12041130` KNOWN |
| 16 | `specs/j16-confluence-attach.js` | 0–2 | as J4 plus a saved Confluence credential and a page you may attach files to (`RUN_CONF_PAGE`, `RUN_CONF_SPACE`, `RUN_CONF_CRED`) | none | `12041226` PASS |

**J6.** spec `specs/j6-html-sandbox.js`, run `12021717` → KNOWN, video `evidence/j6-KNOWN.webm`
- Step 1 → the agent creates `qa5-app.html` from a prompt without tags (`evidence/j6-1.png`).
- Step 2 → code editor only, no Rendered/Preview (`evidence/j6-2.png`), D1; steps 3–4 skipped while D1 reproduces.
- Step 5 → edit then Save → "Failed to save file." (`evidence/j6-5.png`), D2.
- Attempts: 7 (HTML upload was refused by the WAF so the fixture became agent-written; later tries were my selector and flow fixes).

**J8.** spec `specs/j8-agent-keeps-file.js`, run `12030901` → PASS, video `evidence/j8-PASS.webm`
- Step 1–2 → the file preview shows the added line and `Status: final` (`evidence/j8-1.png`, `evidence/j8-2.png`).
- Step 3 → *No edits were applied to qa5-notes.txt. Normalized OLD block not found …* (`evidence/j8-3.png`), identical to the old app.
- Step 4 → the file disappears from the bucket list, 0 approval prompts (`evidence/j8-4.png`).
- Attempts: 1.

**J9.** spec `specs/j9-pipeline-writes.js`, run `12031104` → KNOWN, video `evidence/j9-KNOWN.webm`
- Step 0–1 → bucket, toolkit and pipeline created and attached; the Flow node's Toolkit field and the Tools panel both show the toolkit attached (`evidence/j9-1-attached.png`).
- Step 2 → the pipeline refuses to run, D5 (`evidence/j9-2-reply.png`); step 3 skipped (no file was written).
- Attempts: 2 (try 1 FAIL: a leftover `beforeunload` dialog, unrelated to the defect, blocked navigation; dismissed, reran clean).

## Parity differences (by design / docs, not defects)

- Name validation: old app keeps Save enabled and shows the error after the click; the new app disables the button (matches the old docs).
- Duplicate dialog: old "Resolve duplicates" (Cancel/Skip/Replace/Keep both) → new "Files already exist" (Cancel/Skip duplicates/Keep both/Replace), reached after "Choose upload folder".
- Unsaved edits: old "Warning … Confirm" → new "Discard unsaved changes? Keep editing / Discard"; Preview/Raw tabs became Rendered/Code; Open in canvas is new.
- Rename dialog: both keep the extension apart; the new one shows the message inside the dialog, the old one as a toast.
- Docs drift: Q2, Q3 above.

## Corrected along the way

- J1 step 1: expected "inline validation error" → "button disabled, no error text" (observed in the new app).
- J3 step 3: "collapse the bucket tree" → "open docs, then sub" (the collapse cases were not walked).
- J5 step 3: bucket `attachments` → `chat-attachments`.

## Test data left

- https://demo.elitea.ai project 35: none (every spec deletes its bucket, toolkit, agent/pipeline and chat; leftovers of crashed runs were removed by exact id).
- https://dev.elitea.ai project 827: none (old-walk buckets, agent, toolkit, chat and the attachment were deleted by exact id).

Filed: not yet (D1-D11, pending triage).

## Skill feedback

| # | Skill / step | What happened | Cost | Type | Change → file | Status |
|---|---|---|---|---|---|---|
| F1 | journeys §3 | Old UI shows "Could not load your projects." after every `goto`; Retry alone does not fix it | ~8 calls | gotcha | after `goto`, click the sidebar Artifacts link first, then Retry → `_shared/references/old-app-exploration.md` | applied |
| F2 | journeys §3 | `./opw press` hung the session for 60 s in the old Raw editor; `click` + `type` worked | 2 calls | gotcha | avoid `press` chords in the old editor; wrap `./opw` in `timeout 30` → `_shared/references/ui-gotchas.md` | open |
| F3 | investigate §0 | `EliteaSkills` lives at github.com/bermudas/EliteaSkills, not in EliteaAI; docs/TMS/tests repos were not cloned | 4 calls | fact | add the clone commands → `_shared/references/sources-map.md` | applied |
| F4 | journeys §3 | Old agent with an Artifact toolkit: every `create_file` stops at an Authorize prompt; the model prefers `Attachments: list_files` over the toolkit unless the prompt names the toolkit | 6 calls | gotcha | document both; spec prompts name the toolkit → `_shared/references/old-app-exploration.md` | applied |
| F5 | journeys §2 | `build_agent_payload.py` fails with CERTIFICATE_VERIFY_FAILED on macOS and emits `temperature` with `reasoning_effort` (400) | 3 calls | tool | set `SSL_CERT_FILE` from certifi; drop `temperature` → EliteaSkills | open |
| F6 | verify §3 | A step screenshot is taken after the dialog was dismissed, so it misses the message (J1 step 3) | 1 call | rule | take the screenshot before dismissing → `_shared/harness/README.md` | open |
| F7 | publish | `publish.py` reads `AREA=artifact   # comment` from round.env with the comment included (invalid branch name); `init.sh` writes that line | 2 calls | tool | strip inline comments when parsing, or stop writing one → `publish.py` / `init.sh` | open |
| F8 | verify §3 | A spec that throws before its last line skips its cleanup, leaving buckets, agents, toolkits and chats | 3 calls | rule | wrap steps in `try … finally` (done in j1–j5) and put it in `_shared/harness/templates/spec.js` | open |
| F9 | verify §3 | The retry cap counts selector fixes; j5 hit it after three locator-only failures | 2 calls | budget | allow a cap reset when only locators changed → `_shared/references/verdict-rules.md` | open |
| F10 | verify §3 | New-app payloads found by trial: attach a toolkit to an agent needs `entity_id` in the PATCH body (without it 500); object names with `/` create folders; conversation `uuid` names the chat-attachments folder | 5 calls | payload | appended to FEATURE.md §5 and `_shared/references/ng-api.md` | applied |
| F11 | verify §3 | New-app UI traps: first click on "Create bucket" often only blurs the field; the Artifacts table is hidden from role locators while a dialog is open; chat has no `input[type=file]` until the "plus menu" opens | 4 calls | gotcha | → `_shared/references/ui-gotchas.md` | applied |
| F12 | verify | `api.sh` fails with "Failed to parse URL" when the page sits on about:blank after a run | 1 call | gotcha | run `./pw goto <base>/app` first → `_shared/references/ui-gotchas.md` | applied |
| F13 | verify §3 | Demo sits behind a Cloudflare WAF that returns 403 for any request body with HTML tags (HTML upload, `.txt` with tags, editor save); an API-seeded HTML fixture is impossible there | 8 calls | gotcha | seed HTML through an agent whose prompt has no tags (j6), never by upload; document in `_shared/references/ng-api.md` and `ui-gotchas.md` | open |
| F14 | verify §3 | `./run.sh diag <name>` records `note()` only as a video overlay, not in the JSON; use `info()` to get values into `notes/diag-<name>.json` | 2 calls | tool | → `_shared/harness/README.md` | open |
| F15 | investigate | TMS cases contradict each other (ELITEA-2725 "scripts do not run" vs 3145… "run"); only the old app's observed behaviour settled it | 3 calls | rule | already in the skill (observed wins); no change | applied |
| F16 | verify §3 | A first old-app walk loop clicked `Preview <file>` for every file, but the old viewer replaces the table with a tree view, so only the first click worked; later files must be opened from the tree | 5 calls | gotcha | → `_shared/references/old-app-exploration.md` | open |
| F17 | verify §3 | The old Mermaid diagram needs ~9 s to draw; a 3 s screenshot looked empty and almost recorded a false "old app broken" | 2 calls | gotcha | wait ≥10 s before judging a diagram → `_shared/references/old-app-exploration.md` | open |
| F18 | verify | After a night the `demo` browser session was logged out (API 401). The window is already open (`headed: true`), so `open` printed nothing; the user must click "Sign in with EPAM" in THAT window, and any `pw goto`/`envcheck.sh` while the SSO runs breaks the flow (OIDC callback "missing state cookie") | 6 calls | gotcha | tell the user to log in in the existing window, bring it to front with `osascript … frontmost`, and do not touch the session until "done" → `_shared/references/ui-gotchas.md` §Session | applied |
| F19 | verify §3 (J9) | `lastReply().done` requires the `answer-text-item` testid, which an error-bubble reply never has, so `waitReply()` (no regex) silently times out at 120 s and returns `{text:''}` instead of throwing — a false "defect not reproduced" | 1 run | gotcha | for error-shaped replies, poll on `!!r.text` directly, not `r.done`; add an explicit "got any reply" check before judging a known-defect regex → `_shared/references/ui-gotchas.md` | applied |
| F20 | verify §3 (J9) | `run.sh`'s retry reuses the same live browser page across attempts; a leftover `beforeunload` dialog from earlier manual exploration (outside the spec) blocked the next attempt's first `goto` | 1 retry | gotcha | before `./run.sh N`, `playwright-cli -s=<session> dialog-accept` if a prior manual session may have left one | open |
| F21 | verify | `playwright-cli video-start` printed "FFmpeg is not installed" and `run.sh` still reported a video path: no .webm was written until `playwright-cli install-browser ffmpeg` was run | 2 calls | tool | run `playwright-cli install-browser ffmpeg` once per machine; add to the setup → `_shared/references/ui-gotchas.md` | applied |
| F22 | verify §3 (J11) | A spec helper named `info` clashes with the harness `info(name, observed)` (same global scope) | 1 call | gotcha | do not declare locals named `info`, `note`, `shot`, `step`, `expect` in specs → `_shared/harness/README.md` | open |
| F23 | verify §3 (J12) | The table's rows-per-page is not kept after a navigation, so a name on page 2 has no "Preview" button; isolate a row with the table search or open the bucket with few files | 3 calls | gotcha | → `_shared/references/ui-gotchas.md` | open |
| F24 | investigate | The old UI repo (`EliteaUI`) holds the real validation messages (`artifacts/lib/helpers/pathValidation.helpers.js`); read it before probing the old upload dialog by hand | 4 calls | fact | → `_shared/references/old-app-exploration.md` | open |
| F25 | verify §3 (J13) | The demo gateway refuses binary uploads of about 700 bytes and up (a real PNG), so an image fixture cannot be seeded; test a tiny file first and treat the 403 as a finding, not a spec bug | 6 calls | gotcha | → `_shared/references/ui-gotchas.md` | open |
| F26 | verify (old walk) | The old agent page opens only from the list link `/app/{pid}/agents/all/{id}?viewMode=owner` (my guess `/app/agents/latest/{id}` showed "Insufficient permissions"); the predict API gave a wrong answer for image reading ("No readable text") that the chat did not, so verify through the chat UI, not predict | 5 calls | fact | → `_shared/references/old-app-exploration.md` | open |
| F27 | verify (old walk) | In the old app the file item's View/Edit appears only when the card itself is hovered (`[data-testid=chat-artifact-file-card]`); hovering the inner text shows nothing, and the canvas opens about 3 s after the click | 3 calls | gotcha | → `_shared/references/old-app-exploration.md` | open |
| F28 | verify §3 (J15) | The new chat can continue a reply by itself ("Not done yet ... Continued automatically"): `lastReply()` returns the first, incomplete reply. Wait until the last reply stops changing before checking it | 2 calls | gotcha | → `_shared/references/ui-gotchas.md`, `_shared/harness/README.md` | open |
| F29 | publish | A screenshot, video or JSON can carry a personal link or e-mail (the agent's reply quoted a Confluence URL with the user's e-mail in the path); the privacy scan reads only text and the bundled ffmpeg has no `drawbox` or image encoders. Check BOTH `evidence/` and `old/` screenshots (publish.py uploads the whole `old/` folder too; an old-app screenshot with the personal link reached the public release once and was replaced). Redact images by drawing over them in a browser page (the originals are 1.7x the displayed size on a retina screen), scrub the JSON, and withhold a video that cannot be redacted | 12 calls | gotcha | → `_shared/references/ui-gotchas.md`, `_shared/scripts/publish.py` | open |
| F30 | verify §3 (J16) | A test that needs external credentials: keep the secret out of the chat (read it from a local file, create the credential over the API, delete the file) and pass identifiers as `RUN_*` variables instead of writing them into the spec | 8 calls | pattern | → `_shared/harness/README.md` | open |
