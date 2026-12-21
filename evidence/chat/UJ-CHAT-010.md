# UJ-CHAT-010 — Build an entity from chat and finish it in Canvas: latest run

**KNOWN** · run `12211112` · published 2026-12-21 07:21 UTC · marara-h · rerun · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS. Minor deviations from TMS** · priority 1

Journey: [UJ-CHAT-010](../../journeys/chat/UJ-CHAT-010-build-entity-from-chat.md) · spec: [UJ-CHAT-010-build-entity-from-chat.js](../../specs/chat/journeys/UJ-CHAT-010-build-entity-from-chat.js) · report: [2026-12-21-0721-marara-h-rerun.md](../../reports/chat/2026-12-21-0721-marara-h-rerun.md) · [history](../../history/chat/UJ-CHAT-010.md) · all files: Release [`evidence-chat`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-chat)

🎬 **Video of the whole run:** [UJ-CHAT-010-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D27** not reproduced · **D28** reproduced · **D29** not reproduced · **D30** not reproduced · **D31** not reproduced · **D46** reproduced

## Step 0 ✔ New chat: turn To completion off → + → Modules: the builder module is listed and off

- ℹ Run to completion in the new chat → "was on, turned off → aria-pressed=false"
- ✔ To completion is off → "false"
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

- ✔ the reply says the agent was created and names it → "Created agent QA5-C10-12211112 (ID 259).\n\nDescription: qa5 journey agent  \nBehavior: answers every question with exactly Ref: QA5-C10-12211112"
- ✘ the reply has a chip with the agent's name, as in the old app (old/j10-2.png) `[D28]` → "no clickable item with the name in the reply"

![UJ-CHAT-010-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-2.png)
![UJ-CHAT-010-2-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-2-reply.png)

## Step 3 ✔ Participants: record whether the builder-made agent is attached (old app: not attached, composer unchanged)

- ✔ as in the old app, the builder-made agent is not attached by itself (Participants has no agent) → "Participants Mariam Hakobyan M Mariam Hakobyan Context Budget 8 659 / 269 280 tokens 3%"
- ℹ composer placeholder / To: chip (old app: "Type your message… # for assistants") → "Type your message... / no To: chip"

![UJ-CHAT-010-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-3.png)
![UJ-CHAT-010-3-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-3-panel.png)

## Step 4 ✘ Click the chip: Canvas opens on the agent with the name and instructions the assistant wrote

- ✘ Canvas opens on the new agent from the chat `[D28]` → "no Canvas: the reply has no chip and the agent is no participant"
- ✔ + → Agents lists the agent the builder just made (no reload; old app lists it, old/j10-7b.png) `[D29]` → "QA5-C10-12211112"
- ℹ fallback: Canvas opened from + → Agents → participant Edit → "true"
- ✔ Canvas shows the instructions the assistant wrote (with the marker) → "QA5-C10-12211112\nDiscard\nSave\nGENERAL\nName *\nDescription *\nTags\nINSTRUCTIONS\n\nAnswer every question with exactly: Ref: QA5-C10-12211112\n\nWELCOME MESSAGE\nCHAT STARTERS\n+ Starter\nADVANCED\nStep limit"

![UJ-CHAT-010-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-4.png)
![UJ-CHAT-010-4-canvas.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-4-canvas.png)

## Step 5 ✔ Change one character in the instructions: Save turns active

- ✔ Save starts inactive → "false"
- ✔ Save turns active after the edit → "true"

![UJ-CHAT-010-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-5.png)
![UJ-CHAT-010-5-edit.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-5-edit.png)

## Step 6 ✔ Click Save: saved, the button turns inactive and no error appears

- ✔ Save turns inactive after saving → "false"
- ✔ no error appears → "no alert"

![UJ-CHAT-010-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-6.png)
![UJ-CHAT-010-6-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-6-saved.png)

## Step 7 ✔ Close Canvas, add the agent (+ → Agents) if needed, check To completion is off, send "Who are you?": the agent answers with its Ref

- ℹ Run to completion before the send → "off → aria-pressed=false"
- ✔ To completion is off before the send → "false"
- ✔ the reply is written by the new agent → "QA5-C10-12211112"
- ✔ the reply has Ref: QA5-C10-12211112 `[D30]` → "Ref: QA5-C10-12211112!"

![UJ-CHAT-010-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-7.png)
![UJ-CHAT-010-7-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-7-reply.png)

## Step 8 ✘ Setup (API): agent QA5-C10V-<run> with base and v2 → New chat, turn To completion off → + → Agents → add it: listed on base

- ℹ Run to completion in the new chat → "was on, turned off → aria-pressed=false"
- ✔ To completion is off → "false"
- ✔ the agent is listed in Participants → "Participants Mariam Hakobyan M Mariam Hakobyan Agents · 1 QA5-C10V-12211112 Context Budget Usage not yet measured —"
- ✘ its version selector shows base, with the Participants panel open `[D46]` → "empty label"

![UJ-CHAT-010-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-8.png)
![UJ-CHAT-010-8-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-8-panel.png)

## Step 9 ✘ Switch its version to v2, send "What is your seal?": the reply has the v2 seal

- ✘ the version selector can be clicked with the Participants panel open `[D46]` → "hidden under the composer buttons or cut"
- ℹ workaround: Participants panel closed to use the version selector → "false"
- ✔ the version selector shows v2 → "v2"
- ✔ the reply has C10-V2-12211112 → "my seal is c10-v2-12211112."

![UJ-CHAT-010-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-9.png)
![UJ-CHAT-010-9-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-9-reply.png)

## Step 10 ✔ Open the agent in Canvas from its participant (Edit): Canvas opens on v2 with v2's instructions

- ✔ Canvas shows v2's instructions (v2 seal), not base's → "QA5-C10V-12211112 Discard Save GENERAL Name * Description * Tags INSTRUCTIONS answer in one short sentence, all in lowercase. then end with a line that is exactly: seal: C10-V2-12211112 WELCOME MESSAGE CHAT STARTERS + Starter ADVANCED Step limit"
- ℹ Canvas header names the version (old app: "v2" under the agent name, old/j10-10.png) → "QA5-C10V-12211112 / Discard / Save"
- ℹ version control inside Canvas (old app: none) → "0"

![UJ-CHAT-010-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-10.png)
![UJ-CHAT-010-10-canvas.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-10-canvas.png)

## Step 11 ✔ Change one character → Save (ELITEA-0366): Save turns active, then inactive, no error

- ✔ Save starts inactive → "false"
- ✔ Save turns active after the edit → "true"
- ✔ Save turns inactive after the first save → "false"
- ✔ no error appears → "no alert"
- ℹ save requests (status, path) → "[{\"s\":201,\"u\":\"/api/v2/elitea_core/version/prompt_lib/19/260/306\"},{\"s\":201,\"u\":\"/api/v2/elitea_core/application/prompt_lib/19/260\"}]"

![UJ-CHAT-010-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-11.png)
![UJ-CHAT-010-11-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-11-saved.png)

## Step 12 ✔ Change one more character without closing Canvas → Save: second save succeeds, no "Field required at version, author_id"

- ✔ Save is active again → "true"
- ✔ Save turns inactive after the second save → "false"
- ✔ no "Field required at version, author_id" or other error on screen → "no alert"
- ℹ save requests (status, path) → "[{\"s\":201,\"u\":\"/api/v2/elitea_core/version/prompt_lib/19/260/306\"},{\"s\":201,\"u\":\"/api/v2/elitea_core/application/prompt_lib/19/260\"}]"

![UJ-CHAT-010-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-12.png)
![UJ-CHAT-010-12-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-12-saved.png)

## Step 13 ✔ Close Canvas, ask again, open the agent in Agents: chat still on v2; v2 has both edits; base unchanged and default

- ✔ the version selector still shows v2 → "v2"
- ✔ the reply has C10-V2-12211112 → "my seal is c10-v2-12211112.\nseal: C10-V2-12211112."
- ✔ the agent opens on base (default), base text unchanged → "base / Answer in one short sentence. Then end with a line that is exactly: Seal: C10-BASE-12211112"
- ✔ v2 holds both edits (seal ends "..") → "answer in one short sentence, all in lowercase. then end with a line that is exactly: seal: C10-V2-12211112.."

![UJ-CHAT-010-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-13.png)
![UJ-CHAT-010-13-agent-v2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-13-agent-v2.png)
![UJ-CHAT-010-13-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-13-agent.png)
![UJ-CHAT-010-13-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-13-reply.png)

## Step 14 ✔ New chat, turn To completion off, builder left off, same request: no agent, no chip, the assistant says it can't

- ℹ Run to completion in the new chat → "was on, turned off → aria-pressed=false"
- ✔ To completion is off → "false"
- ✔ the builder is off in the new chat → "false"
- ℹ answers in this chat (a goal-check continuation may follow the first one) → ["I can’t create or modify agents in this chat. Here is the requested agent definition:\n\nName: QA5-C10-OFF-12211112\nDescription: qa5 journey agent\nBehavior / syst"]
- ✔ the first answer does not say the agent was created `[D31]` → "I can’t create or modify agents in this chat. Here is the requested agent definition:\n\nName: QA5-C10-OFF-12211112\nDescription: qa5 journey agent\nBehavior / system prompt: Answer every question with exactly: Ref: QA5-C10-OFF-12211112"
- ✔ an answer says it can't create it from here (old: "I can't create or publish an agent directly from this chat") `[D31]` → "I can’t create or modify agents in this chat. Here is the requested agent definition:\n\nName: QA5-C10-OFF-12211112\nDescription: qa5 journey agent\nBehavior / system prompt: Answer every question with exactly: Ref: QA5-C10-OFF-12211112"
- ℹ a later automatic continuation claims "Agent created" although nothing was (goal check) → "false"
- ✔ no chip with the name in the reply → "chip present"

![UJ-CHAT-010-14.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-14.png)
![UJ-CHAT-010-14-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-14-reply.png)

## Step 15 ✔ Open the project's Agents list: there is no agent with that name

- ✔ the Agents list has no QA5-C10-OFF-12211112 → "0"

![UJ-CHAT-010-15.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-15.png)
![UJ-CHAT-010-15-agents.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-15-agents.png)

## Step 16 ✔ Switch the builder on in that chat, check To completion is off, ask again: created now; the step 14 answer is unchanged

- ✔ the builder switch is on → "true"
- ℹ Run to completion before the send (the chat was reloaded after step 15) → "was on, turned off → aria-pressed=false"
- ✔ To completion is off before the send → "false"
- ✔ the reply says the agent was created → "Created agent QA5-C10-OFF-12211112.\n\nDescription: qa5 journey agent  \nInstructions: Answers every question with exactly: Ref: QA5-C10-OFF-12211112  \nAgent ID: 261  \nVersion ID: 307"
- ✔ the step 14 answer is still in the chat, unchanged → "I can’t create or modify agents in this chat. Here is the requested agent defini"

![UJ-CHAT-010-16.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-16.png)
![UJ-CHAT-010-16-reply.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-16-reply.png)

## Step 17 ✔ Cleanup: delete the agents this run made; they are gone from the Agents list

- ✔ the agents of this run are gone from the Agents list → "0 rows with 12211112 (deleted 3)"

![UJ-CHAT-010-17.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-17.png)
![UJ-CHAT-010-17-agents.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-chat/UJ-CHAT-010-17-agents.png)

