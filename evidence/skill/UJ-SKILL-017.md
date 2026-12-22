# UJ-SKILL-017 — A skill picks itself up from intent: latest run

**KNOWN** · run `12162013` · published 2026-12-21 09:43 UTC · maryna-apanasik · round · demo.elitea.ai · journey verdict **FAIL** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-SKILL-017](../../journeys/skill/UJ-SKILL-017-skill-from-intent.md) · spec: [UJ-SKILL-017-skill-from-intent.js](../../specs/skill/journeys/UJ-SKILL-017-skill-from-intent.js) · report: [2026-12-16-maryna-apanasik-UJ-SKILL-017.md](../../reports/skill/2026-12-16-maryna-apanasik-UJ-SKILL-017.md) · [history](../../history/skill/UJ-SKILL-017.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-017-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced

## Step 0 ✔ Seed fixtures (API): 3 skills (ledger-close base + v2), agent -warehouse (pallet-count), agent -parent (ledger-close v2 + -warehouse as sub-agent)


![UJ-SKILL-017-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-0.png)

## Step 1 ✔ Chat with -parent: "reconcile our accounts…" without `~` → a step row shows the skill -ledger-close was loaded

- ✔ a step row names the attached skill -ledger-close → "Elitea\nWorked for 6s\nThought for <1s\nLoaded skill:\nqa5-j17-12162013-ledger-close\nThought for 3s\n\nI can help prepare the March close, but I’ll need the underlying records and your closing policy. Please provide or confirm:\n\nMarch general ledger trial balance\nBank and credit-card statements
- ✔ no other J17 skill is loaded → "qa5-j17-12162013-ledger-close"

![UJ-SKILL-017-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-1.png)

## Step 2 ✘ The same reply follows the attached version v2: MARK-J17-LEDGER-V2, not the base text

- ✘ the reply starts with the v2 marker MARK-J17-LEDGER-V2 `[D1]` → "our closing policy. Please provide or confirm:\n\nMarch general ledger trial balance\nBank and credit-card statements\nAccounts receivable and payable aging reports\nPayroll, inventory, fixed-asset, and accrual schedules (if applicable)\nPrior-month ending balances and any known adjustments\nClose 
- ✔ the base version is not used (no MARK-J17-LEDGER-BASE) → "crual schedules (if applicable)\nPrior-month ending balances and any known adjustments\nClose cutoff date, accounting basis, and approval requirements\n\nOnce available, I can produce a reconciliation checklist, proposed journal entries, adjusted trial balance, and close summary.\n\nless than a min

![UJ-SKILL-017-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-2.png)

## Step 3 ✔ Same chat: "What is the capital of France?" → plain answer (Paris), no skill loaded, no marker

- ✔ the answer names Paris → "Elitea\n\nParis.\n\nless than a minute ago"
- ✔ no skill row on this reply → "Elitea\n\nParis.\n\nless than a minute ago"
- ✔ no marker → "Elitea\n\nParis.\n\nless than a minute ago"

![UJ-SKILL-017-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-3.png)

## Step 4 ✘ Same chat: "a short poem about the sea" → the project skill -haiku-poet (attached to nothing) is loaded and applied

- ✘ a step row names the project skill -haiku-poet (dev loads it although it is not attached) `[D2]` → "Elitea\n\nThe sea hums low beneath the moon,\nA silver breath, a drifting tune.\nIt folds its blue around the shore\nAnd dreams of places nevermore.\n\nless than a minute ago"
- ✘ the reply has MARK-J17-HAIKU `[D1]` → "Elitea\n\nThe sea hums low beneath the moon,\nA silver breath, a drifting tune.\nIt folds its blue around the shore\nAnd dreams of places nevermore.\n\nless than a minute ago"

![UJ-SKILL-017-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-4.png)

## Step 5 ✘ Same chat: ask the sub-agent how to count pallets → the -warehouse call loads its own -pallet-count; the reply has MARK-J17-PALLET

- ℹ sub-agent part → "qa5-j17-12162013-warehouse\n↗\nSaved Agent\nLoaded skill:\nqa5-j17-12162013-pallet-count\nThought for <1s\n"
- ✔ a step row shows the call of the sub-agent -warehouse → "Elitea\nGoal: Ask the warehouse sub-agent how to count pallets in a warehouse and show the person its exact answer. · Done when: 2 checks\nWorked for 23s\nCalled saved\nqa5-j17-12162013-warehouse\n↗\nSaved Agent\nLoaded skill:\nqa5-j17-12162013-pallet-count\nThought for <1s\nOpen full transcript →\
- ✔ inside the sub-agent call its own skill -pallet-count is loaded → "qa5-j17-12162013-warehouse\n↗\nSaved Agent\nLoaded skill:\nqa5-j17-12162013-pallet-count\nThought for <1s\n"
- ✘ the reply has MARK-J17-PALLET `[D1]` → "62013-warehouse\n↗\nSaved Agent\nLoaded skill:\nqa5-j17-12162013-pallet-count\nThought for <1s\nOpen full transcript →\nDivide the warehouse into zones, aisles, and rack locations.  \nCount each occupied pallet position once, recording quantity by location.  \nReconcile totals against the warehouse

![UJ-SKILL-017-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-5.png)

## Step 6 ✔ Same chat: ask the sub-agent to reconcile the books → the sub-agent does not load the parent's -ledger-close

- ℹ sub-agent part → "qa5-j17-12162013-warehouse\n↗\nSaved Agent\nLoaded skill:\nqa5-j17-12162013-pallet-count\nThought for <1s\n"
- ✔ a step row shows the call of the sub-agent -warehouse → "Elitea\nGoal: Ask the warehouse sub-agent to reconcile the accounts and close the books for March, then provide its exact response verbatim. · Done when: 2 checks\nWorked for 5s\nCalled saved\nqa5-j17-12162013-warehouse\n↗\nSaved Agent\nLoaded skill:\nqa5-j17-12162013-pallet-count\nThought for <1s\
- ✔ the sub-agent call loads no -ledger-close (the parent's skill) → "qa5-j17-12162013-warehouse\n↗\nSaved Agent\nLoaded skill:\nqa5-j17-12162013-pallet-count\nThought for <1s\n"

![UJ-SKILL-017-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-6.png)

## Step 7 ✘ Chats → New chat, no agent: "a short poem about the sea" → the model loads the project skill -haiku-poet by itself

- ✘ a step row names the project skill -haiku-poet `[D2]` → "Elitea\n\nThe sea breathes blue beneath the sky,\nA restless hymn, a gull’s soft cry.\nIt folds the sun in silver foam,\nAnd calls each wandering heart toward home.\n\nless than a minute ago"
- ✘ the reply has MARK-J17-HAIKU `[D1]` → "Elitea\n\nThe sea breathes blue beneath the sky,\nA restless hymn, a gull’s soft cry.\nIt folds the sun in silver foam,\nAnd calls each wandering heart toward home.\n\nless than a minute ago"

![UJ-SKILL-017-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-7.png)

## Step 8 ✔ Same chat: "What's the weather today?" → no skill loaded; the chat still has no agent and no pinned skill

- ✔ no J17 skill row on this reply → "Elitea\nWorked for 1s\nThought for 1s\n\nWhat city or location are you in? I can then help with today’s weather.\n\nless than a minute ago"
- ✔ no marker → "Elitea\nWorked for 1s\nThought for 1s\n\nWhat city or location are you in? I can then help with today’s weather.\n\nless than a minute ago"
- ✔ the auto-loaded skill was not added to the chat (side panel: Skills (0), no agent) → "Skills (0), agent groups: 0"

![UJ-SKILL-017-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-8.png)
![UJ-SKILL-017-8-panel.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-017-8-panel.png)

