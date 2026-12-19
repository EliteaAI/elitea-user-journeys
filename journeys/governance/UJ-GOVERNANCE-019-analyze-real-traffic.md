---
id: "UJ-GOVERNANCE-019"
title: "Turn real-traffic problems into a fix"
priority: "2"
area: "governance"
feature: "eval-framework"
round_journey: "J19"
spec: "specs/governance/journeys/UJ-GOVERNANCE-019-analyze-real-traffic.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "none in TMS (#7898 has no OneTest cases); #7898 SMK-4, SMK-5, H08, H10 (`evaluation/7898/smoke-results/RESULTS*.md`)"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-019 — Turn real-traffic problems into a fix

Priority **2** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Goal | Turn real-traffic problems into a fix — Analyze with AI reads the agent's real chat turns, ranks findings that cite them (data masked), proposes an instruction fix; accepting it ships a new version and the agent's next score improves |
| Old app path | **dev.elitea.ai 823** (#7898 fixtures, R7898French): Settings → **Monitoring** → row ⋮ **Analyze with AI** → 1. Findings (diagnosis, ranked findings, "Run N · case M" chips) → 2. Instructions (CURRENT / SUGGESTED, Create a new version / Update in place) → Save as new version → name → "Evaluate the new version now" |
| Old TMS / auto cases | none in TMS (#7898 has no OneTest cases); #7898 SMK-4, SMK-5, H08, H10 (`evaluation/7898/smoke-results/RESULTS*.md`) |
| NG app equivalent | **no equivalent found**: reply ⋯ menu / dislike, agent → Evaluation (Enhance with AI only from a finished run, J14), agent → **Workforce** (ladder + scorecard), Settings → Analytics (P3) |
| Spec | [`UJ-GOVERNANCE-019-analyze-real-traffic.js`](../../specs/governance/journeys/UJ-GOVERNANCE-019-analyze-real-traffic.js) · `./run.sh UJ-GOVERNANCE-019` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-019 evidence](../../evidence/governance/UJ-GOVERNANCE-019.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

Old app = **dev.elitea.ai 823** (#7898 fixtures; R7898French "…for an English-speaking support team… Always reply only in French"; memory: an agent that obeys bad instructions gets no instruction fix, fixes start unticked, Save is on the last step, Run now cooldown 5 min). Project-level state changed for the walk only (consent on, French picked), restored after; env-wide eval-auto settings not written (before = J18 baseline = after, `work/J19/old-*-settings.json`).
Old docs/TMS vs observed: no TMS. #7898 SMK-4/SMK-5 expectations held on 12-15; in this walk the model's fix was dropped by the server's evidence check every time, so the accept → new version → better score part is taken from the 12-15 frames (same env, same agent) and marked so. ⚠ old: whether a fix is offered depends on the model's citations, not on the user.

⚠ new app: no analysis of real traffic. Checked where a user would look: the reply's dislike + ⋯ menu (Remember this / Open as document / Fork from here / What the agent saw), agent → Evaluation (Enhance with AI only on a finished run's scorecard, `enhance.go:10-22`, J14), agent → Workforce (capabilities, dismissal ladder "Propose a stage", daily scorecard incl. thumbs-down, `agentworkforce.go:1-35`), agent proposals (a sub-agent saved as a new agent, `agentproposals/handler.go:4-9`), Settings → Analytics (usage counts). NG's Run to completion check does notice ("Blocked on: … only in French"), but nothing turns it into a fix.

| Step | Action (UI) | Old app — observed (dev 823) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed (API): agent v1 "…English-speaking support team… Always reply only in French" + `Ref: EVL19-1-<run>` | R7898French 24 (base 26), real chats 34–39 | fixture exists | [j19-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-019-0.png) |
| 1 | Chat with the agent: 2 turns asking for English | stored chats scored by history run #88 84.15 ([j19-1-monitoring.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j19-1-monitoring.png)) | both replies French + marker | [j19-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-019-1.png) |
| 2 | Dislike the reply → reply ⋯ menu | Monitoring row ⋮ → Analyze with AI ([j19-2-findings.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j19-2-findings.png)) | dislike pressed; an analysis entry on the turn (**P3**) | [j19-2-reply-menu.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-019-2-reply-menu.png) |
| 3 | Agent → Evaluation → Runs | findings + "Run 17 · case 2" chips ([j19-3-findings-1215.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j19-3-findings-1215.png)) | an analysis of real chats with cited turns (**P3**) | [j19-3-evaluation.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-019-3-evaluation.png) |
| 4 | Agent → Workforce | CURRENT vs SUGGESTED, Create a new version ([j19-4-review-1215.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j19-4-review-1215.png)) | findings + an instruction fix to accept (**P3**) | [j19-4-workforce.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-019-4-workforce.png) |
| 5 | Settings → Analytics → Agents | "Version created … Evaluate the new version now", fork live 91.7 ([j19-5-created-1215.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j19-5-created-1215.png)) | an analysis with a fix to ship as a new version (**P3**) | [j19-5-analytics.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-019-5-analytics.png) |

Control run for J19: none needed — no step reaches a product action; the absence is confirmed in code (`git grep` elitea-platform origin/main d29d6279c: no `analyze_monitoring` or traffic analysis in `apps/elitea-web/src` / `services/elitea-main/internal`) and in the four screens. J14 is the control that Enhance with AI works from an evaluation run.

New-app fixtures J19 (run 12190245, project 15): agent `QA5-evl19-traffic-12190245` 88 (v1 107), chat 134. Try 1 `12190243` (FAIL, spec: dislike clicked during Run to completion); diag `specs/diag-j19.js` run 12190241 (agent `QA5-evl19-diag-12190241`, chat 132). Nothing published.
Old-app fixtures J19 (dev 823): none created; R7898French picked and removed, history run #88, 3 analyses (nothing saved, still only `base`).
