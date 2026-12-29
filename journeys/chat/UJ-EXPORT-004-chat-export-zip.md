---
id: "UJ-EXPORT-004"
title: "Export a chat with its attachments as ZIP and import it back"
priority: "2"
area: "chat"
feature: "chat"
round_journey: "— (draft)"
spec: "specs/chat/journeys/UJ-EXPORT-004-chat-export-zip.js"
old_status: "NOT WALKED"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "none found (check TMS before the first run)"
written: "2026-12-24 DzianisSlava (runs 2026-12-28, FAIL)"
report: "run 12281701 FAIL: steps 0-2 PASS (export with attachments gives a .zip); step 3 no Import chat in the new app, known defect elitea-ng/elitea-platform#4834; steps 4-5 skipped"
---

# UJ-EXPORT-004 — Export a chat with its attachments as ZIP and import it back

Priority **2** · old app **NOT WALKED** · status **DRAFT: spec written, not run**

| | |
|---|---|
| Goal | A user takes a chat with all attached and generated files and can bring it back |
| Docs | not in `import-export.mdx`; use `elitea.github.io/docs/chat/config-mnmt.mdx` (branch `mintlify`), "Export a Chat" and "Import a Chat" |
| Spec | [`UJ-EXPORT-004-chat-export-zip.js`](../../specs/chat/journeys/UJ-EXPORT-004-chat-export-zip.js) · `./run.sh UJ-EXPORT-004` from `specs/chat/` |
| Not repeated here | UJ-CHAT-011 covers Duplicate, export **without** attachments, Playback, Share by link and Archive; it never uses the Import entry. This journey adds export **with attachments** and the Import entry with attachment checkboxes; no step repeats a UJ-CHAT-011 step |

Note: elitea-ng/elitea-platform#3748 (closed) asked for this option in the new app; its menu label there is "Export with attachments (.zip)". Import in the new app: to verify.

| Step | Action (UI) | Old app | New app: expected (observable in UI) |
|---|---|---|---|
| 0 | Setup: chat `qa5-exp-chat-<run>` with an uploaded marker file and one agent-generated file (artifact toolkit on the chat agent) | not walked | the chat holds both attachments; the marker is in the transcript |
| 1 | Chat without files → ⋯ → **Export** | not walked | **With attachments** is disabled with a reason (to verify: the NG tooltip text) |
| 2 | Chat with files → ⋯ → **Export** → **With attachments** | not walked | one archive downloads; its extension is recorded (to verify: docs say `.zip`, import accepts `.zip.enc`) |
| 3 | **Import** at the top of the Chats list → that archive | not walked | the preview lists name, message count, export time and both attachments with checkboxes |
| 4 | **Import** | not walked | the imported chat opens by itself with its messages; the marker matches |
| 5 | Import again with one attachment cleared | not walked | the new chat holds only the selected file (to verify how the cleared one is shown) |

Unverified in this draft: the composer attachment input and the Import entry testids; the artifact write tool name; the preview fields and checkbox labels; the cleared-attachment handling; the maximum attachment size and the ~500 MB warning are not covered by these steps.

## NG observations (2026-12-28)

- The new chat row appears only after the first message.
- Attach is the plus menu, then Attach Files, then the native file chooser.
- "Export with attachments (.zip)" is disabled for a chat without files.
- The old app has "Import chat" in the Chats header; the new app has none (elitea-ng/elitea-platform#4834).