# UJ-CHAT-010 — Build an entity from chat and finish it in Canvas: latest run

**FAIL** · run `12161654` · published 2026-12-16 13:15 UTC · marara-h · rerun · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-CHAT-010](../../journeys/chat/UJ-CHAT-010-build-entity-from-chat.md) · spec: [UJ-CHAT-010-build-entity-from-chat.js](../../specs/chat/journeys/UJ-CHAT-010-build-entity-from-chat.js) · report: [2026-12-16-1315-marara-h-rerun.md](../../reports/chat/2026-12-16-1315-marara-h-rerun.md) · [history](../../history/chat/UJ-CHAT-010.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-010-FAIL.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-FAIL.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D27** not reproduced · **D28** reproduced · **D29** reproduced

## Step 0 ✔ New chat → + → Modules: the builder module is listed and off

- ✔ Modules lists the builder module → "Agent & Pipeline Builder"
- ✔ the builder module is named "Agent & Pipeline Builder" (#2117; old app: "Elitea Builder") `[D27]` → "Agent & Pipeline Builder"
- ℹ builder default in a new chat (old app: Elitea Builder ON by default with Ask User, old/j10-0.png) → "false"
- ✔ the builder module starts off in a new chat (plan; NG docs) → "false"
- ℹ modules badge before → "Modules"

![UJ-CHAT-010-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-0.png)
![UJ-CHAT-010-0-modules.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-0-modules.png)

## Step 1 ✔ Switch the builder on: the toggle is on, for this chat only

- ✔ the builder switch is on → "true"
- ℹ modules badge before → after (old app: Modules 1 → 2) → "Modules → Modules"

![UJ-CHAT-010-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-1.png)
![UJ-CHAT-010-1-on.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-1-on.png)

## Step 2 ✘ Send the create request: the assistant creates the agent and the reply has a chip with its name

- ✘ the reply says the agent was created and names it → "Elitea\n\nThe model service could not be reached or is temporarily unavailable. Try again; ask an administrator to check the connection if it persists.\n\nMODEL_UNAVAILABLE\nDetails for support\n4 minutes ago"
- ✘ the reply has a chip with the agent's name, as in the old app (old/j10-2.png) `[D28]` → "no clickable item with the name in the reply"

![UJ-CHAT-010-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-2.png)
![UJ-CHAT-010-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-2-reply.png)

## Step 3 ✔ Participants: record whether the builder-made agent is attached (old app: not attached, composer unchanged)

- ✔ as in the old app, the builder-made agent is not attached by itself (Participants has no agent) → "Participants Mariam Hakobyan M Mariam Hakobyan Context Budget 5 564 / 268 256 tokens 2% Estimated input for the latest model call. Auto lets output use remaining window space, up to the model maximum."
- ℹ composer placeholder / To: chip (old app: "Type your message… # for assistants") → "Type your message... / no To: chip"

![UJ-CHAT-010-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-3.png)
![UJ-CHAT-010-3-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-3-panel.png)

## Step 4 ✘ Click the chip: Canvas opens on the agent with the name and instructions the assistant wrote

- ✘ Canvas opens on the new agent from the chat `[D28]` → "no Canvas: the reply has no chip and the agent is no participant"
- ✘ + → Agents lists the agent the builder just made (no reload; old app lists it, old/j10-7b.png) `[D29]` → "Create Agent No items found"
- ✘ spec ran to the end (no exception) → "locator.click: Timeout 30000ms exceeded."
- error: locator.click: Timeout 30000ms exceeded.

![UJ-CHAT-010-4-canvas.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-4-canvas.png)
![UJ-CHAT-010-4-error.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-4-error.png)

