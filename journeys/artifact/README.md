# artifact: user journeys

One file per journey (`UJ-ARTIFACT-NNN-<slug>.md`). Priority 1 = highest. Status of each in the old app and Elitea NG: [MAPPING.md](../../MAPPING.md).

| ID | Journey | Priority | Old app | Spec | Evidence |
|---|---|---|---|---|---|
| [UJ-ARTIFACT-001](UJ-ARTIFACT-001-bucket-upload.md) | Create a bucket and get files into it | 1 | DIFFERS | [spec](../../specs/artifact/journeys/UJ-ARTIFACT-001-bucket-upload.js) | [evidence](../../evidence/artifact/UJ-ARTIFACT-001.md) |
| [UJ-ARTIFACT-002](UJ-ARTIFACT-002-preview-edit.md) | Preview and edit a file in place | 1 | WORKS | [spec](../../specs/artifact/journeys/UJ-ARTIFACT-002-preview-edit.js) | [evidence](../../evidence/artifact/UJ-ARTIFACT-002.md) |
| [UJ-ARTIFACT-003](UJ-ARTIFACT-003-organise-export.md) | Organise and take files out | 1 | WORKS | [spec](../../specs/artifact/journeys/UJ-ARTIFACT-003-organise-export.js) | [evidence](../../evidence/artifact/UJ-ARTIFACT-003.md) |
| [UJ-ARTIFACT-004](UJ-ARTIFACT-004-toolkit-writes.md) | Agent or pipeline produces files, user downloads them | 1 | DIFFERS | [spec](../../specs/artifact/journeys/UJ-ARTIFACT-004-toolkit-writes.js) | [evidence](../../evidence/artifact/UJ-ARTIFACT-004.md) |
| [UJ-ARTIFACT-005](UJ-ARTIFACT-005-chat-reads.md) | Use bucket content in chat | 1 | DIFFERS | [spec](../../specs/artifact/journeys/UJ-ARTIFACT-005-chat-reads.js) | [evidence](../../evidence/artifact/UJ-ARTIFACT-005.md) |

## Why these journeys (round 2026-12-02, dzianisslava)

Written by `document-user-journeys`. Env: https://demo.elitea.ai, project 35, 2026-12-02. **Old app walked and new app verified for J1–J5 (all PASS, run 2026-12-02)**: old docs (`elitea.github.io@mintlify`), TMS, elitea-testing-public, new docs and new e2e were read; `elitea_core`, `artifacts`, `elitea-api-testing` are cloned but not yet read. `EliteaSkills` does not exist under github.com/EliteaAI (needed for the old-app walk). Old-app walk done on dev.elitea.ai build 2.0.8, project 827, run 12021308. In the step tables the "Old app" column is still the documented (TMS) text; the observed behaviour is in each journey's *Observed* paragraph, and wins where they differ.

Business value of artifacts: *project-scoped, bucket-organised file storage that people, agents, pipelines and chats share: put files in once, preview/edit them in place, and let agents read and write them.*

| # | Journey (end-user goal) | Old app (dev.elitea.ai) | Key old TMS / auto cases | New app equivalent (demo.elitea.ai) |
|---|---|---|---|---|
| J1 | **Create a bucket and get files into it**: valid name, upload (1 or many, root or nested folder), resolve duplicates | Artifacts → `+ Artifact Bucket` → Upload (3 paths) | ELITEA-1808, 1809, 1811, 1812, 1814, 1824–1832 | `/artifacts` → Create Bucket; upload button / drag / bucket menu; duplicate dialog |
| J2 | **Preview and edit a file in place**: open, switch Preview↔Raw, edit, save, discard, see the saved result | file row view/edit icon; Preview/Raw tabs | File Preview/Edit set (md/html/mdx/text); `html-js-execution-preview` (38) | view/edit icon → preview; **Open in canvas**; save writes to the same object |
| J3 | **Organise and take files out**: pin buckets, navigate folders, rename a file, download one or many as ZIP, delete file / subfolder | sidebar tree, pin icon, row actions, Download/Delete flows | ELITEA-1820, Download/Delete/Rename flows; `artifacts/bucket-pinning` TMS | sidebar pin, tree, Rename icon, Download selected → ZIP, Delete |
| J4 | **Let an agent or pipeline produce files, then get them**: attach the Artifact toolkit, run, see every created file listed and downloadable | Agent/Pipeline → Toolkits → Artifact; `artifacts-toolkit-createfile/multi-file` (17) | multi-file "all files downloadable" (agent via chat + pipeline) | Artifact toolkit on agent; run in chat; `/artifacts` lists root + sub-path files |
| J5 | **Use bucket content in chat**: chat attachment lands in the bucket; an agent reads a stored text/image file and answers from it | chat attach → `attachments` bucket; `artifacts-toolkit-read-file` (41), `image-vision-user-prompt` | ELITEA-… read-file and image-vision cases | chat attach; agent with Artifact toolkit reads file; `chat.artifacts-*` e2e |

Selection rationale: J1–J5 cover the value sentence (put in → edit → organise/take out → agents write → agents read) and the heaviest TMS areas (artifacts-toolkit-read-file 41, html/mdx preview 38, upload/duplicate flows ~15, preview/edit ~12, toolkit multi-file 12). The new team's own e2e journeys (`lifecycle`, `upload-conflict`, `preview`/`canvas`, `pinning`, `chat.artifacts-*`) map onto the same five. **Left out:** bucket permissions / "Manage access" (20 TMS cases + `p13`/`permissions-scope` e2e; needs a second user and a Team project, not available in a personal project; strongest candidate for a 6th journey), retention policy and its 24 h notification (time-based, can't be observed in a run), and indexing of a bucket (belongs to the indexes feature).
