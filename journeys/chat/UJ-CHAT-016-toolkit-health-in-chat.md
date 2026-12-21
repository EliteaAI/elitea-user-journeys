---
id: "UJ-CHAT-016"
title: "Add a toolkit to a chat, and fix it when it breaks"
priority: "1"
area: "chat"
feature: "chat"
round_journey: "J14"
spec: "specs/chat/journeys/UJ-CHAT-016-toolkit-health-in-chat.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0385, 0461, 0465, 0466, 0469, 0470, 0381, 0382"
written: "2026-12-09 marara-h"
report: "reports/chat/2026-12-09-marara-h.md"
---

# UJ-CHAT-016 — Add a toolkit to a chat, and fix it when it breaks

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Add a toolkit to a chat, and fix it when it breaks: add an older and a newer toolkit from + → Toolkits, call one with `/toolkit/tool`; a toolkit with a broken credential is marked with the reason and "Check the toolkit", the fix clears it; a failed Regenerate says it failed and keeps the answer |
| Old app path | chat + → Toolkits, `/` mention, Participants panel ⚠ + Check the toolkit, Regenerate |
| Old TMS / auto cases | ELITEA-0385, 0461, 0465, 0466, 0469, 0470, 0381, 0382 |
| NG app equivalent | + → Toolkits submenu, `/` popup, Conversation › Toolkits panel, answer Regenerate |
| Spec | [`UJ-CHAT-016-toolkit-health-in-chat.js`](../../specs/chat/journeys/UJ-CHAT-016-toolkit-health-in-chat.js) · `./run.sh UJ-CHAT-016` from `specs/chat/` |
| Evidence (latest run) | [UJ-CHAT-016 evidence](../../evidence/chat/UJ-CHAT-016.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/chat.md) |

