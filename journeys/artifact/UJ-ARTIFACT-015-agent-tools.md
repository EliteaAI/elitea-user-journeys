---
id: "UJ-ARTIFACT-015"
title: "Agent works with files through the other Artifact tools"
priority: "2"
area: "artifact"
feature: "artifacts"
round_journey: "J15"
spec: "specs/artifact/journeys/UJ-ARTIFACT-015-agent-tools.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "TMS 1430, 1429, 1424, 1420, 1416, 1413 (alita-sdk artifact, ART01/03/07/13/16/17)"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-015 — Agent works with files through the other Artifact tools

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Agent works with files through the other Artifact tools: search a file for a pattern with context lines, read a file's metadata, create a new bucket with a retention, delete a file that does not exist, edit an empty file |
| Old app path | agent chat with the Artifact toolkit (grep_file, get_file_metadata, create_new_bucket, delete_file, edit_file) |
| Old TMS / auto cases | TMS 1430, 1429, 1424, 1420, 1416, 1413 (alita-sdk artifact, ART01/03/07/13/16/17) |
| NG app equivalent | same chat; Artifacts page for the new bucket |
| Spec | [`UJ-ARTIFACT-015-agent-tools.js`](../../specs/artifact/journeys/UJ-ARTIFACT-015-agent-tools.js) · `./run.sh UJ-ARTIFACT-015` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-015 evidence](../../evidence/artifact/UJ-ARTIFACT-015.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

**Preconditions.** A project where the user may create buckets, toolkits and agents; English UI; Chrome; a default chat model that can call tools. Test data: a bucket with a multi-line file containing the line `SEARCH_TARGET` and an empty file; an Artifact toolkit with the tools grep_file, get_file_metadata, create_new_bucket, delete_file, edit_file; an agent. Created over the API before the steps (not a user step) and deleted afterwards.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Ask for `grep_file` on the file with the pattern `SEARCH_TARGET` and `context_lines` 2 | The reply has the match and the two lines before and after it, not the lines further away | as expected |
| 2 | Ask for `get_file_metadata` of the file | The reply gives the size in bytes and a text type | as expected |
| 3 | Ask for `create_new_bucket` with a 7-day retention, then open the new bucket in Artifacts | The tool confirms. The bucket opens and Bucket info says 7 days | "Created"; the bucket exists |
| 4 | Ask for `delete_file` on a file that does not exist | The reply reports a failure and does not claim that a file was deleted | "Tool execution error!" |
| 5 | Ask for `edit_file` on the empty file, replacing `alpha` with `beta` | The reply says that nothing was changed. The file stays empty | "No edits were applied … Content is empty" |

Differences in the new app (known defects, not part of the expected result): **D10** step 3: the tool says it cannot reach the bucket API and no bucket is created. **D11** step 4: the tool answers "deleted successfully".

New app (observed): D10 `create_new_bucket` answers "Could not create the bucket: this runtime has no access to the platform's bucket API (a desktop or pipeline run without it). Nothing was created; ask the user to create the bucket in the product." in an ordinary agent chat (3 runs); the bucket list stays as it was. The old app creates it. TMS ELITEA-1430 expects a created bucket. D11 `delete_file` of a file that does not exist answers `File "qa5-ghost.txt" deleted successfully.` (3 runs; the file never existed), so the agent reports a deletion that did not happen; the old app reports an error. TMS ELITEA-1413 expects a proper error. Steps 1, 2 and 5 behave as in the old app (in step 1 the platform continued the reply by itself and the final reply has all five lines).
Control run for J15: step 1 first failed only because the spec read the reply before the platform's automatic continuation finished; the spec now waits until the last reply stops changing. The bucket list was read back in the UI, and the old app was walked with the same prompts.
