---
id: "UJ-CHAT-005"
title: "Ground an answer in my files"
priority: "1"
area: "chat"
feature: "chat"
round_journey: "J5"
spec: "specs/chat/journeys/UJ-CHAT-005-ground-answer-in-files.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "\"Document attachment (.pdf) is indexed…\", \"Image attached to direct LLM chat…\", ELITEA-0425; `test_chat_team_project_attach_files_change_llm_auto_name`"
written: "2026-12-09 marara-h"
report: "reports/chat/2026-12-09-marara-h.md"
---

# UJ-CHAT-005 — Ground an answer in my files

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Ground an answer in my files: attach a PDF and an image to a plain model chat, get a reply that quotes the PDF and describes the image, see refused files explained, remove an attachment before sending, find the files in the chat and in Artifacts after a reload |
| Old app path | composer + → **Attach Files (10 left)** (hidden input, `.pdf`/`.png`…); chips with ✕; errors under the composer; Artifacts → `attachments` bucket, a folder per chat |
| Old TMS / auto cases | "Document attachment (.pdf) is indexed…", "Image attached to direct LLM chat…", ELITEA-0425; `test_chat_team_project_attach_files_change_llm_auto_name` |
| NG app equivalent | composer **To completion** toggle (click once to turn it off), + → `plus-menu-attachments` (input inside `plus-menu-paper`, only while the menu is open; **+** toggles it), chips `chat-attachment-chip-N` / `chat-attachment-remove-N`, `user-message`, Artifacts → `chat-attachments` bucket |
| Spec | [`UJ-CHAT-005-ground-answer-in-files.js`](../../specs/chat/journeys/UJ-CHAT-005-ground-answer-in-files.js) · `./run.sh UJ-CHAT-005` from `specs/chat/` |
| Evidence (latest run) | [UJ-CHAT-005 evidence](../../evidence/chat/UJ-CHAT-005.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/chat.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Setup: files built in memory: PDF with `Ref: QA5-PDF-<run>` + "The launch city is Tromso.", 64×64 red PNG (133 B, under the NG #3348 range), `qa5-installer.exe`, 6 MB PNG | same files, marker `QA5-PDF-OLD` | — | [j5-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-0.png) |
| 1 | New chat; before sending anything, click **To completion** in the composer to turn it off; then **+ → Attach Files** | no To completion toggle; **Attach Files (10 left)** under + (`old/j5-1.yml`) | To completion is off: hovering it shows "Run to completion is off. The run stops at a limit and waits for you."; **Attach Files** row with "10 left", enabled in a plain model chat | [j5-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-1.png) |
| 2 | Pick the PDF and the PNG | 2 chips, counter "8 left" ([j5-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j5-2.png)) | 2 chips named after the files | [j5-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-2.png) |
| 3 | Pick the .exe, then the 6 MB PNG | refused with messages "Invalid file types detected: qa5-installer.exe (.exe). Only … files are allowed." and "Image(s) exceed the 3 MB limit: qa5-big.png"; 2 chips stay ([j5-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j5-3.png)) | not attached; a message names each file and why (NG code: `"<name>" is not a supported file type.`, `"<name>" exceeds the 5 MB limit.`); still 2 chips | [j5-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-3.png), `j5-3-exe.png`, `j5-3-big.png` |
| 4 | Remove the PNG chip (✕), attach it again | chip goes, PDF stays, PNG comes back ([j5-4-removed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j5-4-removed.png), [j5-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j5-4.png)) | same; nothing sent | [j5-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-4.png), `j5-4-removed.png` |
| 5 | Send "Quote the Ref line from the attached PDF exactly, and name the colour of the attached image in one word." | "Ref: QA5-PDF-OLD / Red"; my message shows the red image + `qa5-brief.pdf` chip; "Attachments: read_multiple_files" step ([j5-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j5-5.png)) | reply has `Ref: QA5-PDF-<run>` and "red"; my message shows both attachments; URL `/chat/<id>` | [j5-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-5.png), `j5-5-reply.png`, `j5-5-question.png` |
| 6 | Follow-up, nothing attached: "what is the launch city written in that PDF?" | "Tromso" ([j5-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j5-6.png)) | reply names Tromso; composer has no chips | [j5-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-6.png), `j5-6-reply.png` |
| 7 | Reload | same chat 1145, PDF chip + image + both replies ([j5-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j5-7.png)) | same URL; my first message still shows both files; both replies there | [j5-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-7.png), `j5-7-question.png` |
| 8 | Artifacts → the attachments bucket | bucket `attachments`, folder = chat uuid, holds `qa5-brief.pdf` + `qa5-red.png` ([j5-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j5-8.png)) | bucket lists both files (NG: bucket `chat-attachments`, folder = conversation uuid) | [j5-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-005-8.png), `j5-8-bucket.png` |

Docs vs observed:
- Old docs: "Maximum individual image size 5 MB"; the old app refuses at **3 MB** ("Image(s) exceed the 3 MB limit"). NG code keeps 5 MB (`shared/lib/attachments.ts:13`).
- Old docs and NG docs (`how-tos/chat-conversations/attach-files.mdx` "Where attached files go") say the bucket is `attachments`; NG uses **`chat-attachments`** (`internal/infra/storage/runtime_artifact_object.go:299`) → docs drift.
- NG docs give no limits ("configured per deployment… the composer's error message names the limit"), so the NG expectation for step 3 is that error message.

Control for J5: `specs/ctrl-attach-doc.js` — the same question in fresh chats with (a) PDF + PNG, (b) PNG + PDF, (c) a .txt alone, (d) the PDF alone. It separates "the model can't read PDFs" from "the PDF is lost when an image follows it". The #3348 image risk is avoided on purpose with a 133-byte PNG.
