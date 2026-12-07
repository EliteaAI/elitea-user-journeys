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

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed bucket with `qa5-notes.txt` (`Status: draft`, `Seal: ART-<run>`), Artifact toolkit and agent (API) | seeded the same way | file shows `Status: draft` | [j8-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-008-0.png) |
| 1 | Chat: "Append one line … `Added: ART-<run>` … use append_data" | no approval; "Appended Added: ART-… as a new line"; file ends with the line | file keeps its lines and ends with the added line | [j8-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-008-1.png) |
| 2 | Chat: "replace 'Status: draft' with 'Status: final' using edit_file" | no approval; "Updated qa5-notes.txt: replaced Status: draft with Status: final. Other lines are unchanged." | file says `Status: final`, other lines unchanged | [j8-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-008-2.png) |
| 3 | Chat: replace `no-such-text` and report exactly what the tool said | tool text: *No edits were applied to qa5-notes.txt. Normalized OLD block not found in qa5-notes.txt. OLD value: 'no-such-text'*; file unchanged | the same message (not found / no edits applied); file unchanged | [j8-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-008-3.png) |
| 4 | Chat: "Delete qa5-notes.txt using delete_file" | one **Authorize** click, then "Deleted qa5-notes.txt from qa5-keep-…" | file gone from the bucket list (no prompt in the new app) | [j8-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-008-4.png) |

Docs vs observed: old TMS ELITEA-0286 (per-edit status when several edits are submitted and some fail) was not walked; only the single failed edit (0287) was.
New app (observed): all four steps pass; the failed-edit text is word for word the old one; no approval prompt appears for `delete_file` (the old app asked).
Control run for J8: every step is verified by reopening the file in the Artifacts preview, not by the agent's own reply.
