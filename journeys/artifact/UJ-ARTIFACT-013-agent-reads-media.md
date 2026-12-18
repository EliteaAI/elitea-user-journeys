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

**Preconditions.** A project where the user may create buckets, toolkits and agents; English UI; Chrome; a multimodal default chat model that can call tools. Test data: a bucket with two large text files (about 80,000 and about 300,000 characters, each ending with a marked last line and starting with a marked first line); an Artifact toolkit with `read_file`; an agent; a PNG with the run marker drawn in it. Created over the API before the steps (not a user step) and deleted afterwards.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Upload the PNG in the Artifacts upload dialog, then ask the agent to read it and tell the text | The PNG is stored. The agent quotes the text drawn in the picture | the chat quotes the text drawn in the image |
| 2 | Ask the agent to read the whole 80,000-character file and quote its last line | The last line is quoted, no size error | as expected |
| 3 | Ask the agent to read the whole 300,000-character file | The agent reports a size limit (`content_too_large`, limit 200,000) and does not return the last line | as expected |
| 4 | Ask the agent to read lines 1–3 of the 300,000-character file and quote the first line | The first line is quoted | the line range returns the slice |

Differences in the new app (known defects, not part of the expected result): **D7** step 1: the PNG upload is answered with HTTP 403, so the file is not stored and the agent cannot read it. **D8** step 4: the line range answers `content_too_large` again.

New app (observed): D7 the demo answers 403 (an HTML page) to every PNG upload from about 700 bytes up, in the UI upload dialog and in a plain request alike: a blank 420×90 PNG (1,181 bytes), a screenshot (82 KB) and text images of 100×20 and up were all refused; a 265-byte PNG and 3,000 zero bytes went through, 1,000–3,000 bytes of other content did not, whatever the file name or content type. The old app takes the same file (200). Most likely the same gateway rule that refuses HTML bodies. A user cannot put a real picture into a bucket. Because of it the image-reading half of the journey cannot be checked in the new app. D8 `read_file` with `start_line`/`end_line` on a file over 200,000 characters returns `content_too_large` for the whole file (two runs, parameter names taken from the toolkit schema); the old app returns the slice and the new app's own hint tells the user to read a range. TMS ELITEA-0351 expects the slice. The 80k read and the size limit itself behave as in the old app.
Control run for J13: the 80k read in step 2 shows the toolkit and the agent are fine; the PNG probes were repeated with different sizes, types and names over the API, and once through the real upload dialog.

Note 2026-12-18: NG run 12181339 KNOWN D7 only. D7 (PNG upload gets 403 on demo, #3348 P1 open) still reproduces: the reply cannot read the text of the picture. D8 (line range of a large file, #3374) did not reproduce: fixed on demo.
