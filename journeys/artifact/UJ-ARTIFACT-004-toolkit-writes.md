---
id: "UJ-ARTIFACT-004"
title: "Agent creates files in a bucket"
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

# UJ-ARTIFACT-004 — Agent creates files in a bucket

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Let an agent produce files in a bucket: attach the Artifact toolkit, ask for files in chat, see every created file listed with the requested content (downloading: J3; pipeline route: J9) |
| Old app path | Agent/Pipeline → Toolkits → Artifact; `artifacts-toolkit-createfile/multi-file` (17) |
| Old TMS / auto cases | multi-file "all files downloadable" (agent via chat + pipeline) |
| NG app equivalent | Artifact toolkit on agent; run in chat; `/artifacts` lists root + sub-path files |
| Spec | [`UJ-ARTIFACT-004-toolkit-writes.js`](../../specs/artifact/journeys/UJ-ARTIFACT-004-toolkit-writes.js) · `./run.sh UJ-ARTIFACT-004` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-004 evidence](../../evidence/artifact/UJ-ARTIFACT-004.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

**Preconditions.** A project where the user may create bucket, toolkits and agents; English UI; Chrome; a default chat model that can call tools. Test data: empty bucket `qa5-out-<run>`; agent `QA5-art-writer-<run>` with an Artifact toolkit on that bucket (tools list_files, create_file, read_file). Created over the API before the steps (not a user step) and deleted afterwards.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Chat with the agent: "create `QA5-r1.txt` containing `Ref: ART-<run>`, and `QA5-r2.txt` in the folder `reports`" | The agent answers that both files are created | each `create_file` stops at a "Sensitive Action Authorization Required" prompt; one Authorize click per file. The new app asks for nothing |
| 2 | Open Artifacts and the bucket | `QA5-r1.txt` is at the root and the folder `reports` holds `QA5-r2.txt` | as expected |
| 3 | Open `QA5-r1.txt` in the preview | The preview shows the line `Ref: ART-<run>` | as expected |

Observed (old app): agent `QA5-art-writer-12021308` (Artifact toolkit on `qa5-org-12021308`, tools list_files/create_file/read_file, model haiku-5-5 via Bedrock, run 12021308). Task "create QA5-r1.txt … and QA5-r2.txt in folder reports": each `create_file` pauses with *⚠️ Sensitive Action Authorization Required — Your organization requires approval before running the sensitive action '<toolkit>.create_file'* until **Authorize** is clicked (twice, one per file). After that: `QA5-r1.txt` (`Ref: ART-<run>`) at the bucket root and `reports/QA5-r2.txt`; reply "Done." New-app expectation: check whether the same approval gate exists; if not, flag as a parity difference.
Control: same task from a pipeline with an Artifact toolkit node (TMS has it as a separate case).

Note 2026-12-18 (approval prompt, not a bug): in the new app `create_file` runs without an approval card. The demo policy was read in Admin › Configuration › Guardrails › Sensitive Action Tools (read only, nothing changed): `artifact` lists only `delete_file` and `create_new_bucket` (also `confluence` `delete_page`, `github` `delete_file` and `delete_branch`). `create_file` is not on the list, so no card is expected. The v1 card came from that environment's policy, so this is a setting of the stand, not a product difference. Rerun 12180855: PASS, 0 prompts.

Note 2026-12-07: the former step 4 (download both as a ZIP) was removed: J3 step 5 covers the ZIP and J19 will cover the other download routes.