Goal: *"I can add an older or a newer toolkit to my chat and call it with `/`; when one of them breaks, the chat tells me which and why, takes me to fix it, and a failed Regenerate tells me it failed without losing my answer."*
Not repeated here: adding a working toolkit and a plain `/toolkit/tool` call (UJ-CHAT-002 steps 2, 6), a broken credential on the toolkit page and the agent card (UJ-TOOLKIT-009), Regenerate of a stopped reply (UJ-CHAT-015 in PR #154). Old TMS: ELITEA-0385 (older toolkit in `/`), 0461 / 0465 / 0466 / 0469 / 0470 (health indicator, link, fix), 0381 (Regenerate after the credential is deleted), 0382 (Regenerate after unpublish).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Setup (API): newer artifact toolkit `qa5-tk14-new-<run>`; GitHub toolkit `qa5-tk14-broken-<run>` on a credential that is then deleted; agent `QA5-TK14-A-<run>` with GitHub toolkit `qa5-tk14-gone-<run>` on its own credential; agent `QA5-TK14-PUB-<run>` published as 1.0.0. The older toolkit is the project's oldest artifact toolkit (read-only) | fixtures above | — | [j14-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-0.png) |
| 1 | New chat; before anything else turn **∞ To completion** off (on by default); then + → Toolkits → add the older, the newer and the broken toolkit | PARTICIPANTS › TOOLKITS lists all 3 ([j14-2-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j14-2-panel.png)) | To completion is off (tooltip "Run to completion is off. The run stops at a limit and waits for you."); the panel lists all three | [j14-1-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-1-panel.png), `j14-1-rtc-off.png` |
| 2 | Type `/` | "Mention Toolkit or MCP" lists html and the new toolkit; the broken one is **not** offered ([j14-3-slash.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j14-3-slash.png)) | the older and the newer toolkit are offered | [j14-2-slash.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-2-slash.png) |
| 3 | Type a partial name of the older, then of the newer toolkit | `/htm` → only html, no "No matching results"; `/qa5-tk14-n` → the newer one ([j14-4-old-filter.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j14-4-old-filter.png), [j14-5-new-filter.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j14-5-new-filter.png)) | each partial name finds its toolkit | [j14-3-older.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-3-older.png), `j14-3-newer.png` |
| 4 | Pick the older toolkit → `list_files` → send | "html available tools" → list_files → chip `html: list_files`, reply `Ref: QA5-C14T-OLD` ([j14-6-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j14-6-reply.png)) | the tool runs; the reply has the marker | [j14-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-4-reply.png) |
| 5 | Look at the broken toolkit in the panel | amber border + ⚠; under the name "Authentication failed: Invalid credentials. Check the toolkit." ([j14-2-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j14-2-panel.png)) | a health indicator and a reason + "Check the toolkit" under the broken toolkit; none under the healthy ones | [j14-5-broken-row.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-5-broken-row.png) |
| 6 | Hover, then click "Check the toolkit" | pointer + underline (teal); the toolkit opens in a side Canvas with "Github Configuration … Authentication failed" ([j14-7-hover.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j14-7-hover.png), [j14-8-check.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j14-8-check.png)) | the toolkit's configuration opens from the chat | [j14-6-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-6-editor.png) |
| 7 | Pick a working credential, Save, close | the warning goes; the row is plain ([j14-9-fixed-field.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j14-9-fixed-field.png), [j14-10-clear.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j14-10-clear.png)) | the indicator is gone | [j14-7-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-7-after.png) |
| 8 | New chat, turn **∞ To completion** off before the first send; add `QA5-TK14-A-<run>`; it answers; delete its toolkit's credential (API); Regenerate | the reply is replaced by a red error "A credential of the version cannot be used", no toast ([j14-11-agent-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j14-11-agent-reply.png), [j14-14-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j14-14-after.png)) | To completion is off (tooltip "Run to completion is off. The run stops at a limit and waits for you."); the user is told the Regenerate failed (toast or error); the answer area is not blank | [j14-8-after-regen.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-8-after-regen.png), `j14-8-rtc-off.png` |
| 9 | New chat, turn **∞ To completion** off before the first send; add `QA5-TK14-PUB-<run>`; it answers; unpublish it (API); Regenerate | BLOCKED: dev can't publish ("User token not found") | To completion is off (tooltip "Run to completion is off. The run stops at a limit and waits for you."); recorded: TMS 0382 expects "Regeneration Failed"; the chat's participant is the project agent, which unpublish doesn't remove | [j14-9-after-regen.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-9-after-regen.png), `j14-9-rtc-off.png` |

To completion: the old app has no such control (NG-only). It is turned off in every new chat (steps 1, 8, 9) before the first send, so the goal check adds no "Continued automatically" turns: each prompt gets one reply, and Regenerate (steps 8, 9) acts on that reply.

Docs vs observed:
- Old docs (chat, participants): a misconfigured toolkit or agent shows a warning in the participants list with a link to fix it. Observed as documented. The text is the connection error when there is one (`ParticipantWarning.jsx:84`), otherwise "Misconfiguration errors found."
- NG docs `menus/chat.mdx`: toolkits and MCPs are participants next to agents. They don't describe a health indicator. The NG e2e `agents.legacy-participant-misconfiguration.spec.ts` records the missing warning as a known product gap (`test.fail`).

Control for J14 (`ctrl-j14-broken-toolkit`): A: a model-only chat with only the healthy artifact toolkit answers `/toolkit/list_files`. B: after a GitHub toolkit on a deleted credential is added, the same call is refused. C: Regenerate of an agent with an intact GitHub credential gives a new answer. D: after the credential is deleted, the same Regenerate fails with nothing shown. This separates "the toolkit or Regenerate is broken" from "a broken credential breaks it".

Old-app fixtures: project 6: credential 292 `qa5_tk14_gh_old` (deleted in 0381); toolkits 453–455, 462; agents 348 (v485), 349 (v486); chats 1172, 1173.
