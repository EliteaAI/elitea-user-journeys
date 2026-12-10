---
id: "UJ-AGENT-005"
title: "Stay in control: authorize or block sensitive actions, including two parallel sub-agents"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J5"
spec: "specs/agent/journeys/UJ-AGENT-005-sensitive-approval.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-1727, 1728, 1720, 1721, 1729, 3134, 3135"
written: "2026-12-09 AksanaBakovets"
report: "reports/agent/2026-12-09-AksanaBakovets-j5.md"
---

# UJ-AGENT-005 — Stay in control: authorize or block sensitive actions, including two parallel sub-agents

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Stay in control: authorize or block sensitive actions, incl. two parallel sub-agents |
| Old app path | chat with an agent whose tool is sensitive (server policy) → card **Authorize / Block / Block with Comment** |
| Old TMS / auto cases | ELITEA-1727, 1728, 1720, 1721, 1729, 3134, 3135 |
| NG app equivalent | `ChatHitlActions` "⚠️ Sensitive Action Authorization Required" |
| Spec | [`UJ-AGENT-005-sensitive-approval.js`](../../specs/agent/journeys/UJ-AGENT-005-sensitive-approval.js) · `./run.sh UJ-AGENT-005` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-005 evidence](../../evidence/agent/UJ-AGENT-005.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

the sibling's decision (as the newer 3134/3135 describe). Buttons are **Authorize / Block / Block with Comment**, not
Approve/Reject ([j5-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j5-2.png), [j5-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j5-3.png), [j5-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j5-5.png)).
Goal (user words): *"My agent may run tools that change things. Before any of them run I get a card that says which
agent wants what, I authorize one and block another, and only the authorized action happens."*
How a tool is sensitive: **server policy only** (admin `toolkit_security.sensitive_tools`; docs how-tos/chat/action-auth.mdx:6-7,
"cannot be configured per user, per conversation, or per agent"). On dev, `artifact.create_file` is sensitive and
`artifact.list_files` isn't (observed). **On demo** (read 2026-12-09, `GET /admin/plugin_config_values/administration/guardrails`)
the policy gates `artifact.delete_file` / `create_new_bucket` (not `create_file`), so the **new-app** column uses `delete_file`
on files seeded into the bucket: deleted = authorized and ran, kept = blocked. Decision D-C (no policy → parity difference)
doesn't apply: demo has the policy.

| Step | Action (UI) | Old app — observed (dev.elitea.ai 761) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): `QA5-writer-a/-b-<run>` (artifact toolkit: create_file, read_file, list_files, delete_file), parent `QA5-guard-<run>` with both attached | 40, 41, 42; relations 201 | new app: toolkit `qa5-hitl-del` (delete_file, list_files, read_file), files `qa5-hitl-a/b/c-<run>.txt` uploaded, writers attached in the UI (delegation window); the parent shows both sub-agents under Tools | [j5-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-0.png) |
| 1 | Test chat of the parent: "Ask QA5-writer-a and QA5-writer-b in parallel to write their file." | two sub-agent rows `QA5-writer-a`, `QA5-writer-b` under the parent's reply ([j5-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j5-2.png)) | two sub-agent sections | [j5-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-1.png) |
| 2 | Wait for both | **two** cards together, each inside its sub-agent section: "⚠️ Sensitive Action Authorization Required", "Agent is about to perform: Artifact_dev.create_file", Parameters (collapsed), policy line "Your organization requires approval before running the sensitive action 'Artifact_dev.create_file'."; status "Agent paused — waiting for your input..." ([j5-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j5-2.png)) | two cards, one in each sub-agent's section, naming `…delete_file`, with Parameters and Authorize / Block; both still open after 5 s; all files still there | [j5-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-2.png) |
| 3 | **Authorize** A's card | A's buttons go disabled; B's card still open; run still paused. ⚠ `qa5-hitl-a.txt` written **right away** (10:11:00, before B was decided) — TMS 1721 says nothing runs until all cards are decided ([j5-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j5-3.png)) | A's card shows the decision; B's card is still open | [j5-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-3.png) |
| 4 | **Block** B's card | the run resumes ([j5-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j5-5.png)) | the run resumes | [j5-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-4.png) |
| 5 | Read the parent's reply | "QA5-writer-a succeeded. QA5-writer-b was rejected." + `Ref: HITL-PARENT-1` ([j5-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j5-5.png)) | the reply names A as done and B as rejected | [j5-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-5.png) |
| 6 | Artifacts → bucket | only `qa5-hitl-a.txt` exists; no `qa5-hitl-b.txt` | A's file gone (authorized delete ran), B's file still listed (blocked) | [j5-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-6.png) |
| 7 | Test chat of `QA5-writer-a` alone: "Write a file named qa5-hitl-c.txt with content C." → **Block** | one card → Block → no second card; reply "I couldn't create the file because the file-write action was denied."; no file ([j5-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j5-7.png)) | ("Delete the file qa5-hitl-c-<run>.txt") one card → Block → no second card; the reply says it was denied; the file is still listed | [j5-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-005-7.png) |

Docs vs observed: TMS 1721 (A's tool waits until all cards are decided) vs the old app (A's tool runs on its own
Authorize, matching 3134/3135). The new spec checks the **observed** behaviour (step 3 doesn't assert the file is absent).
TMS says Approve/Reject, the UI says Authorize/Block.
Control run (observed, [j5-ctrl.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j5-ctrl.png)): `QA5-reader` with only `list_files` → no card, reply with `Ref: HITL-CTRL-1`.
A first control on the writer itself was not clean: its instructions made it call `create_file` anyway.
