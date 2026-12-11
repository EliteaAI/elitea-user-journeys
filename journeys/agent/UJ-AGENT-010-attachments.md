---
id: "UJ-AGENT-010"
title: "Let the agent work on my files: switch attachments on, get an answer about the file, regenerate, switch off"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J10"
spec: "specs/agent/journeys/UJ-AGENT-010-attachments.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: ""
written: "2026-12-11 AksanaBakovets"
report: "reports/agent/2026-12-11-AksanaBakovets.md"
---

# UJ-AGENT-010 — Let the agent work on my files: switch attachments on, get an answer about the file, regenerate, switch off

Priority **1** · old app **WORKS**

| | |
|---|---|
| Spec | [`UJ-AGENT-010-attachments.js`](../../specs/agent/journeys/UJ-AGENT-010-attachments.js) · `./run.sh UJ-AGENT-010` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-010 evidence](../../evidence/agent/UJ-AGENT-010.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

Goal: *"I allow attachments on my agent, drop a code file into its chat and get an analysis that clearly comes from the file. Regenerate still sees the file. When I turn attachments off, nobody can attach anything."*
Old TMS: ELITEA-4788, 0128, 0117, 0118 · auto 4791, 4793.
Old UI path: agent → Tools → **+ Modules** → Attachments ON → Save → Test Agent → attach icon → file → send → Regenerate.
New app entry: agent → Tools panel `internal-tool-attachments` switch → Save → `agent-test-chat` attach button (`aria-label="attach files"`).

| Step | Action (UI) | Old app — observed | New app — expected (in UI) | Evidence |
|---|---|---|---|---|
| 0 | Seed over API: agent `QA5-files-<run>` (attachments off); the spec attaches `qa5_target.py` (class `Qa5MarkerParser`, function `qa5_checksum`) from a buffer | `QA5-files-old`, `internal_tools` without `attachments` | fixture exists | [j10-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-0.png) |
| 1 | Agent chat with attachments off | `attach files` **disabled**, tooltip "Attach Files (10 left)" ([j10-3-testpanel-off.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j10-3-testpanel-off.png)) | attach button disabled or absent | [j10-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-1.png) |
| 2 | Switch Attachments ON → Save → reload | Modules → Attachments checked; saved `internal_tools` has `attachments` | switch still ON after reload | [j10-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-2.png) |
| 3 | In chat: attach `qa5_target.py` | attach button enabled ([j10-8-on-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j10-8-on-chat.png)); attach itself not walked | file chip shown, no error | [j10-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-3.png) |
| 4 | Send "Summarize what this code does, name its class and function" | not walked (TMS 0128-7: reply references the code) | reply contains `Qa5MarkerParser` and `qa5_checksum` | [j10-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-4.png) |
| 5 | **Regenerate** the reply | not walked (TMS 0117: regenerate works after a non-image attachment) | new reply still contains `Qa5MarkerParser` | [j10-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-5.png) |
| 6 | Switch Attachments OFF → Save → chat → drop the file on the composer | `attach files` disabled again ([j10-11-off-chat.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j10-11-off-chat.png)) | attach button disabled; the dropped file is not attached | [j10-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-010-6.png) |

Control run: `specs/diag-attach-control.js` — a fresh agent with no `attachments` tool (saved state confirmed) shows the same enabled attach button, so step 1 is not caused by the journey's switch edit.
Result: verdict `KNOWN` → journey FAIL. D15 reproduces in 4 of 4 valid runs: with Attachments off the attach button stays enabled (steps 1 and 6), and a dropped file becomes a chip (step 6). Probable cause: the editor's `disableAttachments` (`features/agents/lib/hooks/useApplicationChat.hooks.ts:299`) does not reach the test chat, and the main-chat gate stands down on the agent page (`widgets/chat-box/ui/hooks/useChatBoxAttachmentsGate.ts`).
Parity difference: the old app puts Attachments inside the **+ Modules** menu; the new app shows it as a switch in the Tools panel.
Corrected along the way: step 6 first wrote into the hidden file input inside `.catch(() => {})`, which hid failures (run 1 "not attached" was not evidence); it now drops the file on the composer, as a user does. The plan's "a message says attachments are off" was dropped: the old app shows no message, only the disabled button.
Fixtures (run `12101957`, project 18): agent `QA5-files-12101957` 248 / version 271. Old app: `QA5-files-old` 74 / 80, left with Attachments off.
