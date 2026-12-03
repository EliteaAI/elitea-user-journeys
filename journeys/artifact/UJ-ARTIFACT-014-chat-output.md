---
id: "UJ-ARTIFACT-014"
title: "Chat output becomes an artifact"
priority: "2"
area: "artifact"
feature: "artifacts"
round_journey: "J14"
spec: "specs/artifact/journeys/UJ-ARTIFACT-014-chat-output.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "TMS 2709, 3861 (open HTML/MDX generated in chat)"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-014 — Chat output becomes an artifact

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Chat output becomes an artifact: ask an agent to create a file, see the file as an item under the reply, open it with View/Edit in the canvas, edit it and save it into the bucket |
| Old app path | agent chat with the Artifact toolkit; file item with View/Edit; canvas with Preview/Raw and Save |
| Old TMS / auto cases | TMS 2709, 3861 (open HTML/MDX generated in chat) |
| NG app equivalent | same chat; file item `chat-artifact-file-card` |
| Spec | [`UJ-ARTIFACT-014-chat-output.js`](../../specs/artifact/journeys/UJ-ARTIFACT-014-chat-output.js) · `./run.sh UJ-ARTIFACT-014` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-014 evidence](../../evidence/artifact/UJ-ARTIFACT-014.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

| Step | Action (UI) | Old app — observed | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed an empty bucket, the Artifact toolkit and an agent (API) | seeded the same way | all created | [j14-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-0.png) |
| 1 | Ask the agent to create `qa5-note.md` with a heading and a marker line | file created (after Authorize); reply names it | the reply names the file and the bucket holds it with the marker | [j14-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-1.png) |
| 2 | Look under the reply | a file item with the name ([j14-2-main-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/old-j14-2-main-chat.png)) | a file item with the file name is shown | [j14-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-2.png) |
| 3 | Hover the item and click View/Edit | the canvas opens with the file ([j14-4-canvas.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/old-j14-4-canvas.png)) | the canvas shows the file content (D9: there is no file item, so no action) | [j14-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-3.png) |
| 4 | Edit the file and save | Save in the canvas; the bucket file has the new line ([j14-5-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/old-j14-5-saved.png)) | the bucket file holds the edit and the original line (done from the Artifacts page, because the chat has no item) | [j14-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-014-4.png) |

New app (observed): D9 the agent creates the file (the reply says "Created qa5-note.md" and the file is in the bucket) but the chat shows no file item and no View/Edit or Open in canvas action: no `chat-artifact-file-card`, no such button anywhere in the conversation (3 runs). The reply menu has "Open as document", which opens the reply text ("Created qa5-note.md.") as a separate chat document, not the bucket file. The web code has the file card with View/Edit and Open in canvas (`NormalAttachment.tsx`), and the team's own e2e note says the card is "unassertable end-to-end" because the server does not store attachment rows (verified 2026-08-08). Editing and saving the file works from the Artifacts page (step 4). TMS ELITEA-2709 and 3861 expect the item and View/Edit.
Control run for J14: the same prompt was sent by hand in the chat and the file card was looked for after a reload; the bucket was read back over the API and in the UI; the old app was walked with the same prompt.
