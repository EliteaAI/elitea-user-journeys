---
id: "UJ-ARTIFACT-009"
title: "A pipeline with an Artifact node produces files"
priority: "1"
area: "artifact"
feature: "artifacts"
round_journey: "J9"
spec: "specs/artifact/journeys/UJ-ARTIFACT-009-pipeline-writes.js"
old_status: "NOT OBSERVED"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "TMS multi-file \"pipeline … downloadable\", 3787"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-009 — A pipeline with an Artifact node produces files

Priority **1** · old app **NOT OBSERVED**

| | |
|---|---|
| Goal | Run the same file-writing task from a pipeline (not an agent): a pipeline with a `toolkit` node over the Artifact toolkit's `create_file` |
| Old app path | Pipeline → Toolkits → Artifact; TMS "pipeline … downloadable" (J4's control case) |
| Old TMS / auto cases | TMS multi-file "pipeline … downloadable", 3787 |
| NG app equivalent | Pipeline editor's Flow/Yaml view, Tools panel, chat trigger |
| Spec | [`UJ-ARTIFACT-009-pipeline-writes.js`](../../specs/artifact/journeys/UJ-ARTIFACT-009-pipeline-writes.js) · `./run.sh UJ-ARTIFACT-009` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-009 evidence](../../evidence/artifact/UJ-ARTIFACT-009.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

**Preconditions.** A project where the user may create buckets, toolkits and pipelines; English UI; Chrome; a default chat model. Test data: bucket `qa5-pipe-<run>`; an Artifact toolkit on it with the tool `create_file`; pipeline `QA5-pipe-<run>` with one `toolkit` node (tool `create_file`, file name `QA5-pipe-out.txt`, content `Ref: ART-<run>`), with the toolkit attached to the pipeline. Created over the API before the steps (not a user step) and deleted afterwards.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Open the pipeline and look at the node and at the Tools panel | The node and the Tools panel both show the same toolkit as attached | not observed in the old app |
| 2 | Click Chat and send any message | The pipeline runs the toolkit node without a chat round trip and the file `QA5-pipe-out.txt` appears in the bucket | not observed in the old app |
| 3 | Open the bucket in Artifacts and the preview of the file | The content is `Ref: ART-<run>` | not observed in the old app |

Differences in the new app (known defect, not part of the expected result): **D5** step 2: the node stops with "Node … uses the … toolkit, which is not attached to this pipeline" and no file is created.

New app (observed), run `12031104`: steps 0–1 pass — the toolkit is genuinely attached (`GET /elitea_core/application/.../{id}` lists it under `version_details.tools`; the Flow editor's Toolkit combobox resolves it as the only, pre-selected option; the Tools panel lists it with a working delete icon). **D5** at step 2: the chat reply is an error, not a run result — *"Node \"WriteFile\" uses the \"QA5-pipe-tk-12031104\" toolkit, which is not attached to this pipeline. Attach \"QA5-pipe-tk-12031104\" under Tools → Toolkit, then run the pipeline again."* (`evidence/j9-2-reply.png`) — even though the toolkit already is attached exactly where the message says to attach it. Reproduces 4/4 (two ad hoc manual runs on 2026-12-03, plus the spec's own run and a prior spec run before a harness fix). Step 3 cannot be reached: no file is ever written. Two controls rule out a config mistake: (a) the identical toolkit-attach call (`PATCH /elitea_core/tool/.../{id}` with `entity_type:'pipeline'`) is the same call J4/J8 use with `entity_type:'agent'`, where it reliably works; (b) re-selecting the same toolkit value in the Flow node's own dropdown, and a `Save As Version`, change nothing (`Save As Version` itself answered HTTP 500 once in manual testing — a second, likely unrelated, defect not filed as its own item here, not reproduced by the spec since it never calls it).
Control: the same `create_file` task from an **agent** (J4, J8) runs with no such error — the defect is pipeline-specific, not toolkit- or tool-specific.
