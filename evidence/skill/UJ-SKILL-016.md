# UJ-SKILL-016 — Equip an agent with many skills: latest run

**KNOWN** · run `12221432` · published 2026-12-23 07:05 UTC · maryna-apanasik · rerun · demo.elitea.ai · journey verdict **KNOWN (D1, D3, D4, D5)** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-SKILL-016](../../journeys/skill/UJ-SKILL-016-many-skills.md) · spec: [UJ-SKILL-016-many-skills.js](../../specs/skill/journeys/UJ-SKILL-016-many-skills.js) · report: [2026-12-23-0705-maryna-apanasik-rerun.md](../../reports/skill/2026-12-23-0705-maryna-apanasik-rerun.md) · [history](../../history/skill/UJ-SKILL-016.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-016-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-016-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** not reproduced · **D2** not reproduced · **D3** not reproduced · **D4** reproduced · **D5** not reproduced

## Step 0 ✔ Seed fixtures (API): 51 skills, agent -count (no skills), agent -full (skills 01-49)



## Step 1 ✔ Agent -count: Skills shows 0/50 and no search box

- ✔ counter reads "0/50 skills added." → "0/50 skills added."
- ✔ no search box above an empty list → "0"


## Step 2 ✔ Attach skill 01 with + Skill: counter 1/50

- ✔ counter updates to 1/50 without a reload → "1/50 skills added."


## Step 3 ✔ Attach skills 02-05: counter 5/50

- ✔ counter reads 5/50 → "5/50 skills added."


## Step 4 ✔ Remove skills 02 and 04: counter 3/50

- ✔ counter drops to 3/50 at once → "3/50 skills added."


## Step 5 ✔ Attach skills 06-10 (8 attached): still no search box

- ✔ counter reads 8/50 → "8/50 skills added."
- ✔ no search box with 8 attached → "0"


## Step 6 ✔ Attach skill 11 (9 attached): "Search attached skills" box appears above the list

- ✔ counter reads 9/50 → "9/50 skills added."
- ✔ a search box "Search attached skills" appears once more than 8 are attached `[D4]` → "Search attached skills"


## Step 7 ✔ Attach skill 12 and reload: counter stays 10/50

- ✔ 10/50 after the reload → "10/50 skills added."


## Step 8 ✔ Agent -full: counter 49/50 and + Skill is enabled

- ✔ counter reads 49/50 → "49/50 skills added."
- ✔ + Skill is enabled below the limit → "disabled=false"


## Step 9 ✔ Attach skill 50 with + Skill: counter 50/50, 50 skills listed

- ✔ counter reads 50/50 → "50/50 skills added."
- ✔ all 50 attached skills are listed → "50"


## Step 10 ✔ At 50/50 the + Skill button is disabled

- ✔ + Skill is disabled at the limit → "disabled=true"


## Step 11 ✔ Hover the disabled + Skill: tooltip "Maximum number of skills reached"

- ✔ tooltip explains the limit `[D5]` → "Maximum number of skills reached"


## Step 12 ✔ Search the attached list by name: "ledger" → 1, "data" and "DATA" → 3, counter unchanged

- ✔ name search filters as you type and ignores case `[D4]` → "{\"ledger\":[\"qa5-j16-12221432-12-ledger\"],\"data\":3,\"DATA\":3}"
- ✔ counter still shows the total, not the filtered count → "50/50 skills added."


## Step 13 ✔ Search by description only: "postgresql" → skill 33

- ✔ description text is searched too `[D4]` → "[\"qa5-j16-12221432-33-ember\"]"


## Step 14 ✘ Search "xyznonexistent12345": "No attached skills match your search."; clear → 50 again

- ✘ empty state message for no match `[D4]` → "[]"
- ✔ clearing the search shows all 50 again `[D4]` → "50"


## Step 15 ✔ Remove skill 50 at the limit: counter 49/50, + Skill enabled again

- ✔ counter drops to 49/50 → "49/50 skills added."
- ✔ + Skill is enabled again below the limit → "disabled=false"


## Step 16 ✔ Attach skill 51: back to 50/50 and disabled

- ✔ counter reads 50/50 → "50/50 skills added."
- ✔ + Skill is disabled again → "disabled=true"


## Step 17 ✔ Reload the full agent: 50/50 and 50 skills listed within 3 s

- ✔ 50/50 after the reload → "50/50 skills added."
- ✔ 50 skills listed → "50"
- ✔ the editor loads 50 skills within 3 s → "1311 ms"


## Step 18 ✔ Skills → Public → a skill → attach it to the full agent: refused, the agent stays at 50/50

- ℹ message after Attach → "Skill limit reached: an agent version can have at most 50 skills."
- ✔ a full agent gets no 51st skill (counter stays 50/50) `[D1]` → "50/50 skills added."


## Step 19 ✔ Open in Chats with the full agent: 5 `~` skills in one message → MARK-J16-01…05

- ✔ the reply has all 5 markers `[D2]` → "MARK-J16-01\nMARK-J16-02\nMARK-J16-03\nMARK-J16-04\nMARK-J16-05"


## Step 20 ✔ Agent chat panel (control): 5 `~` skills → MARK-J16-01…05

- ✔ the reply has all 5 markers → "\nless than a minute ago\nqa5-j16-12221432-full\nWorked for 2s\n\nMARK-J16-01\nMARK-J16-02\nMARK-J16-03\nMARK-J16-04\nMARK-J16-05\n\nless than a minute ago\n\nGPT-5.6-Terra"


## Step 21 ✔ Agent chat panel, new chat: 6 `~` skills → "This message references 6 skills … Maximum allowed is 5 per message."

- ✔ the message is refused with the per-message limit `[D3]` → "\nless than a minute ago\nqa5-j16-12221432-full\n\nThis message uses 6 skills. A message can use at most 5. Remove a ~skill mention or a picked skill, then send.\n\nDetails for support\nless than a minute ago\n\nGPT-5.6-Terra"
- ✔ no skill runs when the limit is exceeded `[D3]` → "\nless than a minute ago\nqa5-j16-12221432-full\n\nThis message uses 6 skills. A message can use at most 5. Remove a ~skill mention or a picked skill, then send.\n\nDetails for support\nless than a minute ago\n\nGPT-5.6-Terra"


