---
id: "UJ-CHAT-009"
title: "Answer the model's clarifying questions"
priority: "1"
area: "chat"
feature: "chat"
round_journey: "J9"
spec: "specs/chat/journeys/UJ-CHAT-009-answer-clarifying-questions.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-2840…2854 (7 critical), 2789–2791, 4955; `test_chat_ask_user_while_away`"
written: "2026-12-09 marara-h"
report: "reports/chat/2026-12-09-marara-h.md"
---

# UJ-CHAT-009 — Answer the model's clarifying questions

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Answer the model's clarifying questions: turn Ask User on for chats, answer a 3-question card (single, multi, optional free text), get a reply built from the exact answers, find it after a reload, leave a waiting chat and come back |
| Old app path | Settings › General › **Default Modules** › Ask User (Chats / Agents); card "1/3" ‹ ›, **Skip** / **Continue**, "Your option" |
| Old TMS / auto cases | ELITEA-2840…2854 (7 critical), 2789–2791, 4955; `test_chat_ask_user_while_away` |
| NG app equivalent | Settings › General › **Default Modules** (`default-module-ask_user-chat`, #3716); chat + → **Modules** → Ask User (`plus-menu-tools` → `plus-submenu-item[data-item-key=ask_user]`); card `hitl-answer-*` (progress, option-q-o, other, optional, back, next, submit); summary `ask-user-answer-summary`; row `conversation-activity-glyph[data-kind=needs_you]`; composer chip **To completion** (`chat-run-to-completion-toggle`, `aria-pressed`) |
| Spec | [`UJ-CHAT-009-answer-clarifying-questions.js`](../../specs/chat/journeys/UJ-CHAT-009-answer-clarifying-questions.js) · `./run.sh UJ-CHAT-009` from `specs/chat/` |
| Evidence (latest run) | [UJ-CHAT-009 evidence](../../evidence/chat/UJ-CHAT-009.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/chat.md) |

Goal: *"I let the assistant ask me what it needs instead of guessing: I turn Ask User on for chats once, answer its questions on a card, and get an answer built from exactly what I picked."*
Precondition (from the user, 2026-12-14): Settings › General › Default Modules › **Ask User** is on for **Chats** (the Agents column is for agent chats, not part of this journey).
Updated 2026-12-19 (user): NG Settings › General now has **Default Modules** (#3716). A module switched on there for **Chats** shows as on in a new chat's + → **Modules**; a module left off there stays off in a new chat until the user turns it on in + → **Modules**. NG's **To completion** chip in the composer is on by default, so a run can continue without waiting for the person. The user turns it **off** in each chat of this journey (steps 3, 13, 14) before sending the trip prompt, so the run stops and waits for the card.
Not repeated here: Ask User in a builder chat (UJ-SKILL-013 steps 1 and 5), agent chats, headless `auto_skip` (ELITEA-2846, API only).

| Step | Action (UI) | Old app — observed (dev.elitea.ai) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Setup: none (nothing seeded); markers carry the run stamp | — | — | [j9-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-0.png) |
| 1 | Settings › General › **Default Modules** → **Ask User** on under **Chats** | table Module / Chats / Agents; row "Ask User — Allow agents to ask you clarifying questions instead of guessing."; Chats on, Agents off; a switch saves at once ([j9-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j9-1.png)) | the Default Modules table (Module / Chats / Agents) has an Ask User row; its Chats switch turns on and saves at once (#3716) | [j9-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-1.png) |
| 2 | Reload Settings › General | switch still on | Ask User / Chats still on | [j9-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-2.png) |
| 3 | **New chat** → **+ → Modules**; then turn **To completion** off in the composer toolbar | the Modules badge counts the inherited Ask User; chat meta `[elitea_builder, ask_user]` | Ask User in a new chat follows Settings › General › Default Modules › Ask User / Chats: on there (step 1) → already on here; off there → off here, not turned on by itself (**D24**, #3935, if it differs; then it is turned on here for the rest of the journey). The **To completion** chip is off after one click (`aria-pressed=false`) | [j9-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-3.png), `j9-3-modules.png` |
| 4 | Send the trip prompt (below) | step chips "Skill Search", "Ask User: ask_user"; the card appears under the reply ([j9-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j9-4.png)) | the run pauses; a question card appears under the reply | [j9-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-4.png), `j9-4-card.png` |
| 5 | Question 1 (required, single choice) | header "CITY", "1. Which city?", stepper **1/3** with ‹ (disabled) and ›; radios Oslo / Tromso / Bergen; "Your option" field; **Skip** ([j9-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j9-5.png)) | "Question 1 of 3"; option buttons Oslo / Tromso / Bergen; no **Back**; **Next** disabled until answered; "Type another answer…" when the model allows other | [j9-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-5.png) |
| 6 | Pick Tromso, pick it again, then pick Bergen | a pick moves **straight to question 2**; back on 1 the button reads **Continue**; a second click on Tromso doesn't clear it ([j9-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j9-6.png)) | Tromso picked → Next enabled; a second click clears it → Next disabled; Bergen → only Bergen picked, Next enabled | [j9-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-6.png) |
| 7 | **Next** → question 2 (multiple choice): Food, Hiking, untick Hiking, tick it again | "2. Which topics interest you?" **2/3**, checkboxes; Food + Hiking ticked; Skip → Continue ([j9-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j9-7.png)) | "Question 2 of 3"; Food and Hiking picked | [j9-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-7.png) |
| 8 | **Back** → question 1, then **Next** | ‹ → Bergen still checked; › → Food, Hiking still checked ([j9-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j9-8.png)) | Bergen kept; Food and Hiking kept | [j9-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-8.png), `j9-8-back.png` |
| 9 | **Next** → question 3 (optional free text), type `QA5-NOTE-<run>` | "3. Any optional note?" **3/3**, › disabled; Skip → Continue after typing ([j9-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j9-9.png)) | "Question 3 of 3", "(optional)"; **Send answer** only on the last step, enabled with the note empty | [j9-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-9.png) |
| 10 | **Send answer** (old: **Continue**) | the run resumes; once it ends (reload) the reply shows the Q/A summary "1. Which city? Bergen · 2. … Food, Hiking · 3. … QA5-NOTE-OLD" and `ASK-OLD city=Bergen topics=Food,Hiking note=QA5-NOTE-OLD` / `Ref: QA5-C9-OLD` ([j9-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j9-10.png), [j9-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j9-11.png)) | the card is gone; the answers summary shows under the reply (**D25**: only after a reload); the reply is `ASK-<run> city=Bergen topics=Food,Hiking note=QA5-NOTE-<run>` + `Ref: QA5-C9-<run>` | [j9-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-10.png), `j9-10-reply.png` |
| 11 | Reload | summary and reply kept, no card | summary there, no card, reply and marker kept | [j9-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-11.png) |
| 12 | Follow-up "Repeat my city in one word" | "Bergen", no new card ([j9-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j9-12.png)) | the reply says Bergen; no new card | [j9-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-12.png) |
| 13 | New chat (Ask User on from the default, **To completion** off), same prompt; leave it for another chat while it waits; come back and answer | the row shows the running icon "Generating…" (no separate waiting mark); on return the card is there and can be answered; reply `ASK-OLD2 city=Bergen …` `Ref: QA5-C9W-OLD` ([j9-13-row.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j9-13-row.png), [j9-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j9-13.png)) | the row shows the **needs you** mark (title "Needs your input", group caption "1 needs you"); on return the card can be answered; reply `city=Oslo` + `Ref: QA5-C9W-<run>` (ELITEA-4955) | [j9-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-13.png), `j9-13-row.png` |
| 14 | Control: Settings › General › Default Modules › Ask User / Chats **off** → new chat → + → Modules (Ask User off; turn it off if it is on), **To completion** off → same prompt | Chats switch off → new chat, Modules badge 1, no card: "I can't call an ask_user tool in this chat, but you can answer these here: …" ([j9-14-off.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j9-14-off.png), [j9-14.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j9-14.png)) | Settings switch off; + → Modules: Ask User off in the new chat; no card (**D47**, [#4109](https://github.com/elitea-ng/elitea-platform/issues/4109): a card still appears); the model answers in plain text and the chat does not hang (ELITEA-2780) | [j9-14.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-14.png), `j9-14-reply.png` |
| 15 | Clean-up: put the project default back | Chats switch back on ([j9-15.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/old-j9-15.png)) | Settings › General › Default Modules › Ask User / Chats is back to its state before step 1 | [j9-15.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-009-15.png) |

Trip prompt (steps 4, 13, 14): "Plan my trip. Before you answer, call the ask_user tool exactly once with these 3 questions: id city - single choice Oslo / Tromso / Bergen, required; id topics - multiple choice Food / Museums / Hiking; id note - free text, optional. After my answers reply on one line: ASK-<run> city=<city> topics=<comma list> note=<note> and end with a line that is exactly: Ref: QA5-C9-<run>" (`C9W` in step 13, `C9C` in step 14).

Docs vs observed:
- Old TMS ELITEA-2843/2844/2851/2852 (Skip; "all skipped → the model asks in plain text"): the old app has **Skip**; NG has none. A required question blocks Next, an optional one can stay empty (`AnswerQuestionsControl.tsx`). Parity difference.
- The old app moves to the next question as soon as a single-choice option is picked; NG waits for **Next** and lets a second click clear the pick. Parity difference.
- NG docs `menus/settings/project-settings.mdx:10` describe a **Default Modules** section in Settings › General. NG has it since #3716 (`pages/settings/DefaultModules.tsx`). D23 is closed.
- NG **To completion** (Run to completion, ADR-0045) is on by default (`features/unattended/model/runChoice.ts` `defaultChoice`). The old app has no such chip. The journey turns it off so the card waits for the person.
- NG docs `menus/chat.mdx` §Modules list image creation, data analysis, planner… but not Ask User; the NG + → Modules list has it. Docs drift.
- ELITEA-2853 (Cancel on the card): no Cancel in either app.

Control for J9: step 14 (Ask User off, same prompt → no card) separates "the card is broken" from "the model didn't call ask_user". For D25: `specs/diag-j9e.js` answers a waiting chat opened from its link, and there the summary appears without a reload (8 s), so D25 is limited to a card answered in the same live session that sent the prompt.

Fixtures (run `12141751`): demo project 19, chats 116 (main) and 117 (step 13), plus the step-14 control chat in Today; diag/earlier-run chats 101–115. Old app: chats 1154, 1156, 1158 in project 6.
