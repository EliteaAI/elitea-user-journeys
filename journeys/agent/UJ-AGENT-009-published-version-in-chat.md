---
id: "UJ-AGENT-009"
title: "Use a published agent in chat: choose its version, and keep working when versions are unpublished"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J9"
spec: "specs/agent/journeys/UJ-AGENT-009-published-version-in-chat.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0162, 0161, 0153, 0154"
written: "2026-12-10 AksanaBakovets"
report: "reports/agent/2026-12-10-AksanaBakovets-j9.md"
---

# UJ-AGENT-009 — Use a published agent in chat: choose its version, and keep working when versions are unpublished

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Use a published agent in chat: choose its version, keep working when versions are unpublished |
| Old app path | Chat → composer **+** → Agents → agent → version selector → send · owner ⋮ → Unpublish |
| Old TMS / auto cases | ELITEA-0162, 0161, 0153, 0154 |
| NG app equivalent | chat → plus → Agents → version selector menu; lifecycle menu Unpublish |
| Spec | [`UJ-AGENT-009-published-version-in-chat.js`](../../specs/agent/journeys/UJ-AGENT-009-published-version-in-chat.js) · `./run.sh UJ-AGENT-009` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-009 evidence](../../evidence/agent/UJ-AGENT-009.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

Goal: *"In a chat I already have, I add a published agent and pick the version I trust. It answers with that version, not the latest. If the owner unpublishes my version I'm told; if they unpublish everything the agent stops, but my history stays."*
Old TMS: ELITEA-0162, 0161, 0153, 0154 (0156/0157 icon in chat).
Old UI path: Chat → composer **+** → Agents → `elitea QA5-ver-pub-old` → version selector (`version selector menu`) → send. Owner: agent ⋮ → Unpublish, confirmation names the version.
New app entry: chat → participants → agent card version selector (`ParticipantItem.cards.tsx`); unpublish via the lifecycle menu (as in UJ-AGENT-004).

| Step | Action (UI) | Old app — observed | New app — expected (in UI) | Evidence |
|---|---|---|---|---|
| 0 | Seed over API: agent `QA5-ver-pub-old` with 3 versions; each ends with its own marker `Ref: VPUB-1` / `VPUB-2` / `VPUB-3` (v3 in lowercase `ref:`); a chat with one prior message | fixture exists (agent 73; versions 76 base, 77 v2, 79 v3, then published as 87, 86, 85) | fixtures exist | [j9-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-0.png) |
| 1 | Open the chat, add `QA5-ver-pub-old` as participant | added via composer **+** → Agents. Selector opens on **`base`** and lists 6 options: base, v2, v3 (draft), qa5-vpub-3, qa5-vpub-2, qa5-vpub-1 ([j9-chat-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/old-j9-chat-5.png)). Doc expectation was the latest published (V3) → **old app differs** | agent card shows the latest version | [j9-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-1.png) |
| 2 | Switch the version to V2, then V1 | switching to `qa5-vpub-2` sticks on reopen (`old/j9-chat-9.yml`). V1 not switched to in the walk | selector shows V1 | [j9-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-2.png) |
| 3 | Send "Who are you?" | reply on V2: "I'm ChatGPT, version two. Ref: VPUB-2"; selector stays on `qa5-vpub-2` (`old/j9-chat-11.yml`). V1 reply not observed | reply contains `Ref: VPUB-1`; selector still V1 | [j9-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-3.png) |
| 4 | New chat → add the agent → pick V2 → send → send a 2nd message | both replies carry `Ref: VPUB-2` ("I'm ChatGPT, an AI assistant. Ref: VPUB-2", "Hi again! Ref: VPUB-2"); selector stays V2 (`old/j9-s4-8.yml`). Old bug 0161 (revert to latest after the first request) **not reproduced** in this run | both replies contain `Ref: VPUB-2`; selector stays V2 | [j9-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-4.png) |
| 5 | Owner unpublishes V1; reopen the chat | Unpublish dialog: "Are you sure you want to unpublish QA5-ver-pub-old (version: qa5-vpub-1)? The agent will be removed from ELITEA Catalog immediately. Existing conversations using this agent version may be affected." (`old/j9-s5-5.yml`). Reopening the chat with V1 not observed as a separate state | notice that the version is unpublished; V1 not offered | [j9-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-5.png) |
| 6 | Unpublish V2 and V3; reopen the chat; try to add the agent again | all three unpublished (API: `draft`). Existing chat keeps its history (both `Ref: VPUB-2` replies, selector `qa5-vpub-2`). New chat's Agents list no longer offers `QA5-ver-pub-old` (`old/j9-s6-5.yml`). Sending to the removed agent **not tested** | history visible; agent can't be picked; sending to it doesn't invoke it | [j9-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-009-6.png) |

Control run: the same three versions in the owner's **own** agent test chat (no publishing) — markers per version prove the version selector itself works, so a failure in step 3/4 is specific to published participants. Not run in the old walk.
Corrected along the way: the plan's step 1 expectation (latest version shown) is **not** what the old app does; the selector defaults to `base`. Step 4's old bug 0161 did not reproduce on dev.elitea.ai 12-10. Step 6's "sending doesn't invoke it" was not checked.
Blocked and resolved during the walk: the first publish attempt by PAT was refused (`ai_validation_failed: User token not found`); the three versions were published through the UI wizard after a headed browser sign-in by the user (name and category chosen by the user: "Quality Assurance"). Unpublish was confirmed by the user by name for all three versions.
Fixtures (old app, project 761): agent `QA5-ver-pub-old` (id 73); versions base 76, v2 77, v3 79 (draft, after unpublish); published copies 87 (qa5-vpub-1), 86 (qa5-vpub-2), 85 (qa5-vpub-3). Chats: the step-4 chat (`Who are you?`, `Hi again!`) kept in project 761.

Result (new app, retest 2026-12-10, demo project 18): journey spec `specs/j9-published-version-in-chat.js` run `12102326` → **PASS** (fresh fixture `QA5-ver-pub-12102326`, agent 264, with `Ref: VPUB-n` markers, three versions published through the UI wizard).
- Step 1: the selector opens on `base` (a draft), as in the old app; recorded, not asserted. Step 2: V2, then V1, each sticks.
- Step 3: the reply is "I'm an AI assistant, version one. Ref: VPUB-1"; the selector stays on V1. Step 4: in a new chat on V2 both replies carry `Ref: VPUB-2`; bug 0161 does not reproduce.
- Step 5: after the owner unpublishes V1, the V1 chat shows "This agent has been unpublished and is no longer available. You can still read this conversation." (owner's own chat; D9/#3438 is about a consumer's chat, see J4). The version is renamed `<name>-v1-withdrawn-1`.
- Step 6: after V2 and V3 are unpublished, the V2 chat keeps both `Ref: VPUB-2` replies, with the same notice. The owner's picker still lists the agent (own agents), so "a consumer can't pick it" is not proven by this spec.
Spec fixes in this retest (tries 1–4 failed on them, not on the product): a `qa_parity` tag before each publish (validator critical "no tags defined"), the editor's own version picker `version-selector-trigger`, no Unpublish confirmation dialog, wait for the chat selector to update, chats reopened by URL (all are titled "New Chat"); step 1 "latest published" recorded instead of asserted.
Earlier run (agent 251, user-made, no markers): PARTIAL, `ctrl-j9-existing-agent` `12102219`, `ctrl-j9-unpublish-251` `12102229`.
New-app fixtures: agents 260–264 `QA5-ver-pub-<run>` from tries 1–5, all versions draft now (leftovers of tries 2–3 unpublished by `ctrl-j9-cleanup` `12102332`); agent 251 untouched. Evidence: `evidence/j9-*`.
