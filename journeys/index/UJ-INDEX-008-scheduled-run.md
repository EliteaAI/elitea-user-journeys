---
id: "UJ-INDEX-008"
title: "A schedule really runs, unattended, and the result is searchable"
priority: "1"
area: "index"
feature: "indexes"
round_journey: "J8"
spec: "specs/index/journeys/UJ-INDEX-008-scheduled-run.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "2884, 3396"
written: "2026-12-09 Sshchornyi"
report: "reports/index/2026-12-09-Sshchornyi.md"
---

# UJ-INDEX-008 — A schedule really runs, unattended, and the result is searchable

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | A schedule really runs, unattended, and the result is searchable |
| Old app path | WORKS |
| Old TMS / auto cases | 2884, 3396 |
| NG app equivalent | Index → Schedule (switch + gear modal) |
| Spec | [`UJ-INDEX-008-scheduled-run.js`](../../specs/index/journeys/UJ-INDEX-008-scheduled-run.js) · `./run.sh UJ-INDEX-008` from `specs/index/` |
| Evidence (latest run) | [UJ-INDEX-008 evidence](../../evidence/index/UJ-INDEX-008.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/index.md) |

**Fixtures (API):** index `qa5-chunk` (from J7, 3 files, completed), then **one more file uploaded after the first run**: `qa5-sched.txt` containing `Ref: IDX-5001` and `Schedulemarker zebra quartz lantern.`. A scheduled reindex is the only thing that can make it searchable.

| Step | Action (UI) | Old app — observed | New app — expected (observable in UI) | Evidence |
|---|---|---|---|---|
| 0 | Upload `qa5-sched.txt` to the bucket (API); search its marker | 0 hits for `qa5-sched.txt` (30 other results) | marker not found yet | [j8-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-008-0.png) |
| 1 | Toolkit → **Indexes** tab → select the index → index sub-tab **Configuration** (not Run/History) → click **Schedule** (old: button) / the gear next to the Schedule switch (new); name it `qa5-chunk-sched` where a name field exists | old: full "Add Schedule" page: Name*, Description, locked Toolkit/Index, Builder / Cron Expression tabs, Active on | Schedule switch and gear are enabled on the Configuration sub-tab; the gear opens the "Schedule settings" modal (Default/Advanced, Preset). On Run/History they are disabled with a tooltip | [j8-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-008-1.png) |
| 2 | Set the cron to now + 3 min **in the schedule's own time zone** (here Europe/Kiev, UTC+2: `47 10 * * *` at 10:44 Kyiv) | preview "Runs every day at 10:47." and "Next run" shown | preview reads the chosen time; next run shown | [j8-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-008-2.png) |
| 3 | Save | card "At 10:47 · Europe/Kiev", name, Last run: never, Next run, Active; API `next_run` 08:47Z, `expires_at` null | schedule saved and Active; card or switch shows the schedule | [j8-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-008-3.png) |
| 4 | Navigate away (here: to Chat) and wait until the time passes (about 3-4 min) | nothing visible; no reload needed | — (the spec waits; do not touch the index page) | — |
| 5 | Come back to the index page | card **Last run: 15.12.2026 ✔ Success**, **Next run: 16.12.2026**; "Files reindexed: 4"; "Last reindex 15.12.2026 10:47:28" ([j11-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/old-j11-6.png)) | card shows the run as Success and the next run moved to the next day | [j8-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-008-5.png) |
| 6 | Open Run History | state went `in_progress` → `scheduled_reindex`, initiator `schedule`, 4 files, 309 chunks (was 308), 1 file indexed + 3 unchanged | a run by the schedule is listed as completed; summary "1 file indexed, 3 unchanged" | [j8-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-008-6.png) |
| 7 | Search `Schedulemarker zebra quartz lantern` | result `key qa5-sched.txt`, content `QA5 scheduled doc / Ref: IDX-5001 / Schedulemarker zebra quartz lantern.` | the same marker is found, from `qa5-sched.txt` | [j8-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-008-7.png) |

**Timing observed (UTC):** saved 08:44:18 → navigated away 08:45:08 → schedule fired 08:47:26 (26 s after the minute) → notifications at 08:47:28 → searchable by 08:48. Poll every 15 s after the target minute; allow 90 s of slack.

Other evidence of the run (API only, bell not opened): notifications `schedule_run_succeeded` ("Schedule qa5-chunk-sched ran successfully") and `index_data_changed` ("Index qa5-chunk is successfully reindexed by schedule. 1 file indexed, 3 unchanged.").

Docs vs observed: none. The cron is read in the schedule's time zone (Europe/Kiev here), not the browser's or UTC; computing the target in UTC would put the run two hours out.
Control run: the same new file indexed with a manual Reindex shows the same marker in Search. That separates "schedule did not fire" from "index does not pick up the file".
New app: open the toolkit's **Indexes** tab, select the index, and switch the index's own sub-tab to **Configuration** (the Run / Configuration / History switcher under the index name; not the toolkit's top-level Configuration tab). Observed 2026-12-16: the Schedule switch and gear are enabled on Run and Configuration and disabled on History (tooltip 'Close the History entry to change the schedule'); Reindex is enabled only on Configuration. **Apply in the modal saves the schedule switched off: turn the switch on afterwards.** The modal has Default / Advanced only (no name field, no Last run / Next run card). The switch is enabled when the index is in a runnable state, permission `models.applications.index_meta.edit`, and credentials for toolkits that need them (see J9 in JOURNEYS-LOCAL.md). Check which time zone the new modal uses for the cron, since that decides the target time the spec must compute.
