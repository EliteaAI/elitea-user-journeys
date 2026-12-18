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
| Goal | Chat output becomes an artifact: ask an agent to create a file, see the file as an item under the reply, open it with View/Edit in the canvas (editing and saving in the canvas: J2) |
| Old app path | agent chat with the Artifact toolkit; file item with View/Edit; canvas with Preview/Raw and Save |
| Old TMS / auto cases | TMS 2709, 3861 (open HTML/MDX generated in chat) |
| NG app equivalent | same chat; file item `chat-artifact-file-card` |
| Spec | [`UJ-ARTIFACT-014-chat-output.js`](../../specs/artifact/journeys/UJ-ARTIFACT-014-chat-output.js) · `./run.sh UJ-ARTIFACT-014` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-014 evidence](../../evidence/artifact/UJ-ARTIFACT-014.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

**Preconditions.** A project where the user may create buckets, toolkits and agents; English UI; Chrome; a default chat model that can call tools. Test data: an empty bucket, an Artifact toolkit (create, read, list, edit, append) and an agent. Created over the API before the steps (not a user step) and deleted afterwards.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | Ask the agent to create `qa5-note.md` with a heading and the line `Ref: ART-<run>` | The reply names the file and the bucket holds it with the line | the file is created after an Authorize click |
| 2 | Look under the reply | A file item with the file name is shown | a file item with the name |
| 3 | Hover the file item and click View/Edit | The canvas opens and shows the file content | the canvas opens with the file |

Differences in the new app (known defect, not part of the expected result): **D9** steps 2 and 3: there is no file item under the reply and no View/Edit action.

New app (observed): D9 the agent creates the file (the reply says "Created qa5-note.md" and the file is in the bucket) but the chat shows no file item and no View/Edit or Open in canvas action: no `chat-artifact-file-card`, no such button anywhere in the conversation (3 runs). The reply menu has "Open as document", which opens the reply text ("Created qa5-note.md.") as a separate chat document, not the bucket file. The web code has the file card with View/Edit and Open in canvas (`NormalAttachment.tsx`), and the team's own e2e note says the card is "unassertable end-to-end" because the server does not store attachment rows (verified 2026-08-08). Editing and saving the file works from the Artifacts page (step 4). TMS ELITEA-2709 and 3861 expect the item and View/Edit.
Control run for J14: the same prompt was sent by hand in the chat and the file card was looked for after a reload; the bucket was read back over the API and in the UI; the old app was walked with the same prompt.

Note 2026-12-07: the former step 4 (edit and save) was removed as a duplicate of J2 step 5 (open in canvas, edit, save). Old app: Save in the canvas wrote the new line to the bucket file ([j14-5-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/old-j14-5-saved.png)).

Note 2026-12-18: run 12181247 (still D9). The DOM has no `chat-artifact-file-card` under the reply: the file name is inline code in the answer text. Bug #3376 was closed by PR #3416 (merged 2026-12-09); a comment asks the owner to reopen it or check the deploy, with the cropped reply screenshot. The #3375 and #3381 fixes from the same PR are verified on demo (see UJ-ARTIFACT-015).
