---
id: "UJ-ARTIFACT-002"
title: "Preview and edit a file in place"
priority: "1"
area: "artifact"
feature: "artifacts"
round_journey: "J2"
spec: "specs/artifact/journeys/UJ-ARTIFACT-002-preview-edit.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "File Preview/Edit set (md/html/mdx/text); `html-js-execution-preview` (38)"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-002 — Preview and edit a file in place

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Preview and edit a file in place: open, switch Preview↔Raw, edit, save, discard, see the saved result |
| Old app path | file row view/edit icon; Preview/Raw tabs |
| Old TMS / auto cases | File Preview/Edit set (md/html/mdx/text); `html-js-execution-preview` (38) |
| NG app equivalent | view/edit icon → preview; **Open in canvas**; save writes to the same object |
| Spec | [`UJ-ARTIFACT-002-preview-edit.js`](../../specs/artifact/journeys/UJ-ARTIFACT-002-preview-edit.js) · `./run.sh UJ-ARTIFACT-002` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-002 evidence](../../evidence/artifact/UJ-ARTIFACT-002.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

| Step | Action (UI) | Old app — documented (TMS) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed bucket `qa5-prev-<run>` with `qa5-note.md` (marker `Ref: ART-<run>`) over the API | — | bucket and file exist | [j2-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-002-0.png) |
| 1 | Click the file's view/edit icon | Markdown opens in Preview by default, Save/Discard inactive | rendered Markdown with the marker, Save/Discard disabled | [j2-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-002-1.png) |
| 2 | Switch to **Raw** | Raw shows syntax highlighting | source text with the marker | [j2-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-002-2.png) |
| 3 | Edit: append `Edited: ART-<run>`; Save | edit and save succeeds; preview refreshes after Raw save | success; Preview shows the new line | [j2-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-002-3.png) |
| 4 | Edit again, press Discard; then close the editor with an unsaved change | Discard reverts; close shows a warning | text back to the saved version; warning on close | [j2-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-002-4.png) |
| 5 | Reopen via **Open in canvas**, edit, save | (canvas is new) | canvas saves back to the SAME file; table size changes, no duplicate file | [j2-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-002-5.png) |

Observed (old app): file row has a **Preview <name>** icon; Preview is the default and renders Markdown (`# QA5 note` as a heading, marker visible); Save and Discard are disabled until an edit. **Raw** shows the source in an editor. After Save the editor returns to Preview with the new line (`Edited: ART-<run>`), Save/Discard disabled again, and the file content is saved (API read). Closing with an unsaved change shows a **Warning** dialog: *"You are editing now. Do you want to discard current changes and continue?"* (Cancel / Confirm); Confirm discards (the file keeps the saved text). Open in canvas does not exist in the old app (step 5 is new-only).
⚠ new docs: files over 2 MB cannot be previewed or edited; editing is last-save-wins.
Control run for J2: re-read the file through the API after Save to tell a UI-state bug from a failed write.
