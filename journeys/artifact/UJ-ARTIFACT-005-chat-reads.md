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

**Preconditions.** A project where the user may create buckets, toolkits and agents; English UI; Chrome; a default chat model that can call tools. Test data: bucket `qa5-facts-<run>` with `qa5-facts.txt` (the line `Seal: ART-<run>`); an agent with the Artifact toolkit on that bucket; a small local file `qa5-d.txt` to attach. Created over the API before the steps (not a user step) and deleted afterwards.

| Step | What the user does | Expected result | Old app — observed |
|---|---|---|---|
| 1 | In the agent chat ask: "Use the Artifact toolkit read_file tool: read `qa5-facts.txt` and quote its Seal line" | The reply contains `Seal: ART-<run>` | the agent reads the bucket file only when the toolkit is named; otherwise it looks in the chat's own storage and says the file is missing |
| 2 | Attach `qa5-d.txt` to a chat message and send it | The message shows the attachment | as expected |
| 3 | Open Artifacts and the chat attachments bucket | A folder named with the conversation id holds `qa5-d.txt` | the bucket is `attachments` in the old app and `chat-attachments` in the new one |

Observed (old app): "Read the file qa5-c.txt and quote its Ref line" → the agent called **Attachments: list_files** three times (the chat storage) and answered it could not find the file. After naming the toolkit ("Use the QA5-art-tk-<run> toolkit read_file tool (not Attachments)…") it quoted `Ref: ART-<run> second`. Attaching `qa5-d.txt` in chat and asking for its Ref line gave `Ref: ART-<run> d`, and the file is stored in bucket `attachments` at `<conversation_uuid>/qa5-d.txt` (visible over the API; its listing in the Artifacts UI was not opened). Spec note: phrase the prompt to name the toolkit, otherwise the run measures model choice, not the product.
Control: if the agent can't read, read the file through the Artifact toolkit's test panel to separate model from toolkit.

Note 2026-12-18 (NG checks, not bugs): (1) The bucket name `chat-attachments` is a deliberate constant in the new platform (`DefaultAttachmentBucket` in `runtime_artifact_object.go`), unlike `attachments` in the old app; the step 3 expectation already uses it. (2) Probe without naming the toolkit (prompt "Read the file qa5-facts.txt and quote its Seal line exactly.", agent instructions not naming the toolkit; temporary spec edit, not kept), run 12180919: the NG agent read the bucket file and quoted the Seal line, where the old app looked in the chat storage and said the file was missing. No deviation to report; the spec keeps the prompt that names the toolkit.
