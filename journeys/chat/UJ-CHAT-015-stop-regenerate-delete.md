---
id: "UJ-CHAT-015"
title: "Recover from a reply I stopped or don't want"
priority: "2"
area: "chat"
feature: "chat"
round_journey: "J3"
spec: "specs/chat/journeys/UJ-CHAT-015-stop-regenerate-delete.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-2186, ELITEA-0418, ELITEA-2116"
written: "2026-12-15 factory"
report: "reports/chat/2026-12-15-factory.md"
---

# UJ-CHAT-015 — Recover from a reply I stopped or don't want

Priority **2** · old app **WORKS**

| | |
|---|---|
| Goal | Recover from a reply I stopped or don't want — stop mid-stream, keep partial text, Regenerate, then Delete (Cancel keeps, confirm removes reply + question) |
| Old app path | Stop button; Regenerate; Delete → "Delete confirmation" |
| Old TMS / auto cases | ELITEA-2186, ELITEA-0418, ELITEA-2116 |
| NG app equivalent | stop button; Regenerate; ⋯ › `answer-delete` → `chat-delete-confirm-dialog` |
| Spec | [`UJ-CHAT-015-stop-regenerate-delete.js`](../../specs/chat/journeys/UJ-CHAT-015-stop-regenerate-delete.js) · `./run.sh UJ-CHAT-015` from `specs/chat/` |
| Evidence (latest run) | [UJ-CHAT-015 evidence](../../evidence/chat/UJ-CHAT-015.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/chat.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Setup: none | — | — | [j3-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-015-0.png) |
| 1 | New chat; ask for a long story ending `Ref: QA5-C15A-<run>`; press **Stop** while it streams | stopped reply keeps its partial text, no marker ([j15-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j15-3.png)) | the reply keeps partial text and does not contain the marker; composer is usable again | [j3-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-015-1.png) |
| 2 | **Regenerate** the stopped reply | full reply ending with the marker, still one question ([j15-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j15-6.png)) | a full reply with the marker; still 1 turn | [j3-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-015-2.png) |
| 3 | Delete → dialog → **Cancel** | dialog "Delete confirmation"; Cancel keeps reply and question ([j15-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j15-4.png), `old/j15-5.yml`) | dialog shown; after Cancel the question and reply are still there | [j3-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-015-3.png) |
| 4 | Delete → confirm | reply and question gone ([j15-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j15-8.png)) | the reply and its question are gone | [j3-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-015-4.png) |
| 5 | Reload | marker not in the chat (`old/j15-9.yml`) | after reload the marker is not shown | [j3-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-015-5.png) |

Docs vs observed: none.
Control for J3: the same Delete in an agent chat — only if a step fails.
