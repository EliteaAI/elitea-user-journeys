# UJ-CHAT-016 — Add a toolkit to a chat, and fix it when it breaks: latest run

**FAIL** · run `12171448` · published 2026-12-17 18:25 UTC · marara-h · round · demo.elitea.ai · journey verdict **FAIL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-CHAT-016](../../journeys/chat/UJ-CHAT-016-toolkit-health-in-chat.md) · spec: [UJ-CHAT-016-toolkit-health-in-chat.js](../../specs/chat/journeys/UJ-CHAT-016-toolkit-health-in-chat.js) · report: [2026-12-09-marara-h.md](../../reports/chat/2026-12-09-marara-h.md) · [history](../../history/chat/UJ-CHAT-016.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-016-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D39** reproduced · **D40** reproduced · **D41** reproduced · **D42** reproduced

## Step 0 ✔ Seed (API): newer artifact toolkit, a GitHub toolkit with a broken credential, an agent with a GitHub toolkit, a published agent

- ℹ older toolkits → {"oldest": ["qa5-files-12101450", "2026-12-10T10:50:57.079428Z"], "reachable": ["qa5-files-12111146", "2026-12-11T07:46:44.145985Z"], "total": 118}

![UJ-CHAT-016-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-0.png)

## Step 1 ✘ New chat: + → Toolkits → add the older, the newer and the broken toolkit; the panel lists all three

- ✘ + → Toolkits finds the project's oldest toolkit qa5-files-12101450 by name `[D42]` → "\"No items found\""
- ℹ fallback older toolkit (inside the first 100) → "qa5-files-12111146"
- ✔ the Toolkits section lists qa5-files-12111146 → "Toolkits · 3 Q qa5-files-12111146 Q qa5-tk14-new-12171448 Q qa5-tk14-broken-12171448"
- ✔ the Toolkits section lists qa5-tk14-new-12171448 → "Toolkits · 3 Q qa5-files-12111146 Q qa5-tk14-new-12171448 Q qa5-tk14-broken-12171448"
- ✔ the Toolkits section lists qa5-tk14-broken-12171448 → "Toolkits · 3 Q qa5-files-12111146 Q qa5-tk14-new-12171448 Q qa5-tk14-broken-12171448"
- ℹ chat → {"url": "https://demo.elitea.ai/app/chat/249", "older": {"name": "qa5-files-12111146", "created_at": "2026-12-11T07:46:44.145985Z"}}

![UJ-CHAT-016-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-1.png)
![UJ-CHAT-016-1-not-found.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-1-not-found.png)
![UJ-CHAT-016-1-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-1-panel.png)

## Step 2 ✔ Type `/`: the list offers the older and the newer toolkit

- ✔ / opens "Mention toolkit or MCP" → "MENTION TOOLKIT OR MCP Skills Add a skill to the next message qa5-files-12111146 Toolkit qa5-tk14-new-12171448 Toolkit qa5-tk14-broken-12171448 Toolkit"
- ✔ / lists the older toolkit → "MENTION TOOLKIT OR MCP Skills Add a skill to the next message qa5-files-12111146 Toolkit qa5-tk14-new-12171448 Toolkit qa5-tk14-broken-12171448 Toolkit"
- ✔ / lists the newer toolkit → "MENTION TOOLKIT OR MCP Skills Add a skill to the next message qa5-files-12111146 Toolkit qa5-tk14-new-12171448 Toolkit qa5-tk14-broken-12171448 Toolkit"
- ℹ / lists the broken toolkit (dev: it is NOT offered) → {"listed": true, "txt": "MENTION TOOLKIT OR MCP Skills Add a skill to the next message qa5-files-12111146 Toolkit qa5-tk14-new-12171448 Toolkit qa5-tk14-broken-12171448 Toolkit"}

![UJ-CHAT-016-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-2.png)
![UJ-CHAT-016-2-slash.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-2-slash.png)

## Step 3 ✔ A partial name of the older toolkit finds it; a partial name of the newer one finds that one

- ✔ /<first 4 letters of the older toolkit> shows it, no "No matching results" → "MENTION TOOLKIT OR MCP qa5-files-12111146 Toolkit qa5-tk14-new-12171448 Toolkit qa5-tk14-broken-12171448 Toolkit"
- ✔ /<partial name of the newer toolkit> shows it → "MENTION TOOLKIT OR MCP qa5-tk14-new-12171448 Toolkit"

![UJ-CHAT-016-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-3.png)
![UJ-CHAT-016-3-newer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-3-newer.png)
![UJ-CHAT-016-3-older.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-3-older.png)

## Step 4 ✘ Pick the older toolkit, then list_files, send: the tool runs and the reply has the marker

- ✘ the message carries /<older toolkit>/list_files → "/qa5-files-12111146"
- ✘ the reply ends with the marker (the older toolkit answered) `[D39]` → "Elitea\n\nThis agent turn requires the current execution path.\n\nDetails for support\n2 minutes ago"

![UJ-CHAT-016-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-4.png)
![UJ-CHAT-016-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-4-reply.png)
![UJ-CHAT-016-4-tools.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-4-tools.png)

## Step 5 ✘ The broken toolkit shows a health indicator and "… Check the toolkit." under its name

- ✘ a warning line with "Check the toolkit" is shown under the broken toolkit `[D40]` → "Q qa5-files-12111146 Q qa5-tk14-new-12171448 Q qa5-tk14-broken-12171448"
- ✘ the warning names the problem (an error text before "Check the toolkit") `[D40]` → "Q qa5-files-12111146 Q qa5-tk14-new-12171448 Q qa5-tk14-broken-12171448"
- ℹ the healthy toolkit row has no warning → {"row": "Q qa5-files-12111146 Q qa5-tk14-new-12171448 Q qa5-tk14-broken-12171448", "warn": false}

![UJ-CHAT-016-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-5.png)
![UJ-CHAT-016-5-broken-row.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-5-broken-row.png)

## Step 6 ✘ Check the toolkit: pointer and underline on hover; a click opens the toolkit configuration

- ✘ the link shows a pointer and an underline `[D40]` → "no \"Check the toolkit\" link (D40)"
- ✘ the toolkit configuration opens with the toolkit name `[D40]` → "https://demo.elitea.ai/app/chat/249"

![UJ-CHAT-016-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-6.png)
![UJ-CHAT-016-6-editor.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-6-editor.png)

## Step 7 ✔ Fix it: pick a working credential in the toolkit configuration, save; the indicator is gone

- ℹ after the fix (no warning was ever shown, D40, so "gone" cannot be judged) → "Q qa5-files-12111146 Q qa5-tk14-new-12171448 Q qa5-tk14-broken-12171448"

![UJ-CHAT-016-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-7.png)
![UJ-CHAT-016-7-after.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-7-after.png)

## Step 8 ✘ Agent with a GitHub toolkit answers; its credential is deleted; Regenerate says it failed and keeps a visible answer

- ✔ the agent answers with its marker → "Hello!\nRef: QA5-C14A-12171448"
- ℹ credential deleted (API, precondition) → {"status": 204}
- ℹ alerts seen after Regenerate → {"seen": [], "firstAt": null, "visibleMs": 0}
- ✘ Regenerate shows why it failed (a toast or an error in the answer) `[D41]` → "{\"seen\":[],\"after\":\"QA5-TK14-A-12171448 Goal: Say hello in one sentence. Hello! Ref: QA5-C14A-12171448 less than a minute ago\"}"
- ✔ the answer area is not blank after the failed Regenerate → "QA5-TK14-A-12171448 Goal: Say hello in one sentence. Hello! Ref: QA5-C14A-12171448 less than a minute ago"
- ℹ the earlier reply is kept (TMS 0381) or replaced by the error (dev) → {"kept": true, "before": "QA5-TK14-A-12171448 Hello! Ref: QA5-C14A-12171448 less than a minute ago", "after": "QA5-TK14-A-12171448 Goal: Say hello in one sentence. Hello! Ref: QA5-C14A-12171448 less than a minute ago"}

![UJ-CHAT-016-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-8.png)
![UJ-CHAT-016-8-after-regen.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-8-after-regen.png)
![UJ-CHAT-016-8-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-8-reply.png)

## Step 9 ✔ Published agent answers; it is unpublished; Regenerate shows "Regeneration Failed. Please try again." ≥5 s and keeps the reply

- ✔ the published agent answers with its marker → "Hello! Ref: QA5-C14P-12171448"
- ℹ unpublished (API, precondition) → {"status": 200, "body": "{\"status\":\"deleted\"}"}
- ℹ alerts seen after Regenerate → {"seen": [], "firstAt": null, "visibleMs": 0}
- ℹ Regenerate after unpublish (TMS 0382 expects "Regeneration Failed") → {"failToast": false, "seen": [], "after": "QA5-TK14-PUB-12171448 Goal: Say hello in one sentence. Hello! Ref: QA5-C14P-12171448 less than a minute ago"}
- ✔ the answer area is not blank after the failed Regenerate → "QA5-TK14-PUB-12171448 Goal: Say hello in one sentence. Hello! Ref: QA5-C14P-12171448 less than a minute ago"
- ℹ toast visible for at least 5 s (TMS 0382) → {"visibleMs": 0, "firstAt": null}
- ℹ the earlier reply is kept → {"kept": true, "after": "QA5-TK14-PUB-12171448 Goal: Say hello in one sentence. Hello! Ref: QA5-C14P-12171448 less than a minute ago"}

![UJ-CHAT-016-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-9.png)
![UJ-CHAT-016-9-after-regen.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-9-after-regen.png)
![UJ-CHAT-016-9-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-016-9-reply.png)

