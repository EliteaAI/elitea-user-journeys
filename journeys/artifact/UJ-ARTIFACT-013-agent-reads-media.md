---
id: "UJ-ARTIFACT-013"
title: "An agent reads an image and big files"
priority: "2"
area: "artifact"
feature: "artifacts"
round_journey: "J13"
spec: "specs/artifact/journeys/UJ-ARTIFACT-013-agent-reads-media.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "TMS 0351, 0362, 0364 (read_file size limit)"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-013 — An agent reads an image and big files

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | An agent reads an image and big files: upload a picture, ask the agent what text is on it, have a ~80k-character file read in full, see the size limit on a ~300k-character file and read a line range of it |
| Old app path | upload dialog; agent chat with the Artifact toolkit (read_file) |
| Old TMS / auto cases | TMS 0351, 0362, 0364 (read_file size limit) |
| NG app equivalent | same chat; file upload dialog |
| Spec | [`UJ-ARTIFACT-013-agent-reads-media.js`](../../specs/artifact/journeys/UJ-ARTIFACT-013-agent-reads-media.js) · `./run.sh UJ-ARTIFACT-013` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-013 evidence](../../evidence/artifact/UJ-ARTIFACT-013.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

| Step | Action (UI) | Old app — observed | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed a bucket with the two text files, an Artifact toolkit with read_file and an agent (API) | seeded the same way | all created | [j13-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-0.png) |
| 1 | Upload a PNG with the run marker drawn in it, then ask the agent to read it and tell the text | uploaded in the dialog; the chat quotes the text drawn in the image | the PNG uploads; the reply quotes the marker (D7: the upload answers 403, so the file is not there and the agent says "no such file") | [j13-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-1.png) |
| 2 | Ask the agent to read the whole ~80k-character file and quote its last line | last line quoted, no size error | the last line is quoted | [j13-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-2.png) |
| 3 | Ask the agent to read the whole ~300k-character file | `content_too_large`, limit 200,000 | the reply reports a size limit and does not return the last line | [j13-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-3.png) |
| 4 | Ask the agent to read lines 1–3 of the 300k file and quote the first line | the first line is quoted | the first line is quoted (D8: the new app answers `content_too_large` again) | [j13-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-013-4.png) |

New app (observed): D7 the demo answers 403 (an HTML page) to every PNG upload from about 700 bytes up, in the UI upload dialog and in a plain request alike: a blank 420×90 PNG (1,181 bytes), a screenshot (82 KB) and text images of 100×20 and up were all refused; a 265-byte PNG and 3,000 zero bytes went through, 1,000–3,000 bytes of other content did not, whatever the file name or content type. The old app takes the same file (200). Most likely the same gateway rule that refuses HTML bodies. A user cannot put a real picture into a bucket. Because of it the image-reading half of the journey cannot be checked in the new app. D8 `read_file` with `start_line`/`end_line` on a file over 200,000 characters returns `content_too_large` for the whole file (two runs, parameter names taken from the toolkit schema); the old app returns the slice and the new app's own hint tells the user to read a range. TMS ELITEA-0351 expects the slice. The 80k read and the size limit itself behave as in the old app.
Control run for J13: the 80k read in step 2 shows the toolkit and the agent are fine; the PNG probes were repeated with different sizes, types and names over the API, and once through the real upload dialog.
