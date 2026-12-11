---
id: "UJ-CHAT-003"
title: "Fix a reply I don't like"
priority: "1"
area: "chat"
feature: "chat"
round_journey: "J3"
spec: "specs/chat/journeys/UJ-CHAT-003-fix-a-reply.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "chat-interface edit criticals, ELITEA-0418; `test_chat_regenerate_last_response_only`, `test_chat_regenerate_new_response`"
written: "2026-12-09 marara-h"
report: "reports/chat/2026-12-09-marara-h.md"
---

# UJ-CHAT-003 — Fix a reply I don't like

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Fix a reply I don't like: edit my last message and get a new answer, regenerate the last reply, copy it, delete it; NG only: fork from an older reply into a new chat and continue there |
| Old app path | own message: Copy markdown / Copy text / **Edit the message and regenerate answer**; reply: Read out / Copy / **Regenerate** / **Delete** (last turn only) |
| Old TMS / auto cases | chat-interface edit criticals, ELITEA-0418; `test_chat_regenerate_last_response_only`, `test_chat_regenerate_new_response` |
| NG app equivalent | message rows: user `message-fork` + Edit; reply Regenerate + `answer-more-actions` → `answer-delete` / `message-fork`; `chat-delete-confirm-dialog`; `chat-forked-from` |
| Spec | [`UJ-CHAT-003-fix-a-reply.js`](../../specs/chat/journeys/UJ-CHAT-003-fix-a-reply.js) · `./run.sh UJ-CHAT-003` from `specs/chat/` |
| Evidence (latest run) | [UJ-CHAT-003 evidence](../../evidence/chat/UJ-CHAT-003.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/chat.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Setup: none (the chat is the journey, created in the UI) | — | — | [j3-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-003-0.png) |
| 1 | New chat; turn 1 (sea poem, `Ref: QA5-C3A-<run>`), then turn 2 (moon, `Ref: QA5-C3B-<run>`) | both answered with their markers ([j3-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j3-2.png)) | both replies carry their markers | [j3-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-003-1.png) |
| 2 | While turn 2 streams, look at the actions | no Edit button on the question while the reply runs (`notes/j3-old-stream.yml`) | no Edit on any message and no Regenerate while the reply streams | [j3-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-003-2.png) |
| 3 | Settled: which message has which action | Edit only on the last question; Regenerate + Delete only on the last reply (`old/j3-2.yml`) | Edit only on **my last** message; Regenerate and ⋯ › Delete only on the **last** reply | [j3-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-003-3.png) |
| 4 | Edit my last message (stars, `Ref: QA5-C3E-<run>`) → **Save and apply** | the question is replaced, the new answer ends `QA5-C3E-OLD`, the moon turn is gone ([j3-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j3-3.png)) | the edited text replaces the question; a new reply with the C3E marker; the C3B question and reply are gone; still 2 turns | [j3-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-003-4.png) |
| 5 | **Regenerate** the last reply | reply text changes, same marker, no extra message ([j3-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j3-4.png)) | a new reply to the same question; text differs or stays valid, still 2 turns | [j3-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-003-5.png) |
| 6 | **Copy** the last reply | clipboard = reply text ([j3-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j3-6.png)) | clipboard holds the reply with its marker | [j3-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-003-6.png) |
| 7 | NG only: ⋯ › **Fork from here** on the **first** reply | — no equivalent (no conversation fork in EliteaUI@6e39a582a) | a new chat opens (new URL) with **Forked from <name>**, holding only turn 1 | [j3-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-003-7.png) |
| 8 | NG only: the Chats list | — | a row `<source name> (fork)` | [j3-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-003-8.png) |
| 9 | NG only: continue in the fork (ask for the marker of the first poem) | — | the reply answers from the copied history (`QA5-C3A-<run>`) | [j3-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-003-9.png) |
| 10 | NG only: **Forked from …** opens the source | — | the source still has its 2 turns and not the fork's follow-up | [j3-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-003-10.png) |
| 11 | Delete the last reply in the source → confirm | "Delete confirmation · Are you sure to delete the message?"; reply **and** its question gone ([j3-5-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j3-5-confirm.png), [j3-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j3-5.png)) | dialog **Delete message**; after confirm the reply and its question are gone; 1 turn left | [j3-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-003-11.png) |
| 12 | Reload the source | still 1 turn ([j3-5-reload.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j3-5-reload.png)) | still 1 turn after reload | [j3-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-003-12.png) |

Docs vs observed: NG docs (`menus/chat.mdx:158`) say your own messages have **Copy, Edit, Fork and Delete**; the diag on demo (`notes/diag-j3.json`) shows Copy · Edit · Fork, with no Delete on a user message. The spec records this as `info` (docs drift).
⚠ NG adds **Fork from here** (steps 7–10). These steps are NG-only and checked against the NG docs (`PLAN.md` §Review "J3 + Fork"). A fork of a fork stacks the suffix ("(fork) (fork)"): a UX finding, not checked here.
⚠ Old walk: the J2 skill `qa5-haiku-old` was still pinned in the old project, so turn 1's reply was a haiku with `QA5-C2K-OLD`. It doesn't change the action rules observed.

Control for J3: the same message actions in an **agent** chat (`specs/ctrl-agent-actions.js`, only if a step fails).
