# UJ-CHAT-008 — Work on a chat with teammates: latest run

**KNOWN** · run `12141710` · published 2026-12-14 13:19 UTC · marara-h · round · demo.elitea.ai 21 · journey verdict **PASS with defects** · old app **WORKS** · priority 1

Journey: [UJ-CHAT-008](../../journeys/chat/UJ-CHAT-008-chat-with-teammates.md) · spec: [UJ-CHAT-008-chat-with-teammates.js](../../specs/chat/journeys/UJ-CHAT-008-chat-with-teammates.js) · report: [2026-12-09-marara-h.md](../../reports/chat/2026-12-09-marara-h.md) · [history](../../history/chat/UJ-CHAT-008.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-008-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D19** reproduced · **D21** reproduced

## Step 0 ✔ Setup: a private chat with only you in it; read B and C from the project members


![UJ-CHAT-008-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-0.png)

## Step 1 ✔ New chat: open + (is there Invite Users?)

- ℹ NG + menu on a new chat (old app: Attach Files … MCPs, Invite Users) → "Attach Files 10 left Modules Agents Pipelines Toolkits MCPs Skills"
- ✔ + menu opens with the participant kinds → "Attach Files 10 left Modules Agents Pipelines Toolkits MCPs Skills"
- ℹ Invite Users in the NG + menu → "absent: users are added in Participants"

![UJ-CHAT-008-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-1.png)
![UJ-CHAT-008-1-plus.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-1-plus.png)

## Step 2 ✔ Open the chat: Participants shows only you

- ✔ Participants › users: only you → "Mariam Hakobyan M Mariam Hakobyan"

![UJ-CHAT-008-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-2.png)

## Step 3 ✔ Type @ in the composer: no user list (you are the only member)

- ✔ @ opens no user list (ELITEA-0393) → "no user list"

![UJ-CHAT-008-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-3.png)

## Step 3.5 ✔ As B (own window, not in the chat): the private chat is not listed and its URL is refused

- ✔ B: private chat not in B's Chats list → "Pinned hi all, nice purple Today QA5-C8-12141656 Finished QA5-C8-12141606 Finished QA5-C8-12141602 Finished QA5-C8-12141557 Finished QA5-C8-12141548 Finished Archived"
- ✔ B: the private chat's direct URL is refused → "url=https://demo.elitea.ai/app/chat/316 · Q Project: QA TEAM Chats Pinned hi all, nice purple Today QA5-C8-12141656 Finished QA5-C8-12141606 Finished QA5-C8-12141602 Finished QA5-C8-12141557 Finished QA5-C8-12141548 Finished Archived Applications Artifacts Marketplace Workshop AU autotest user_3 , 

![UJ-CHAT-008-3.5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-3.5.png)
![UJ-CHAT-008-3.5-list-B.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-3.5-list-B.png)
![UJ-CHAT-008-3.5-url-B.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-3.5-url-B.png)

## Step 4 ✔ Make public: confirm text, then the menu offers Restrict access

- ℹ Make public confirmation (old: "Public conversation? Are you sure to make your conversation public?") → "Make public Everyone in the project can open this conversation. Cancel Make public"
- ✔ confirmation explains who can open it → "Make public Everyone in the project can open this conversation. Cancel Make public"
- ✔ menu: Restrict access shown, Make public gone → "Open | Pin | Rename | Move to folder… | Duplicate | Fork | Save as team… | Export | Playback | Restrict access | Share by link | Copy Link | Archive | Delete…"

![UJ-CHAT-008-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-4.png)
![UJ-CHAT-008-4-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-4-confirm.png)

## Step 4.5 ✔ As B: the public chat can be found and opened

- ℹ B: Chats list shows the public chat → "listed"
- ✔ B: the public chat opens → "url=https://demo.elitea.ai/app/chat/316 · Q Project: QA TEAM Chats Pinned hi all, nice purple Today QA5-C8-12141710 Finished QA5-C8-12141656 Finished QA5-C8-12141606 Finished QA5-C8-12141602 Finished QA5-C8-12141557 Finished QA5-C8-12141548 Finished Archived Applications Artifacts Marketplace Works

![UJ-CHAT-008-4.5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-4.5.png)
![UJ-CHAT-008-4.5-B.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-4.5-B.png)

## Step 5 ✔ Restrict access: confirm, Make public is back

- ℹ Restrict access confirmation (old: a wizard listing people with access) → "Restrict access Project members who are not participants will no longer be able to open this conversation. Cancel Restrict access"
- ✔ confirmation says non-participants lose access → "Restrict access Project members who are not participants will no longer be able to open this conversation. Cancel Restrict access"
- ✔ menu: Make public back, Restrict access gone → "Open | Pin | Rename | Move to folder… | Duplicate | Fork | Save as team… | Export | Playback | Make public | Share by link | Copy Link | Archive | Delete…"

![UJ-CHAT-008-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-5.png)
![UJ-CHAT-008-5-confirm.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-5-confirm.png)

## Step 5.5 ✔ As B (still not a participant): the restricted chat's URL is refused again

- ✔ B: restricted chat refused → "url=https://demo.elitea.ai/app/chat/316 · Q Project: QA TEAM Chats Pinned hi all, nice purple Today QA5-C8-12141656 Finished QA5-C8-12141606 Finished QA5-C8-12141602 Finished QA5-C8-12141557 Finished QA5-C8-12141548 Finished Archived Applications Artifacts Marketplace Workshop AU autotest user_3 , 

![UJ-CHAT-008-5.5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-5.5.png)
![UJ-CHAT-008-5.5-B.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-5.5-B.png)

## Step 6 ✔ Participants › Add: the dialog lists project members, pick B

- ✔ Add Participants lists B among project members → "Add Participants ​ Aksana Bakovets Alexander Kharkevich Aliaksandr Valadzko Aliaksei Breilian autotest user_3 Daniil Motsnyi Daniyar Chambylov Ihar Bylitski Levon Dadayan Maksym Shamanskyi Mikalai Biazruchka Mikhail Campos-Guadamuz Oleksandr Chornyi3 Roman Mezentsev Roman Mitusov Samvel Simonyan St
- ✔ search narrows the list to B → "Add Participants ​ autotest user_3 Cancel Add Selected"
- ✔ Participants shows you and B → "Mariam Hakobyan M Mariam Hakobyan Mention autotest user_3 A autotest user_3"

![UJ-CHAT-008-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-6.png)
![UJ-CHAT-008-6-selected.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-6-selected.png)

## Step 7 ✔ Type @: the list shows B, not project members outside the chat

- ✔ @ list shows B → "PARTICIPANTS AU autotest user_3 E Everyone"
- ✔ @ list hides members who are not in the chat (ELITEA-0394) → "PARTICIPANTS AU autotest user_3 E Everyone"

![UJ-CHAT-008-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-7.png)
![UJ-CHAT-008-7-list.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-7-list.png)

## Step 8 ✔ Type the first letters of B: list narrows; pick B with the mouse

- ✔ list still shows B after typing → "PARTICIPANTS AU autotest user_3 E Everyone"
- ✔ @B inserted in the input → "@autotest user_3 "

![UJ-CHAT-008-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-8.png)

## Step 9 ✔ Add C in Participants, then @C with the keyboard

- ✔ Participants shows you, B and C → "Mention Aksana Bakovets A Aksana Bakovets Mariam Hakobyan M Mariam Hakobyan Mention autotest user_3 A autotest user_3"
- ℹ @ list with B and C in the chat → "PARTICIPANTS AU autotest user_3 AB Aksana Bakovets E Everyone"
- ✔ input reads @B and @C → "@autotest user_3  and @Aksana Bakovets "

![UJ-CHAT-008-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-9.png)

## Step 10 ✔ Send the mention-only message: both mentions in history, no AI answer

- ✔ message with both mentions in history → "Mariam Hakobyan @autotest user_3 and @Aksana Bakovets Ref: QA5-C8-12141710 less than a minute ago"
- ✔ no AI answer for a mention-only message → "messages 0 → 1"

![UJ-CHAT-008-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-10.png)
![UJ-CHAT-008-10-msg.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-10-msg.png)

## Step 11 ✔ Your own bell: no notification about your own mention

- ✔ no self-mention notification for this chat → "Run failed A run stopped with an error. Open the conversation 14 minutes ago Run needs you A run waits for your answer. Open the conversation 15 minutes ago Run needs you A run waits for your answer. Open the conversation 17 minutes ago Run failed A run stopped with an error. Open the conversation 

![UJ-CHAT-008-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-11.png)
![UJ-CHAT-008-11-bell.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-11-bell.png)

## Step 11.5 ✘ As B: the bell shows that you added B and mentioned B; the chat opens with history

- ℹ B: unread dot on the bell → "shown"
- ✔ B: one mention notification arrived for this message → "Notifications Chat user mentioned less than a minute ago Chat user mentioned 14 minutes ago Chat user mentioned about 1 hour ago Chat user mentioned about 1 hour ago Chat user mentioned about 1 hour ago Chat user mentioned about 1 hour ago Mark all as read View all"
- ✘ B: the mention notification names the sender and the chat (old: "<sender> mentioned you in <chat>") `[D19]` → "Notifications Chat user mentioned less than a minute ago Chat user mentioned 14 minutes ago Chat user mentioned about 1 hour ago Chat user mentioned about 1 hour ago Chat user mentioned about 1 hour ago Chat user mentioned about 1 hour ago Mark all as read View all"
- ✘ B: a notification that B was added to the chat (chat_user_added) `[D21]` → "Notifications Chat user mentioned less than a minute ago Chat user mentioned 14 minutes ago Chat user mentioned about 1 hour ago Chat user mentioned about 1 hour ago Chat user mentioned about 1 hour ago Chat user mentioned about 1 hour ago Mark all as read View all"
- ✘ B: clicking the mention notification opens the chat `[D19]` → "before https://demo.elitea.ai/app/chat → after https://demo.elitea.ai/app/chat"
- ✔ B (participant): the chat opens with the mention message → "url=https://demo.elitea.ai/app/chat/316 · Q Project: QA TEAM Chats Pinned hi all, nice purple Today QA5-C8-12141710 Finished QA5-C8-12141656 Finished QA5-C8-12141606 Finished QA5-C8-12141602 Finished QA5-C8-12141557 Finished QA5-C8-12141548 Finished Archived Applications Artifacts Marketplace Works
- ✔ B can send a message in the shared chat → "sent"

![UJ-CHAT-008-11.5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-11.5.png)
![UJ-CHAT-008-11.5-after-click-B.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-11.5-after-click-B.png)
![UJ-CHAT-008-11.5-bell-B.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-11.5-bell-B.png)
![UJ-CHAT-008-11.5-chat-B.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-11.5-chat-B.png)
![UJ-CHAT-008-11.5-sent-B.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-11.5-sent-B.png)

## Step 12 ✔ Reload: you still have the chat, its history and B + C

- ✔ after reload: B and C still participants → "Mention Aksana Bakovets A Aksana Bakovets Mariam Hakobyan M Mariam Hakobyan Mention autotest user_3 A autotest user_3"
- ✔ after reload: the mention message is in the history → "Chats QA5-C8-12141710 Mariam Hakobyan @autotest user_3 and @Aksana Bakovets Ref: QA5-C8-12141710 1 minute ago autotest user_3 B was here Ref: QA5-C8B-12141710 less than a minute ago Elitea Writing the brief… GPT-5.6-Terra To completion"
- ℹ B's message visible to you after reload → "yes"

![UJ-CHAT-008-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-008-12.png)

