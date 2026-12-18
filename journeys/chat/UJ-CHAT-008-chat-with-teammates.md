---
id: "UJ-CHAT-008"
title: "Work on a chat with teammates"
priority: "1"
area: "chat"
feature: "chat"
round_journey: "J8"
spec: "specs/chat/journeys/UJ-CHAT-008-chat-with-teammates.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-0391…0394, 0399, 4814, 4882; `test_team_chat_share_*`, `test_chat_mention_*`"
written: "2026-12-09 marara-h"
report: "reports/chat/2026-12-09-marara-h.md"
---

# UJ-CHAT-008 — Work on a chat with teammates

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Work on a chat with teammates: add teammates, mention them; Make public / Restrict access decide who can open it |
| Old app path | new chat + → **Invite Users**; saved chat: Participants **Only You** → **Share Chat** (Team / Externally); ⋯ Make public / Restrict access |
| Old TMS / auto cases | ELITEA-0391…0394, 0399, 4814, 4882; `test_team_chat_share_*`, `test_chat_mention_*` |
| NG app equivalent | Participants `participants-add-button` → `add-participants-dialog`; `@` `chat-user-mention-list`; ⋯ Make public / Restrict access; To completion chip `chat-run-to-completion-toggle` |
| Spec | [`UJ-CHAT-008-chat-with-teammates.js`](../../specs/chat/journeys/UJ-CHAT-008-chat-with-teammates.js) · `./run.sh UJ-CHAT-008` from `specs/chat/` |
| Evidence (latest run) | [UJ-CHAT-008 evidence](../../evidence/chat/UJ-CHAT-008.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/chat.md) |

Goal: *"I share a chat with teammates, mention them, and decide who can open it."*
Project: the team project **QA TEAM** (project ID **21**) on demo, where the owner and user B are members and B can log in in its own browser window (B = autotest_user_3, invited by the user). C = another member, no login. The journey runs in project 21: step 0.5 navigates to it.
Not repeated here: share by link with expiry (⋯ › Share by link, own journey) · the 6 sender/recipient role pairs of ELITEA-0399 · B's notifications (mention / "added to the chat", removed 2026-12-18: B's bell is not checked).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Setup: private chat with only you (API) in project 21; read B and C from the members | — | — | [j8-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-0.png) |
| 0.5 | Navigate to the team project: project switcher → **QA TEAM** (project ID 21), then Chats | — | the URL is `/app/21/chat`; QA TEAM is the selected project | `evidence/j8-0.5.png` |
| 1 | New chat, open **+** | last item **Invite Users** (user's image 1); gone once the chat has a message (image 2) | + lists the participant kinds; Invite Users present? → recorded (NG: absent) | [j8-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-1.png) |
| 2 | Open the chat; check the composer's **∞ To completion** chip: if Run to completion is on, turn it off; then Participants | USERS: **Only You** (no To completion control) | To completion is off (tooltip "Run to completion is off. The run stops at a limit and waits for you."); only you | [j8-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-2.png) |
| 3 | Type `@` | no list (ELITEA-0393) | no user list | [j8-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-3.png) |
| 3.5 | As B (own window): Chats list, then the chat's URL | not listed, refused | not listed; URL opens nothing | `evidence/j8-3.5-*-B.png` |
| 4 | ⋯ Make public → confirm | "Public conversation? Are you sure…" | confirm text; menu then shows Restrict access | [j8-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-4.png) |
| 4.5 | As B: list and URL | listed, opens | listed, opens | [j8-4.5-B.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-4.5-B.png) |
| 5 | ⋯ Restrict access → confirm | wizard of people with access | confirm text; Make public back | [j8-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-5.png) |
| 5.5 | As B: the URL again | refused | refused | [j8-5.5-B.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-5.5-B.png) |
| 6 | Add B | Only You → **Share Chat** → Team → pick B → Add → Save (images 3–6) | Participants › Add Participants lists members, search narrows to B, Add Selected → you + B | [j8-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-6.png) |
| 7 | Type `@` | list of chat users (ELITEA-0394) | B + Everyone; C (not in the chat) not listed | [j8-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-7.png) |
| 8 | First letters of B, pick with the mouse | `@B` inserted | `@B` inserted | [j8-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-8.png) |
| 9 | Add C; ` and `, `@`, letters, Enter | `@C` inserted | Participants you + B + C; input "@B and @C" | [j8-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-9.png) |
| 10 | Check **∞ To completion** is still off (turn it off if it is on), then Send | both mentions, no AI answer | To completion off; both mentions in history, no AI answer | [j8-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-10.png) |
| 11 | Your bell | no self-mention | no self-mention | [j8-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-11.png) |
| 12 | Reload | kept | B and C still participants, history kept | [j8-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-12.png) |

Fixtures (run `12141710`, retest): demo project 21, chat 316 `QA5-C8-12141710` (first run `12141606`: chat 313); B = user 84 (autotest user_3), C = user 37 (Aksana Bakovets).
