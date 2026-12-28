# UJ-FORK-007 — Fork safeguards: cancel leaves nothing, forking the same agent again gives another copy, a 50-skill agent forks at the skill limit: latest run

**KNOWN** · run `12281049` · 2026-12-28 · maryna-apanasik · round · demo.elitea.ai · journey verdict **PARTIAL (D1, D2, D3)** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-FORK-007](../../journeys/fork/UJ-FORK-007-fork-safeguards.md) · spec: [UJ-FORK-007-fork-safeguards.js](../../specs/fork/journeys/UJ-FORK-007-fork-safeguards.js) · report: [2026-12-28-maryna-apanasik-UJ-FORK-007.md](../../reports/fork/2026-12-28-maryna-apanasik-UJ-FORK-007.md) · [history](../../history/fork/UJ-FORK-007.md)

Video and screenshots are not part of this PR (Release `evidence-fork` is uploaded separately).

Known defects: **D1** reproduced · **D2** reproduced · **D3** reproduced

## Step 0 ✔ Seed the agent and the 50-skill agent (API)

- ℹ skills seeded and attached → "50"
- ✔ the fixture agent opens in the editor → "qa5-fk007-12281049"

## Step 1 ✘ Open Fork, then Cancel → nothing is created

- ℹ dialog text → "Fork parameters PROJECT   MAIN ENTITY qa5-fk007-12281049 Type: agent Cancel Fork"
- ✔ the dialog is titled "Fork parameters" → "Fork parameters PROJECT   MAIN ENTITY qa5-fk007-12281049 Type: agent Cancel Fork"
- ✔ it names the agent being forked (MAIN ENTITY) and its type → "Fork parameters PROJECT   MAIN ENTITY qa5-fk007-12281049 Type: agent Cancel Fork"
- ℹ PROJECT field shows → "(blank)"
- ✘ the PROJECT field shows a project name or a "Select project" prompt, never a blank `[D1]` → "\"\""
- ✔ Cancel closes the dialog → "fork-entity-dialog gone"
- ✔ the user stays on the source agent → "/app/agents/all/133?name=qa5-fk007-12281049"
- ✔ exactly one agent with this name is in the Agents list → "cards named qa5-fk007-12281049"

## Step 2 ✔ Open Fork, close with X → nothing is created

- ✔ X closes the dialog → "fork-entity-dialog gone"
- ✔ the user stays on the source agent → "/app/agents/all/133?name=qa5-fk007-12281049"
- ✔ still exactly one agent with this name → "cards named qa5-fk007-12281049"

## Step 3 ✘ Fork my agent into the project → a second copy, with a confirmation

- ✘ a "Fork Complete" confirmation names the forked agent (as the old app: "1 agents: <name>", Got it) `[D2]` → "a notice appeared, no Fork Complete dialog"
- ℹ copy ids → "['137']"
- ✔ the Agents list now shows two agents with this name → "cards named qa5-fk007-12281049"
- ✔ the copy shows "Forked from" its source → "entity-card-forked-from"

## Step 4 ✔ Fork the same agent again → a third copy, no "already exists" refusal

- ✔ no "already exist" / error message appears → "page text without an error or "already exist" message days 35 P"
- ✔ the Agents list shows three agents with this name → "cards named qa5-fk007-12281049"
- ✔ the two copies are different agents → "137, 138"
- ✔ the second copy opens as its own agent and keeps the instructions marker → "138"

## Step 5 ✘ Fork the agent that has 50 skills (at the limit) → the copy keeps all 50

- ✔ the source agent shows 50/50 skills → "50/50 skills added."
- ℹ dialog text → "Fork parameters PROJECT   MAIN ENTITY qa5-fk007-full-12281049 Type: agent Cancel Fork"
- ✘ the dialog has a Skills section saying "50 of 50 skills selected (the target project allows at most 50 per agent)" `[D3]` → "Fork parameters PROJECT   MAIN ENTITY qa5-fk007-full-12281049 Type: agent Cancel Fork"
- ✔ a copy of the 50-skill agent exists → "139"
- ✔ the copy shows 50/50 skills, none dropped → "50/50 skills added."

## Step 6 ✔ Fork into a project that already holds the maximum — over the limit

- ℹ NOT RUN → "the over-limit message (#7233) needs max_skills_per_agent < 50 set by an admin; the env limit is 50 and a 50-skill agent is the maximum"
