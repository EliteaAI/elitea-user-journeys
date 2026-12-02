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

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed bucket, Artifact toolkit and agent (API) | HTML seeded over the old API (a plain upload works there) | fixtures exist | [j6-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-0.png) |
| 1 | Chat: ask the agent to create `qa5-app.html` (the prompt describes the page in words, no tags) | (old: seeded by upload) | the agent replies Done; the file is in the bucket | [j6-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-1.png) |
| 2 | Open the file: Rendered/Preview mode | Preview/Raw tabs, Preview renders the page in a sandboxed iframe | a rendered mode exists; the page shows `JS-OK Ref: ART-<run>` and a timer fires; iframe `sandbox` has no `allow-same-origin` | [j6-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-2.png) |
| 3 | Click the page's button twice, type in its input | counter `2`, `echo:hello` | same | [j6-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-3.png) |
| 4 | Read the probes the page wrote about itself; submit its form | `FETCH-BLOCKED`, `PARENT-BLOCKED`, `EXT-BLOCKED`; form submit changes nothing | same; the preview state and the app URL stay | [j6-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-4.png) |
| 5 | Switch to code, edit the script text, Save, switch back | (not walked) | Save succeeds, the preview runs the edited script, the stored file keeps the script | [j6-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-006-5.png) |

Docs vs observed: old TMS ELITEA-2725 says scripts do not run in Preview; the old app and TMS 3145… say they do (the old app wins: they run). ⚠ new docs list the previewable types as "code, Markdown, MDX, CSV/TSV, Mermaid, images, DOCX": HTML is not among them.
New app (observed): D1 an `.html` file opens in the code editor only, with no Rendered/Preview mode (Open in canvas shows the same Html code editor), so steps 2–4 cannot run; D2 on demo.elitea.ai saving an HTML edit fails with the generic "Failed to save file." (a Cloudflare WAF answers 403 to any request body with HTML tags, and an HTML upload is refused with "The upload was blocked before it reached Elitea (HTTP 403 from a proxy). Ask your administrator."), while the editor does not explain it.
Control run for J6: the same page reports itself, so a failing probe is a product fact, not a locator problem; the upload path (WAF) was isolated by uploading `hello` with an `.html` name (201) versus a body with tags (403).
