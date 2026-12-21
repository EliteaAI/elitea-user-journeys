---
id: "UJ-CHAT-012"
title: "Make an image and a file in chat"
priority: "1"
area: "chat"
feature: "chat"
round_journey: "J12"
spec: "specs/chat/journeys/UJ-CHAT-012-image-and-file-in-chat.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0679, 0424, 0680, 0681"
written: "2026-12-09 marara-h"
report: "reports/chat/2026-12-09-marara-h.md"
---

# UJ-CHAT-012 — Make an image and a file in chat

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Make an image and a file in chat: turn Image creation on, get an image, view / download / delete it, from a chat and an agent; Data Analysis turns a CSV into a table and a chart; an outside image; the chat keeps working after a model switch |
| Old app path | + → Modules → Image Creation / Data Analysis; thumbnail hover Download / Remove; full-size modal; Artifacts › attachments |
| Old TMS / auto cases | ELITEA-0679, 0424, 0680, 0681 |
| NG app equivalent | + → Modules (`plus-submenu-item[data-item-key=image_generation / data_analysis]`); `skipped-capabilities-notice`; Artifacts › `chat-attachments`; composer chip **∞ To completion** `chat-run-to-completion-toggle` (`aria-pressed`) |
| Spec | [`UJ-CHAT-012-image-and-file-in-chat.js`](../../specs/chat/journeys/UJ-CHAT-012-image-and-file-in-chat.js) · `./run.sh UJ-CHAT-012` from `specs/chat/` |
| Evidence (latest run) | [UJ-CHAT-012 evidence](../../evidence/chat/UJ-CHAT-012.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/chat.md) |

