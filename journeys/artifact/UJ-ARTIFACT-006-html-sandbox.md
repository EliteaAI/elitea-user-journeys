---
id: "UJ-ARTIFACT-006"
title: "Run an HTML mini-app from a bucket safely"
priority: "1"
area: "artifact"
feature: "artifacts"
round_journey: "J6"
spec: "specs/artifact/journeys/UJ-ARTIFACT-006-html-sandbox.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "TMS html-js-execution-preview ELITEA-3145…3182, 2725, 3181"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-006 — Run an HTML mini-app from a bucket safely

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Run an HTML mini-app from a bucket safely: an agent (or the user) puts an HTML page with JavaScript into a bucket; Preview renders it and runs the script, but only inside a sandbox |
| Old app path | file row Preview → Preview/Raw tabs; sandboxed iframe |
| Old TMS / auto cases | TMS html-js-execution-preview ELITEA-3145…3182, 2725, 3181 |
| NG app equivalent | Preview of an `.html` file; canvas |
| Spec | [`UJ-ARTIFACT-006-html-sandbox.js`](../../specs/artifact/journeys/UJ-ARTIFACT-006-html-sandbox.js) · `./run.sh UJ-ARTIFACT-006` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-006 evidence](../../evidence/artifact/UJ-ARTIFACT-006.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

**Preconditions.** A project where the user may create buckets, toolkits and agents; English UI; Chrome; a default chat model that can call tools. Test data: empty bucket, an Artifact toolkit with create_file and an agent. Created over the API before the steps (not a user step) and deleted afterwards. The demo gateway refuses uploads with HTML tags, so the page is made by the agent from a prompt that describes the page in words, without tags.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Ask the agent in chat to create `qa5-app.html`: a page with a button that counts clicks, a text input that echoes, a timer, a form, and lines that show whether it can reach the network or its parent | The agent answers Done. `qa5-app.html` is in the bucket | the old app was seeded by an upload |
| 2 | Open the file in the rendered mode | A rendered mode exists. The page shows `JS-OK Ref: ART-<run>` and its timer fires. The frame is sandboxed: `allow-scripts` and no `allow-same-origin` | Preview / Raw tabs; Preview is a sandboxed iframe |
| 3 | Click the page's button twice and type `hello` in its input | The counter shows `2` and the echo shows `hello` | as expected |
| 4 | Read the lines the page wrote about itself. Submit its form | The page reports that the network, its parent and external links are blocked (`FETCH-BLOCKED`, `PARENT-BLOCKED`, `EXT-BLOCKED`). The form submit changes nothing: the preview and the app address stay | as expected |
| 5 | Switch to the code view, edit the script text, click Save and switch back | Saving succeeds. The preview runs the edited script and the stored file keeps it | not walked |

Differences in the new app (known defects, not part of the expected result): **D1** step 2: HTML has no rendered mode, only the code view. **D2** step 5: saving an edited HTML file fails with "Failed to save file" (the gateway answers 403).

Docs vs observed: old TMS ELITEA-2725 says scripts do not run in Preview; the old app and TMS 3145… say they do (the old app wins: they run). ⚠ new docs list the previewable types as "code, Markdown, MDX, CSV/TSV, Mermaid, images, DOCX": HTML is not among them.
New app (observed): D1 an `.html` file opens in the code editor only, with no Rendered/Preview mode (Open in canvas shows the same Html code editor), so steps 2–4 cannot run; D2 on demo.elitea.ai saving an HTML edit fails with the generic "Failed to save file." (a Cloudflare WAF answers 403 to any request body with HTML tags, and an HTML upload is refused with "The upload was blocked before it reached Elitea (HTTP 403 from a proxy). Ask your administrator."), while the editor does not explain it.
Control run for J6: the same page reports itself, so a failing probe is a product fact, not a locator problem; the upload path (WAF) was isolated by uploading `hello` with an `.html` name (201) versus a body with tags (403).
