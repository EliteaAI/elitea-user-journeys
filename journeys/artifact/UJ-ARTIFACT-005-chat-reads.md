---
id: "UJ-ARTIFACT-005"
title: "Use bucket content in chat"
priority: "1"
area: "artifact"
feature: "artifacts"
round_journey: "J5"
spec: "specs/artifact/journeys/UJ-ARTIFACT-005-chat-reads.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-… read-file and image-vision cases"
written: "2026-12-02 dzianisslava"
report: "reports/artifact/2026-12-02-dzianisslava.md"
---

# UJ-ARTIFACT-005 — Use bucket content in chat

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Use bucket content in chat: chat attachment lands in the bucket; an agent reads a stored text/image file and answers from it |
| Old app path | chat attach → `attachments` bucket; `artifacts-toolkit-read-file` (41), `image-vision-user-prompt` |
| Old TMS / auto cases | ELITEA-… read-file and image-vision cases |
| NG app equivalent | chat attach; agent with Artifact toolkit reads file; `chat.artifacts-*` e2e |
| Spec | [`UJ-ARTIFACT-005-chat-reads.js`](../../specs/artifact/journeys/UJ-ARTIFACT-005-chat-reads.js) · `./run.sh UJ-ARTIFACT-005` from `specs/artifact/` |
| Evidence (latest run) | [UJ-ARTIFACT-005 evidence](../../evidence/artifact/UJ-ARTIFACT-005.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/artifact.md) |

| Step | Action (UI) | Old app — documented (TMS) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed bucket with `qa5-facts.txt` (marker `Seal: ART-<run>`) and an agent with the Artifact toolkit (API) | — | fixtures exist | [j5-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-0.png) |
| 1 | Agent chat: "read `qa5-facts.txt` and quote its Seal line" | read-file cases | reply contains `Seal: ART-<run>` | [j5-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-1.png) |
| 2 | Attach a small image/file to a chat message and send | chat attachment files accessible in chat | message shows the attachment | [j5-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-2.png) |
| 3 | Open `/artifacts` → `chat-attachments` bucket (`attachments` in the old app) | attachments land under `<conversation uuid>/` | a folder named by the conversation uuid contains `qa5-d.txt` | [j5-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-005-3.png) |

Observed (old app): "Read the file qa5-c.txt and quote its Ref line" → the agent called **Attachments: list_files** three times (the chat storage) and answered it could not find the file. After naming the toolkit ("Use the QA5-art-tk-<run> toolkit read_file tool (not Attachments)…") it quoted `Ref: ART-<run> second`. Attaching `qa5-d.txt` in chat and asking for its Ref line gave `Ref: ART-<run> d`, and the file is stored in bucket `attachments` at `<conversation_uuid>/qa5-d.txt` (visible over the API; its listing in the Artifacts UI was not opened). Spec note: phrase the prompt to name the toolkit, otherwise the run measures model choice, not the product.
Control: if the agent can't read, read the file through the Artifact toolkit's test panel to separate model from toolkit.