Goal: *"I ask the chat for a picture or a chart and get a real file I can look at, download, keep or delete, from a plain chat or an agent, and the chat keeps working afterwards."*
Not repeated here: files sent in (UJ-CHAT-005), an agent writing to a bucket with the Artifact toolkit (UJ-ARTIFACT-014), sending the image to Jira (UJ-CHAT-018). Old TMS: ELITEA-0679 (happy path, chat + agent), 0424 (follow-ups after an image across models), 0680 (sizes), 0681 (no blank thumbnails); 0680 and 0681 are parametrised across models and sizes, only their base case is in the steps.

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Setup: agent `QA5-Painter-<run>` with Image creation on (API); markers carry the run stamp. Before **every send** (steps 2, 6, 8, 9, 10) check the composer's **∞ To completion** chip: if Run to completion is on, turn it off | agent 343, `meta.internal_tools: [image_generation]` | — | [j12-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-0.png) |
| 1 | New chat → turn **∞ To completion** off (on by default) → + → **Modules** | rows Image Creation "Generate images from the chat.", Data Analysis "Perform Pandas-based data analysis on uploaded files.", Elitea Builder, Ask User, Planner, Python Sandbox, Swarm Mode, Smart Tools Selection, Web Search; Image Creation off → switched on ([j12-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j12-1.png), [j12-1-on.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j12-1-on.png)) | To completion is off (tooltip "Run to completion is off. The run stops at a limit and waits for you."); Image creation and Data Analysis listed; Image creation on and the deployment can run it (NG docs `menus/chat.mdx:146`: a module the deployment can't run shows disabled with its reason) | [j12-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-1.png) |
| 2 | Check **∞ To completion** is still off (turn it off if it is on), send the image prompt (below) | chips "ImageGen: generate_image · 21.2s" and the model; a 1024x1024 lighthouse thumbnail inline with `Ref: QA5-C12-OLD` ([j12-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j12-2.png)) | To completion off; the reply shows the generated image and the marker; no "tools were not available" notice | [j12-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-2.png) |
| 3 | Click the image | modal titled `image_<stamp>.png` with Download image, Remove attachment, Close modal; Escape doesn't close it ([j12-3-full.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j12-3-full.png)) | a full-size view with the file name, Download and Delete | [j12-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-3.png) |
| 4 | **Download** | `image_20261214192335119.png`, PNG 1024x1024 (the thumbnail also has hover buttons Download image / Remove attachment, [j12-3-hover.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j12-3-hover.png)) | a `.png` file is saved | [j12-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-4.png) |
| 5 | Artifacts › attachments bucket › the chat's folder | `attachments/a2d387a3-…/image_20261214192335119.png` ([j12-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j12-13.png)) | the chat's folder lists the `.png` (the NG bucket is `chat-attachments`, see J5) | [j12-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-5.png) |
| 6 | New chat; turn **∞ To completion** off if it is on → + → Agents → `QA5-Painter-<run>`, ask for a yellow sailboat image | "ImageGen: generate_image · 18.1s"; `yellow_sailboat_<stamp>.png` inline; `Ref: QA5-C12A-OLD` ([j12-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j12-11.png)) | To completion off; the agent's reply shows the image and its marker | [j12-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-6.png) |
| 7 | Delete the agent's image (storage checkbox left off), reload | "Delete confirmation · Are you sure to delete the /attachments/<uuid>/yellow_sailboat_….png? · Also delete from attachment storage · Cancel / Delete"; the image is gone, also after a reload; the reply text stays ([j12-4-delete.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j12-4-delete.png), [j12-4-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j12-4-reload.png)) | a confirm names the file and offers the storage checkbox; the image is gone after a reload, the text stays | [j12-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-7.png) |
| 8 | New chat; turn **∞ To completion** off if it is on → Data Analysis on, attach `qa5-sales-<run>.csv`, ask for a table and a bar chart PNG | "Attachments: read_multiple_files", "Data Analysis: pandas_analyze_data"; table East 150 / North 120 / South 80 / West 50 with **Download as xlsx**. With the model on Auto the chart failed ("model is set to Auto without an execution-thread context"); on Claude Haiku 5.5 the chart was saved, but its inline image points at `http://pylon_main:8080/…` and doesn't load ([j12-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j12-9.png), [j12-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j12-10.png)) | To completion off; the table in that order; the chart offered as a `.png` (link or image) | [j12-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-8.png) |
| 9 | New chat; turn **∞ To completion** off if it is on → ask for the markdown `![qa5 external cat](https://upload.wikimedia.org/…/Cat03.jpg)` | the `<img>` is kept but doesn't load: the alt text "qa5 external cat" shows, no link ([j12-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j12-12.png)) | To completion off; ⚠ NG docs `menus/chat.mdx` "Images in answers": an image from a site the admin didn't allow shows as a link with its description, not loaded | [j12-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-9.png) |
| 10 | Back in the image chat: check **∞ To completion** and turn it off again if reopening the chat turned it on; a follow-up, then switch the model twice with a follow-up each, To completion still off before each send (ELITEA-0424) | Bedrock-GPT-6-Luna describes the lighthouse; **Anthropic Claude Haiku 5.5**: "the dominant colors are red, green and sky blue" `Ref: QA5-C12M1-OLD`; **Bedrock-GPT-5.6-Terra**: "Lighthouse" `Ref: QA5-C12M2-OLD`; no error ([j12-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j12-5.png), [j12-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j12-7.png), [j12-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j12-8.png)) | To completion off before each follow-up (also after the model switches); each follow-up is answered with its marker, no error | [j12-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-012-10.png) |

Image prompt (step 2): "Generate one image: a red lighthouse on a green hill, flat cartoon style, size 1024x1024. Do not ask questions. After the image, end your reply with a line that is exactly: Ref: QA5-C12-<run>".

⚠ Edited 2026-12-21 (marara-h): NG has **∞ To completion** in the composer, on by default (`runChoice.ts`); the old app has no such control. With it on a turn can carry on by itself ("Continued automatically"), so a step could read an extra turn instead of the reply it asked for. The journey turns it off in every new chat (steps 1, 6, 8, 9) and checks it is off before every send; the choice is per chat and in memory only, so step 10 checks it again after reopening the image chat and after each model switch.

Docs vs observed:
- Old docs `modules/image-generation.mdx`: "Press Escape or click outside to close" the full-size view; the old modal doesn't close on Escape (it has a Close button). Minor, old app.
- Old docs `modules/data-analysis.mdx`: "Charts are saved as PNG files … The AI assistant will provide links to view or download these files"; the old reply embeds the chart as an image with an internal address that doesn't load, and with the model on Auto the chart step fails. The table works. ⚠ old-app issue, not an NG expectation.
- NG docs `menus/internal-tools.mdx`: images go to the conversation's `attachments` bucket; the NG chat bucket is `chat-attachments` (same drift as J5).
- NG docs `deployment/configuration.mdx`: Image creation needs `global.imageGenerationModel`; without it the toggle shows disabled with "No image model is configured for this deployment".

Control for J12: step 8 (Data Analysis in the same project and session returns a table and a file) separates "chat modules are broken" from "the image module can't run here". For D36: demo's `GET /elitea_core/runtime_capabilities` answers `image_generation: false`, and the reply's notice gives the same reason, so the image steps fail because the deployment has no image model, while the toggle still offers it (#3362, fix on main not deployed). For D37: demo's platform settings route returns no `markdown_image_mode`, so the web app applies `open` (`imagePolicy.ts:56`).

Old-app fixtures: agent `QA5-Painter-OLD` 343 (version 480); chats 1166 (image + model switch), 1167 (data analysis), 1168 (agent image, deleted from the chat only), 1169 (external image).
