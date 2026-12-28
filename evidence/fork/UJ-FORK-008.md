# UJ-FORK-008 — What travels with a fork: model fallback, starters above the limit, Auto-discovery, editor notes, avatar: latest run

**KNOWN** · run `12281049` · 2026-12-28 · maryna-apanasik · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 2

Journey: [UJ-FORK-008](../../journeys/fork/UJ-FORK-008-fork-keeps-settings.md) · spec: [UJ-FORK-008-fork-keeps-settings.js](../../specs/fork/journeys/UJ-FORK-008-fork-keeps-settings.js) · report: [2026-12-28-maryna-apanasik-UJ-FORK-008.md](../../reports/fork/2026-12-28-maryna-apanasik-UJ-FORK-008.md) · [history](../../history/fork/UJ-FORK-008.md)

Known defects: **D1** reproduced (no Auto-discovery switch, steps 1 and 6) · **D2** reproduced (Fork stays on the source, step 3) · **D3** reproduced (Fork dialog shows stale Editor notes right after Save, step 9)

| Step | Result |
|---|---|
| 0 Seed | pass |
| 1 Source editor | pass except D1; avatar still saved |
| 2 Fork dialog | pass |
| 3 Fork | copy created; D2 |
| 4 Fork keeps starters, welcome, notes | pass |
| 5 Model | info: editor shows the project default; stored name not UI-visible |
| 6 Auto-discovery | D1 |
| 7 Avatar | pass |
| 8 Fork answers | NOT RUN: project usage budget used up |
| 9 Notes A → B → C | pass except D3 |

Videos and screenshots are not in git (Release `evidence-fork` is uploaded by the publish script, not in this PR).
