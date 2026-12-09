---
id: "UJ-SKILL-007"
title: "Look back at what a skill did"
priority: "1"
area: "skill"
feature: "skills"
round_journey: "J7"
spec: "specs/skill/journeys/UJ-SKILL-007-look-back.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-4631, 4632, 4329–4348, 4408–4440, 4208–4217, 5401; `test_skill_run_history_restore_chat.py`, `test_skill_run_analytics_costs.py`"
written: "2026-12-08 maryna-apanasik"
report: "reports/skill/2026-12-08-maryna-apanasik.md"
---

# UJ-SKILL-007 — Look back at what a skill did

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Look back at what a skill did: list the runs, filter and sort them, restore one run's chat and continue it, open the run's analytics (Costs/Tokens/Health, Excel), see the skill in project Analytics |
| Old app path | Test panel **view run history** → `/skills/all/:id/history` (Status/Version filters, 5 sortable columns) → row **Run actions** → Restore chat / Analytics / Share link / Delete; Settings → Analytics → **Skills** → Skill Details |
| Old TMS / auto cases | ELITEA-4631, 4632, 4329–4348, 4408–4440, 4208–4217, 5401; `test_skill_run_history_restore_chat.py`, `test_skill_run_analytics_costs.py` |
| NG app equivalent | **No Run History or per-run analytics, by design**: a skill run is a `Try: <skill>` chat (ng issue #2110, ADR-0051 Amendment 1). Look-back = **Chats** list → reopen the Try chat → continue. Analytics has no **Skills** tab (no decision found) |
| Spec | [`UJ-SKILL-007-look-back.js`](../../specs/skill/journeys/UJ-SKILL-007-look-back.js) · `./run.sh UJ-SKILL-007` from `specs/skill/` |
| Evidence (latest run) | [UJ-SKILL-007 evidence](../../evidence/skill/UJ-SKILL-007.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

| Step | Action (UI) | Old app — observed (dev.elitea.ai 2.0.8, 2026-12-09) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed the skill (fixture, API) | skill `qa5-hist-12091108` (id 7), versions **base** (`Seal: HIST-BASE-…`) and **v2** (uppercase, `Seal: HIST-V2-…`); 4 runs made in the Test panel: 2 × base, 2 × v2, all answered with their seal (`old/j7-0-run1.yml` … `old/j7-0-run4.yml`) | skill `qa5-hist-<run>` (base, `Seal: HIST-BASE-<run>`) exists; its editor opens | [j7-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-0.png) |
| 1 | Look for the skill's Run History (editor header, row actions) | Test panel header has **view run history** → `/skills/all/7/history`. Breadcrumb Skills / qa5-hist-… / Run History. Filters **Status: All**, **Version: All**. Columns **Date** (sorted descending), **Event**, **Status**, **Version**, **Duration**. 4 rows `Chat · Success · v2/base · 1.81–2.3 s` ([j7-1-history.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j7-1-history.png)) | **NOT PRESENT by design**: the editor header and the list row have no Run History / history control. The row shows inline actions **Try**, **Export**, **Delete**, Drag/Pin/Move | [j7-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-1.png) |
| 2 | Run the skill (the NG run = **Test skill** → Try chat) and ask "Name one planet. Tag qa5Ask1-<run>" | (old run in the Test panel, step 0) reply `Mars. qa5Ask1-12091108 Seal: HIST-BASE-12091108` ([j7-0-run1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j7-0-run1.png)) | a chat `Try: qa5-hist-<run>` opens; the reply has `qa5Ask1-<run>` and `Seal: HIST-BASE-<run>` | [j7-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-2.png) |
| 3 | Sort and filter the runs | Duration header → ascending (1.81, 1.94, 2.07, 2.3 s). Status options **All, Running, Success, Failed**. **Failed** → 0 rows (no empty-state text) + **Clear filters**. Version options **All, base, v2**. **v2** → 2 rows ([j7-2-sort.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j7-2-sort.png), [j7-3-status.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j7-3-status.png), [j7-3-failed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j7-3-failed.png), [j7-4-v2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j7-4-v2.png)) | **NOT PRESENT by design**: no list of runs, so no Status/Version filter or sort. Nearest equivalent: the chat list search finds the Try chat by name | [j7-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-3.png) |
| 4 | Look back: find the run among past runs | Run History row `09-12-2026, 11:13 AM · v2` ([j7-1-history.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j7-1-history.png)) | the **Chats** list has the row `Try: qa5-hist-<run>` | [j7-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-4.png) |
| 5 | Restore the run's chat | row **Run actions** → menu **Share link**, **Delete**, **Restore chat**, **Analytics** ([j7-5-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j7-5-menu.png)) → editor on v2 (`/skills/all/7/8?run=7`) with the run's question and reply (`QA5ASK4-12091108`) ([j7-5-restored.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j7-5-restored.png)) | open the Try chat from the list: the question with `qa5Ask1-<run>` and the reply with `Seal: HIST-BASE-<run>` are shown | [j7-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-5.png) |
| 6 | Continue it: "Which tag did I use in my previous message?" | `YOU USED THE TAG QA5ASK4-12091108. Seal: HIST-V2-12091108` ([j7-5-continue.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j7-5-continue.png)) | the reply names `qa5Ask1-<run>` | [j7-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-6.png) |
| 7 | Open the run's analytics | row **Analytics** → `/skills/all/7/history/analytics?history_run_id=7`. Breadcrumb Skills / qa5-hist-… / Run History / Analytics. Header `Run: 09 Dec 2026, 11:13 AM · Version: v2 · Model: Bedrock-GPT-6-Luna`. Tabs **Costs** (TOTAL COST `$0.0002`, Cost by Model), **Tokens** (TOTAL TOKENS, by User, by Model), **Health** (Health by Event Type, Errors, Error Rate) ([j7-6-analytics.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j7-6-analytics.png), [j7-6-tokens.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j7-6-tokens.png), [j7-6-health.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j7-6-health.png)) | **NOT PRESENT by design**: the Try chat has no per-run Analytics action, tabs or Costs/Tokens/Health of its own | [j7-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-7.png) |
| 8 | Export the run's figures | **Export to Excel** → `project-user-1435-qa5-hist-12091108-run-7.xlsx` ([j7-7-export.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j7-7-export.png)); **Refresh data** next to it | **NOT PRESENT by design** per run. Project Analytics **Export to Excel** (all tabs for the range) is promised by ng docs analytics-and-usage.mdx:26 but not shown: recorded as `info` + docs drift P5 | [j7-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-8.png) |
| 9 | Settings → Analytics → **Skills** | tabs Overview, Costs, Tokens, Agents & Pipelines, Chats, **Skills**, Tools, Users, Activity, Health, Guide. `?tab=skills`. KPI **SKILL RUNS 5**, **SKILLS USED 1**, **AGENT & CHAT USES 0**, **SKILL RUN COST $0.0004**. Chart Most Used Skills. **Skill Activity** row `qa5-hist-12091108 · 5 · 0 · 0 · 1.5s · 0 · 1.1K · $0.0004 · 2026-12-09 11:17` (no Users column: private project) ([j7-8-skills-tab.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j7-8-skills-tab.png)) | **NOT PRESENT (no decision found)**: tabs are Overview, Costs, Tokens, Agents, Tools, Users, Health, Guide; no Skills tab | [j7-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-9.png) |
| 10 | Open the skill's details in Analytics | `&skill_id=7`. Cards RUNS / AGENT & CHAT USES / UNIQUE USERS / AGENTS USING, **Export skill to Excel**, **Versions** (v2: 3 runs, 706 tokens, $0.0003; base: 2, 345, $0.0002), Models, Used by Agents, Load vs Mention, **Recent Runs** linking each run to its analytics ([j7-9-skill-detail.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j7-9-skill-detail.png)) | **NOT PRESENT** (follows step 9): no per-skill row. Control: the Costs tab renders (figures, or "Not available on this deployment" when no model has a price) | [j7-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-10.png) |
| 11 | Clean up: delete the Try chat from the chat list | (old run fixtures kept, see below) | the chat disappears from the list | [j7-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-007-11.png) |

Docs vs observed (old app):
- Restore chat reopens the run in the **editor on that run's version** (`/skills/all/7/8?run=7`), not in a standalone Run
  panel. TMS 4631 step 11 allows either.
- Filter **Failed** with no match shows only the column headers, without an empty-state text.
  TMS 4337 covers empty state only for "no runs at all".
- **SKILL RUNS = 5** for 4 history rows: the continuation turn in the restored chat counts as a run. This matches the
  docs: "Each reply is one run".
- Status **Running**/**Failed** with matching runs: not observed in the old app (no such runs in the fixture; all 4 runs
  were Success). Reference = TMS ELITEA-4335. No effect on the J7 verdict: NG has no run filters by design (step 3).
- Sorting: the docs say "select the same header again to reverse". The old app does this when the header **label** is
  clicked. A playwright click on the header button does not toggle ([j7-2-sort-toggle.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/old-j7-2-sort-toggle.png)). This is a tooling
  gotcha, not an old bug.

⚠ new docs: "A skill is text that an agent or a model loads, so it is tried in a chat, not run on its own … an ordinary
conversation, so it keeps its history" [ng docs menus/skills.mdx:27]. Steps 2 and 4–6 check this promise. Steps 1, 3, 7
and 8 are absent by design (#2110). Steps 9–10 are absent without a recorded decision.

Control run for J7:
- Step 1: an NG pipeline has a **History** control [ng docs pipeline-runs.mdx:29]. This shows that NG builds run
  history for runnable entities, and the skill's absence is consistent with "a skill is not run on its own".
- Step 4: if the Try chat is missing from the list, search the chat list by name. Found by search but not in the list →
  list defect. Missing in both → Try does not persist the chat (defect against ng docs :27).
- Step 9: the **Agents** tab renders its table, so the page itself works and the absent Skills tab is real.
