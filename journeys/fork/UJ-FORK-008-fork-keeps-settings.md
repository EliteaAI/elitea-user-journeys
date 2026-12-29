---
id: "UJ-FORK-008"
title: "What travels with a fork: model fallback, starters above the limit, Auto-discovery, editor notes, avatar"
priority: "2"
area: "fork"
feature: "forking"
round_journey: "J8"
spec: "specs/fork/journeys/UJ-FORK-008-fork-keeps-settings.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-4846, 5721, 3767"
written: "2026-12-28 maryna-apanasik"
report: "reports/fork/2026-12-29-maryna-apanasik-UJ-FORK-008.md"
---

# UJ-FORK-008 — What travels with a fork: model fallback, starters above the limit, Auto-discovery, editor notes, avatar

Priority **2** · old app **WORKS** · NG run: **KNOWN** (run `12292118`, 2026-12-29, cross-project, FORCE=1; D0 [#4950](https://github.com/EliteaAI/elitea_issues/issues/4950), D1 [#4955](https://github.com/EliteaAI/elitea_issues/issues/4955), D2 [#4951](https://github.com/EliteaAI/elitea_issues/issues/4951), D3 [#4956](https://github.com/EliteaAI/elitea_issues/issues/4956), D5 new reproduce). The last NG column is from the 2026-12-28 run and hand checks; the 2026-12-29 run is in the [report](../../reports/fork/2026-12-29-maryna-apanasik-UJ-FORK-008.md).

| | |
|---|---|
| Goal (user words) | *"I fork my agent into another project and nothing I set up is lost: its model still works there, all its starters, the editor notes (also after several forks), Auto-discovery stays OFF and the avatar comes along."* |
| Old app path | agent editor → ⋮ → **Fork** → "Fork parameters" (Project, Main entity, Show details) → Fork → "Fork Complete" → **Got it** opens the fork |
| NG entry | agent editor ⋮ → `agent-fork-menuitem` → `fork-entity-dialog` (`fork-target-project`) → notice `lifecycle-notice` |
| Parity manifest | `API-002 forkAgent`, `API-104 forkedFromApplicationDetails`, `ACT-042`, `ACT-044` are **todo** |
| Spec | [`UJ-FORK-008-fork-keeps-settings.js`](../../specs/fork/journeys/UJ-FORK-008-fork-keeps-settings.js) · `RUN_PID=<RUN_PID> ./run.sh UJ-FORK-008` from `specs/fork/` |

Fork target: a second project you can write to, by NAME: `RUN_VARS="TARGET:'<project name>'"` (picked by name in the Fork dialog); without it the fork goes
into the project the NG dialog preselects (the run's own project). Step 9 forks B back into the source project, because the dialog does not offer
B's own project. The spec ends with a cleanup step (step 10, exact run name only). Run 2026-12-29: step 8 answered `MODEL_REQUEST_REJECTED` on the
fork (D5: the stored missing model name is kept), step 5 still reads the stored name by API as info.

| Step | Action (UI) | Old app — observed (dev.elitea.ai, 2026-12-28) | New app — expected | NG, observed |
|---|---|---|---|---|
| 0 | Seed (API): `qa5-fk8-src-<run>`: starters, editor notes `FK8 editor notes original <run>`, welcome, instructions `Ref: FK8-SRC-<run>`, a model no project lists, (old) Auto-discovery OFF | created in the own project; **old limit is 4 starters** (400 "cannot exceed 4 items, got 8" on create and on save), so the old source has 4/4 | fixtures exist | NG accepts 8 starters over the API (UI limit 4) |
| 1 | Open the source | editor shows "4/4 starters added.", Editor notes, Auto-discovery switch **OFF** under General; NG only: Avatar tab | 8 starters in order, notes, an Auto-discovery switch (OFF), avatar still uploaded and saved ("Own file") | 8 starters, notes, avatar upload works; **no Auto-discovery switch anywhere** |
| 2 | ⋮ → Fork | "Fork parameters": Project ("Select project", only the *other* project is offered), Main entity + "Type: agent", Show details with description, instructions, welcome, starters, Editor notes, Step limit | dialog with the agent name, type, the open version's editor notes | PROJECT preselected (own project), name, type, Editor notes |
| 3 | Fork | "Fork Complete — 1 Agents", **Got it** opens the fork (new id, `is_forked`) | a copy is created and the app opens it (NG docs: "takes you to it") | notice "A copy was created in the chosen project."; the app **stays on the source** |
| 4 | Open the fork: starters, welcome, notes | 4/4 starters in order, welcome and notes equal to the source; parent ids in `meta` | same | 8 starters in order, notes equal |
| 5 | The fork's model | the missing model is replaced by the first model of the list (`global.anthropic.claude-sonnet-5-5`), also shown in the test panel | a model the project lists | editor shows the project default (GPT-5.6-Terra) but **the stored model name stays the missing one** (read by API, not a verdict) |
| 6 | Auto-discovery on the fork | switch **OFF** (also `version_discovery_switch` → `discovery_off: true`) | switch OFF | no switch to read (see step 1) |
| 7 | Avatar | old app has an icon only: **not applicable** (the old fork lost a set `icon_meta`: `{}`) | the Still slot shows "Own file" on the fork | Still travelled ("Own file", pack in the fork) |
| 8 | Ask the fork "Who are you?" | not run: the old test panel's composer was covered by tips and a 91 % budget banner | reply with `Ref: FK8-SRC-<run>` | NOT RUN in the run too: "The usage budget for this work is used up." |
| 9 | Notes over forks A → B (edit, Save) → fork B → C | C (fork of the edited B) carries B's notes; A unchanged; the dialog of B shows B's notes; forking B into the project that already holds A works (a duplicate-name banner appears in the editor) | same | C carries B's notes, A unchanged; **the dialog opened right after Save still shows A's notes** (fresh page load shows B's) |

Docs vs observed: TMS 4846 expects 8 starters above a limit of 3; the old limit here is 4 and cannot be exceeded without an admin who
lowers it after the agent exists, so the old run kept 4/4. Old docs say the model "falls back to the first model in the list": observed
exactly that. Old docs say forking into the same project is unsupported: observed, the dialog lists the other project only.

Control run: a fork of an agent with a model the project lists must keep that model, and a fork dialog opened after a page reload must show the
edited notes; in the run the dialog after a reload shows B's notes, so the stale preview is limited to the page that saved.

## TMS cases checked

| TMS case | Step of the case | Journey step | Dev | NG |
|---|---|---|---|---|
| ELITEA-4846 | 3-4 fork keeps all starters | 1, 4 | kept (4/4: limit 4, not 3) | kept (8) |
| ELITEA-4846 | 1-2 Save As Version, 5-7 Public fork, 8 limit restore | — | not run (needs admin to change the limit; Public fork not walked) | not run |
| ELITEA-5721 | 5 fork keeps Auto-discovery OFF (agent) | 1, 6 | OFF kept | no switch in NG |
| ELITEA-5721 | 1-4 Save As Version, Markdown export/import, toolkit fork | — | not run | not run |
| ELITEA-3767 | 1-30 notes over A → B → C | 9 | kept | kept; dialog stale after Save |

## Extra features in NG and notes

- NG has an **Avatar** tab (Still, Idle, Thinking, Speaking, Working, Waiting); the fork carries the pack (NG docs: "copied with its files").
- NG fork into the same project works (old: only other projects are listed).
- Fork leaves the fork's `Forked from:` line and `origin_*` data in the fork; once the editor showed a wrong "Forked from <unrelated listing>" banner (probe fork of version id 96, not repeated).
- Not covered: toolkit forks, forking a Public/Marketplace agent, nested agents and skills, Save As Version, export/import (other fork journeys).
