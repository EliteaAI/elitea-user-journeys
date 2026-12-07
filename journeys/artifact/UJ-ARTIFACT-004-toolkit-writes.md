---
id: "UJ-ARTIFACT-004"
title: "Agent or pipeline produces files, user downloads them"
priority: "1"
area: "artifact"
feature: "artifacts"
round_journey: "J4"
spec: "specs/artifact/journeys/UJ-ARTIFACT-004-toolkit-writes.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "multi-file \"all files downloadable\" (agent via chat + pipeline)"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-004 — Agent or pipeline produces files, user downloads them

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Let an agent produce files in a bucket: attach the Artifact toolkit, ask for files in chat, see every created file listed with the requested content (downloading is covered by UJ-ARTIFACT-003; the pipeline route by UJ-ARTIFACT-009) |
| Old app path | Agent/Pipeline → Toolkits → Artifact; `artifacts-toolkit-createfile/multi-file` (17) |
| Old TMS / auto cases | multi-file "all files downloadable" (agent via chat + pipeline) |
| NG app equivalent | Artifact toolkit on agent; run in chat; `/artifacts` lists root + sub-path files |
| Spec | [`UJ-ARTIFACT-004-toolkit-writes.js`](../../specs/artifact/journeys/UJ-ARTIFACT-004-toolkit-writes.js) · `./run.sh UJ-ARTIFACT-004` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-004 evidence](../../evidence/artifact/UJ-ARTIFACT-004.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

| Step | Action (UI) | Old app — documented (TMS) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed bucket `qa5-out-<run>` and an agent `QA5-art-writer` with the Artifact toolkit on that bucket (API) | — | both exist | [j4-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-004-0.png) |
| 1 | Chat with the agent: "create `QA5-r1.txt` containing `Ref: ART-<run>`, and `QA5-r2.txt` in folder `reports`" | createfile / multi-file cases | reply says both files were created | [j4-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-004-1.png) |
| 2 | Open `/artifacts` → the bucket | all files listed and downloadable | `QA5-r1.txt` at root, `QA5-r2.txt` under `reports` | [j4-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-004-2.png) |
| 3 | Open `QA5-r1.txt` in preview | file content matches | marker `Ref: ART-<run>` visible | [j4-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-004-3.png) |

Note 2026-12-07: the former step 4 (download both as a ZIP) was removed: UJ-ARTIFACT-003 step 5 covers the ZIP download.

Observed (old app): agent `QA5-art-writer-12021308` (Artifact toolkit on `qa5-org-12021308`, tools list_files/create_file/read_file, model haiku-5-5 via Bedrock, run 12021308). Task "create QA5-r1.txt … and QA5-r2.txt in folder reports": each `create_file` pauses with *⚠️ Sensitive Action Authorization Required — Your organization requires approval before running the sensitive action '<toolkit>.create_file'* until **Authorize** is clicked (twice, one per file). After that: `QA5-r1.txt` (`Ref: ART-<run>`) at the bucket root and `reports/QA5-r2.txt`; reply "Done." New-app expectation: check whether the same approval gate exists; if not, flag as a parity difference.
Control: same task from a pipeline with an Artifact toolkit node (TMS has it as a separate case).
