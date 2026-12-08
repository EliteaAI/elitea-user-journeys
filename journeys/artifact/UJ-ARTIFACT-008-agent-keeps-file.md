---
id: "UJ-ARTIFACT-008"
title: "Have an agent maintain a file"
priority: "1"
area: "artifact"
feature: "artifacts"
round_journey: "J8"
spec: "specs/artifact/journeys/UJ-ARTIFACT-008-agent-keeps-file.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "TMS ART02–ART17 (ELITEA-1413…1429), 0286, 0287, toolkit-read-file"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-008 — Have an agent maintain a file

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Have an agent maintain a file: append a line, replace a piece of text, get an accurate error when the text is not there, delete the file |
| Old app path | agent with the Artifact toolkit (append_data, edit_file, delete_file) in chat |
| Old TMS / auto cases | TMS ART02–ART17 (ELITEA-1413…1429), 0286, 0287, toolkit-read-file |
| NG app equivalent | agent chat; Artifacts preview to check the file |
| Spec | [`UJ-ARTIFACT-008-agent-keeps-file.js`](../../specs/artifact/journeys/UJ-ARTIFACT-008-agent-keeps-file.js) · `./run.sh UJ-ARTIFACT-008` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-008 evidence](../../evidence/artifact/UJ-ARTIFACT-008.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

**Preconditions.** A project where the user may create buckets, toolkits and agents; English UI; Chrome; a default chat model that can call tools. Test data: bucket `qa5-keep-<run>` with `qa5-notes.txt` (lines `Status: draft` and `Seal: ART-<run>`); an agent with an Artifact toolkit (append_data, edit_file, delete_file, read_file). Created over the API before the steps (not a user step) and deleted afterwards.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Ask the agent: "Append one line `Added: ART-<run>` to `qa5-notes.txt` with append_data" | The agent confirms. The file keeps its lines and ends with the added line | no approval needed |
| 2 | Ask: "In `qa5-notes.txt` replace `Status: draft` with `Status: final` with edit_file" | The agent confirms. The file says `Status: final` and the other lines are unchanged | no approval needed |
| 3 | Ask the agent to replace `no-such-text` and to report exactly what the tool said | The reply says that no edits were applied because the text was not found. The file is unchanged | "No edits were applied … Normalized OLD block not found" |
| 4 | Ask: "Delete `qa5-notes.txt` with delete_file" | The agent confirms. The file is gone from the bucket | one Authorize click ("Sensitive Action Authorization Required") before the delete; the new app asks for nothing |

Docs vs observed: old TMS ELITEA-0286 (per-edit status when several edits are submitted and some fail) was not walked; only the single failed edit (0287) was.
New app (observed): all four steps pass; the failed-edit text is word for word the old one; no approval prompt appears for `delete_file` (the old app asked).
Control run for J8: every step is verified by reopening the file in the Artifacts preview, not by the agent's own reply.
