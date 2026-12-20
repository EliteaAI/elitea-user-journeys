---
id: "UJ-GOVERNANCE-018"
title: "Watch my important agents on real traffic in one place"
priority: "1"
area: "governance"
feature: "eval-framework"
round_journey: "J18"
spec: "specs/governance/journeys/UJ-GOVERNANCE-018-project-monitoring.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "none in TMS (#7898 has no OneTest cases); #7898 SMK-1, SMK-2, M03 (`evaluation/7898/smoke-results/RESULTS*.md`)"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-018 — Watch my important agents on real traffic in one place

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Watch my important agents on real traffic in one place — a project admin picks agents to watch (cap 25), one page shows each one's status (Passed / Warning / Failed / Not Evaluated), score with sparkline and change, reason, mode and last run; an editor reads it, a viewer can't change the list |
| Old app path | **dev.elitea.ai 823** (#7898 fixtures): project Settings → **Monitoring** → Manage agents (picker "A project can monitor up to 25") → Save → table (tiles, Status, Score + trend, Reason, Mode, Run) · row ⋮ Open agent / Open run; user B editor / viewer |
| Old TMS / auto cases | none in TMS (#7898 has no OneTest cases); #7898 SMK-1, SMK-2, M03 (`evaluation/7898/smoke-results/RESULTS*.md`) |
| NG app equivalent | **no equivalent found**: Settings PROJECT tabs (no Monitoring; `/settings/monitoring` → General), Settings → **Agent workforce** (hire/dismiss policy), agent → **Workforce** tab (runs/failure scorecard), Admin → Agent registry (risk tier) (P2) |
| Spec | [`UJ-GOVERNANCE-018-project-monitoring.js`](../../specs/governance/journeys/UJ-GOVERNANCE-018-project-monitoring.js) · `./run.sh UJ-GOVERNANCE-018` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-018 evidence](../../evidence/governance/UJ-GOVERNANCE-018.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

Old app = **dev.elitea.ai 823** (#7898 fixtures R7898Good 21 / Weak 22 / French 24 / Spare 23 and earlier-round agents; user B via `/tmp/smoke-7898/login_b_browser.py`, the `loginb/login.mjs` copy is gone). Only project-level state was changed (picks, B's membership); the env-wide eval-auto settings were not written (before/after GET identical, `work/J18/old-before-settings.json` = `old-after-settings.json`).
Old docs/TMS vs observed: no TMS; the #7898 smoke expectations hold (SMK-1 pick/remove, SMK-2 editor read-only / viewer no page + 403, M03 cap in the picker). The view hides Version / Owner / Coverage / Sample / Trigger / Finished at 1440 px (6 of 12 columns visible), as in SMK-1.

⚠ new app: S0 found no monitoring page in project settings (`settingsSections.ts:84-107`) or admin (`adminConsoleAreas.ts:135-280`); the closest relatives are Settings → Agent workforce (automatic hire / dismiss policy) and the agent's Workforce tab (a daily runs / failure-rate / spend scorecard, `WorkforcePanel.tsx:38-50`), not evaluation scores. The spec asserts the old behaviour at each place a user would look, all tagged P2. Analyze with AI is J19 and is not walked here.

| Step | Action (UI) | Old app — observed (dev 823) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): agent v1 `Ref: EVL18-1-<run>` | R7898* agents exist (picked in the UI) | fixture exists | [j18-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-018-0.png) |
| 1 | Settings → PROJECT tabs | "Monitoring" tab between Complexity and Discoverability ([j18-1-empty.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j18-1-empty.png)) | a Monitoring tab (**P2**) | [j18-1-settings.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-018-1-settings.png) |
| 2 | Settings → Monitoring (deep link) | page + Manage agents, cap 25 in the picker, 26 → Save disabled ([j18-2-picker.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j18-2-picker.png), [j18-3-cap.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j18-3-cap.png)) | the monitoring page opens (**P2**) | [j18-2-monitoring-link.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-018-2-monitoring-link.png) |
| 3 | Settings → Agent workforce | — (old has no workforce page) | a watch list with evaluation status, score, change (old table [j18-5-reason.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j18-5-reason.png)) (**P2**) | [j18-3-workforce.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-018-3-workforce.png) |
| 4 | Agent → Workforce tab | per-agent row Passed 80.3 −1.9 + sparkline ([j18-4-view.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j18-4-view.png)) | monitoring status / evaluation score / trend for the agent (**P2**) | [j18-4-agent-workforce.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-018-4-agent-workforce.png) |
| 5 | Admin → Agent registry + admin areas | Super Admin source "Monitoring" (#7898) | an admin view of monitored agents (**P2**) | [j18-5-admin-registry.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-018-5-admin-registry.png) |

Editor / viewer rights (old `old/j18-7-*.png`, [j18-8-viewer.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j18-8-viewer.png)) have no NG step: with no page there is nothing to read or protect, so they are part of P2 and not a separate spec step.

Control run for J18: none needed — no step reaches a product action; the absence is confirmed in the code (`git grep` on elitea-platform origin/main d29d6279c, 2026-12-19: no `eval_monitoring`, no monitored-agent / watch-list code in `apps/elitea-web/src` or `services/elitea-main/internal`; the only "WatchList" is the agent Heartbeat schedule) and in the four screens above.

New-app fixtures J18 (run 12190228, project 15): agent `QA5-evl18-watch-12190228` 85 (v1 104). Marker `Ref: EVL18-1-12190228`. Diag `specs/diag-j18.js` (read-only).
Old-app fixtures J18 (dev 823): none created; R7898Good 21, Weak 22, French 24, Spare 23, G2Off, G4Weak and R7483Asker picked in the UI and removed again; user B 952 added as editor → viewer → removed.
