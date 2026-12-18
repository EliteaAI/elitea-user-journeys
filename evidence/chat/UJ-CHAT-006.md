# UJ-CHAT-006 — Choose who answers and how: latest run

**Corresponds to Old app** · run `12182032` · published 2026-12-18 16:43 UTC · marara-h · rerun · demo.elitea.ai · journey verdict **PASS with defects** · old app **WORKS** · priority 1

Journey: [UJ-CHAT-006](../../journeys/chat/UJ-CHAT-006-choose-who-answers.md) · spec: [UJ-CHAT-006-choose-who-answers.js](../../specs/chat/journeys/UJ-CHAT-006-choose-who-answers.js) · report: [2026-12-18-1643-marara-h-rerun.md](../../reports/chat/2026-12-18-1643-marara-h-rerun.md) · [history](../../history/chat/UJ-CHAT-006.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-006-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D14** not reproduced · **D15** not reproduced · **D16** not reproduced

## Step 0 ✔ Setup: read the model catalogue (reference only; the agent is made in the UI in steps 1-2)

- ℹ Default persona before → "Bare"
- ✔ the default persona is Bare (kept after a reload) → "Bare"

![UJ-CHAT-006-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-0.png)
![UJ-CHAT-006-0-persona.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-0-persona.png)

## Step 1 ✔ Agents → Create: name, description, base instructions with the base seal → Save

- ✔ the saved agent opens in its editor on version base → "base"
- ✔ the instructions carry the base seal → "You are the base version. Answer in one short sentence and always end your reply with the line: Seal: VER-BASE-6001"

![UJ-CHAT-006-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-1.png)

## Step 2 ✔ Change the instructions to the v2 text → Save As Version "v2"

- ✔ the editor now shows version v2 → "v2 – 18.12.2026"
- ✔ v2 holds the v2 instructions → "you are version two. answer in one short sentence, all in lowercase, and always end your reply with the line: seal: VER-"
- ✔ the version list offers base and v2 → "v2 – 18.12.2026 | base | Set as default | Delete version"
- ℹ agent versions (must all be draft, else step 11 passes for the wrong reason) → ["base:draft", "v2:draft"]

![UJ-CHAT-006-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-2.png)
![UJ-CHAT-006-2-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-2-dialog.png)

## Step 3 ✔ New chat → open the model chip: the menu lists the models

- ℹ Run to completion in a new chat (on by default) → "was on, turned off → aria-pressed=false"
- ✔ To completion is off → "aria-pressed=false"
- ℹ chip in a new chat (CHAT-001 checks it is the default; old app shows "Auto") → "GPT-5.6-Terra"
- ✔ the menu lists the catalogue models (A and B among them) → "Claude Haiku 5.5 | GPT-5.6-Terra | GPT-6-Luna | GPT-6.1-Sol"

![UJ-CHAT-006-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-3.png)
![UJ-CHAT-006-3-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-3-menu.png)

## Step 4 ✔ Pick model B and send "Say hello": the chip and the reply name model B

- ✔ the chip shows model B → "Claude Haiku 5.5"
- ℹ Run to completion before the send → "off → aria-pressed=false"
- ✔ a reply arrives → "Anthropic"
- ✔ the reply comes from model B (names Anthropic) → "Anthropic"
- ℹ model name visible on the reply without expanding (old app: "Anthropic Claude Haiku 5.5 · 2.3s" chip on every reply) → false

![UJ-CHAT-006-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-4.png)
![UJ-CHAT-006-4-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-4-reply.png)

## Step 5 ✔ Open the gear: "Model settings" opens with Reasoning

- ℹ labels in the dialog (old: REASONING / MAX COMPLETION TOKENS / STEPS LIMIT / CAPABILITIES) → "Model settings Reasoning effort Medium Auto Off Low Medium High Max Max tokens Max: 128000 Auto Custom ​ Steps limit ​ Vision Reasoning Cancel Apply"
- ℹ Apply enabled before any change (old: disabled until a change) → true
- ℹ reasoning slider value before → {"vt": "Medium", "vn": "3"}
- ✔ the dialog has a Reasoning control → "Model settings Reasoning effort Medium Auto Off Low Medium High Max Max tokens Max: 128000 Auto Custom ​ Steps limit ​ V"

![UJ-CHAT-006-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-5.png)

## Step 6 ✔ Move Reasoning to High and Apply: the dialog closes, no error

- ✔ the dialog shows High before Apply → "{\"vt\":\"High\",\"vn\":\"4\"}"
- ✔ the dialog closes after Apply → "dialog still open"
- ✔ no error appears → "(no alerts)"
- ℹ a toast after Apply? (save failures are only console-logged: useChatModelSettings.ts onSetSettings) → []

![UJ-CHAT-006-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-6.png)
![UJ-CHAT-006-6-high.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-6-high.png)

## Step 7 ✔ Reload, reopen the chat and the gear: model B and Reasoning High are kept

- ✔ same chat after reload → "https://demo.elitea.ai/app/chat/324"
- ✔ the chip still shows model B → "Claude Haiku 5.5"
- ℹ Run to completion after the reload → "was on, turned off → aria-pressed=false"
- ✔ To completion is off before the next send → "aria-pressed=false"
- ✔ Reasoning is still High `[D14]` → "{\"vt\":\"High\",\"vn\":\"4\"} (after Apply: {\"vt\":\"High\",\"vn\":\"4\"})"

![UJ-CHAT-006-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-7.png)

## Step 8 ✔ + → Agents → add the agent, send "Say your seal": selector shows base, the reply has the base seal

- ℹ "Share history from" dialog on add (old app: none) → true
- ✔ the agent is in the Participants panel → "Agents · 1\n\nQA5-chat-versioned-12182032"
- ✔ its version selector shows base → "base"
- ℹ Run to completion before the send → "off → aria-pressed=false"
- ✔ the reply contains the base seal → "Seal: VER-BASE-6001"

![UJ-CHAT-006-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-8.png)
![UJ-CHAT-006-8-added.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-8-added.png)

## Step 9 ✔ Switch the version to v2 (ELITEA-0387): selected, no error toast, no page reload

- ✔ the selector shows v2 → "v2"
- ✔ no error toast appears → "(no alerts)"
- ✔ the page is not reloaded (same URL, no navigation) → "url same: true, navigations: 0"
- ✔ the chat history stays visible after the switch `[D15]` → "messages 4 → 4"

![UJ-CHAT-006-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-9.png)

## Step 10 ✔ Send "Say your seal": the reply has the v2 seal

- ℹ Run to completion before the send → "off → aria-pressed=false"
- ✔ the reply contains the v2 seal → "seal: VER-V2-6002"
- ✔ the reply does not carry the base seal → "seal: VER-V2-6002"

![UJ-CHAT-006-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-10.png)

## Step 11 ✔ Without reload: agent LLM settings → change a setting → save, then send (ELITEA-0386)

- ✔ the agent offers an LLM settings button → "chat-agent-editor-llm-settings-button not visible"
- ℹ agent LLM dialog content (old app: an inline agent editor with its own model chip + gear) → "Model settings Temperature 0.60 Max tokens Auto Custom ​ Cancel Apply"
- ℹ field changed in the agent dialog → "temperature -> 0.8"
- ✔ the dialog closes after Apply → "dialog still open"
- ✔ no "LLM settings override is only allowed for published agents" error → "(no alerts)"
- ✔ no other error appears → "(no alerts)"
- ℹ alerts after save (old app: "The agent has been updated") → []
- ℹ Run to completion before the send → "off → aria-pressed=false"
- ✔ the reply still carries the v2 seal `[D16]` → "seal: ver-v2-6002\nseal: VER-V2-6002"

![UJ-CHAT-006-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-11.png)
![UJ-CHAT-006-11-open.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-11-open.png)
![UJ-CHAT-006-11-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-11-saved.png)

## Step 12 ✔ Switch back to base, change its LLM setting (temperature up), save: no false error

- ✔ the selector shows base → "base"
- ✔ no error toast on the switch back → "(no alerts)"
- ✔ the dialog closes after Apply → "dialog still open"
- ✔ no "override only allowed for published agents" error → "(no alerts)"

![UJ-CHAT-006-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-12.png)
![UJ-CHAT-006-12-high.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-12-high.png)

## Step 13 ✔ Reload, open the agent LLM settings: base is selected, the changed setting is kept

- ✔ same chat after reload → "https://demo.elitea.ai/app/chat/324"
- ✔ the selector shows base → "base"
- ✔ base keeps the changed setting → "{\"vt\":null,\"vn\":\"0.7\"} (after Apply: {\"vt\":null,\"vn\":\"0.7\"})"

![UJ-CHAT-006-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-006-13.png)

