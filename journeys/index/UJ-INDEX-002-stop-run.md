---
id: "UJ-INDEX-002"
title: "Watch progress and stop a run"
priority: "1"
area: "index"
feature: "indexes"
round_journey: "J2"
spec: "specs/index/journeys/UJ-INDEX-002-stop-run.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "3714, 3715, 3716"
written: "2026-12-09 Sshchornyi"
report: "reports/index/2026-12-09-Sshchornyi.md"
---

# UJ-INDEX-002 — Watch progress and stop a run

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Watch progress, stop a run |
| Old app path | WORKS |
| Old TMS / auto cases | 3714, 3715, 3716 |
| NG app equivalent | Run controls; e2e `index.streaming.spec` |
| Spec | [`UJ-INDEX-002-stop-run.js`](../../specs/index/journeys/UJ-INDEX-002-stop-run.js) · `./run.sh UJ-INDEX-002` from `specs/index/` |
| Evidence (latest run) | [UJ-INDEX-002 evidence](../../evidence/index/UJ-INDEX-002.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/index.md) |

| Step | Action (UI) | Old app — observed | New app — expected | Evidence |
|---|---|---|---|---|
| 0 | Seed 240 `qa5-big-*.md`/`qa5-bulk-*.txt` in the bucket (API) | uploaded, 200 | fixtures exist | [j2-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-002-0.png) |
| 1 | Start index `qa5-j2b` | "Indexing…" + progress text + Stop | in-progress status + Stop control | [j2-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-002-1.png) |
| 2 | Click Stop, confirm | banner "Stopped", Reindex offered | confirm dialog "Are you sure to stop the indexing process?" (Cancel / Discard); then status Stopped/Cancelled; Reindex available | [j2-2-dialog.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-002-2-dialog.png), [j2-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-index/UJ-INDEX-002-2.png) |

Docs vs observed: none. Note: a 43-file run (`qa5-j2`) finished in ~25 s, so Stop needs ≥200 files to be catchable.
Control run: let the same index finish without Stop (`qa5-j2` → completed 42 indexed, 1 not indexed).
