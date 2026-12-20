---
id: "UJ-GOVERNANCE-013"
title: "Only ship a version that is not worse"
priority: "1"
area: "governance"
feature: "eval-framework"
round_journey: "J13"
spec: "specs/governance/journeys/UJ-GOVERNANCE-013-release-gate.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "none in TMS (no compare/gate case); docs `agent-evaluation.mdx:673-685` (Catch a regression, Compare two versions)"
written: "2026-12-18 aliaksandr-valadzko"
report: "reports/governance/2026-12-18-aliaksandr-valadzko.md"
---

# UJ-GOVERNANCE-013 — Only ship a version that is not worse

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Only ship a version that is not worse — v2 is run on the same dataset as v1 and compared with it, the regression is shown per dimension, the agent gets a verdict, and the failing version can't be published while the fixed one can |
| Old app path | Agent → Evaluate → suite → Version v2 → Evaluate → **Results History** (score delta "-50" vs the previous scored run) → run: Dimension table, Performance vs Run #N; project Settings → **Monitoring** (Passed / Warning / Failed per agent); ⋮ → Publish (no evaluation gate) |
| Old TMS / auto cases | none in TMS (no compare/gate case); docs `agent-evaluation.mdx:673-685` (Catch a regression, Compare two versions) |
| NG app equivalent | Agent → Evaluation → Runs → `run-scorecard` → `run-comparison` (Overall score, per-dimension deltas) → Datasets → `release-gate-suite` (`release-gate-toggle`, `release-gate-regression`, criteria Min score / Max drop, `release-gate-save`) → Governance → Registry (risk tier) → ⋮ → Publish → `request-publish-dialog` → Governance → Change requests → `change-request-gate` |
| Spec | [`UJ-GOVERNANCE-013-release-gate.js`](../../specs/governance/journeys/UJ-GOVERNANCE-013-release-gate.js) · `./run.sh UJ-GOVERNANCE-013` from `specs/governance/` |
| Evidence (latest run) | [UJ-GOVERNANCE-013 evidence](../../evidence/governance/UJ-GOVERNANCE-013.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/governance.md) |

Old app = dev 564 (fixtures `work/J13/seed_old.sh`). The release gate is an **NG feature** (docs `apps/elitea-docs/.../agent-lifecycle.mdx` §Evaluation gate, `publishing.mdx` §Publish with approval): a dataset marked as a gate suite with criteria "Score at least" (Min score 0-100) and "Drop at most" (Max drop, points below the current release), run when a change request is submitted; the gate only runs for agents at tier medium or above (low publishes directly). So NG walks: v1 scored and published (low) → tier Medium → gate on → v2 requested → gate Failed → v3 requested → gate Passed, waiting for an approval (one user: the author can't approve, four eyes). Weights stay 1 so P13 can't mask the gate.

| Step | Action (UI) | Old app — observed (dev 564) | New app — expected (observable in UI) | New evidence file |
|---|---|---|---|---|
| 0 | Seed fixtures over the API: agent with versions v1 (good), v2 (regressed: always "Rome"), v3 (fixed); dataset 2 cases (France, Japan); 2 AI dimensions weight 1: correct, english | agent 247 (versions base 296 / v2 297 / v3 298), dataset 48, dims 46/47 (correct, marker), suite 35 | fixtures exist | [j13-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-0.png) |
| 1 | v1 → Runs: dataset + both dimensions → Run evaluation | Version base → Evaluate → #188 Total 100 ([j13-2-base.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j13-2-base.png)) | finished · 2 of 2 · Score 100 | [j13-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-1.png) |
| 2 | v2 → same dataset and dimensions → Run evaluation | Version v2 → Evaluate → #189 Total 50 | finished · 2 of 2 · Score 50 | [j13-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-2.png) |
| 3 | v2 scorecard: comparison with the previous run, per dimension | History "-50" vs Run #188; Dimension table marker 0/2 ([j13-4-history.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j13-4-history.png)) | "Against run <v1 run>", Overall score -50, correct -100, english 0 | [j13-3-comparison.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-3-comparison.png) |
| 4 | Verdict for v2 | Monitoring: Warning · 50.0 · 1 target(s) missed ([j13-8-monitoring.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j13-8-monitoring.png)) | Passed / Warning / Failed with a reason (**P14**) | [j13-4-verdict.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-4-verdict.png) |
| 5 | Publish v1 (low tier): ⋮ → Publish → wizard | wizard Preparation / Validation / Publishing, no score check ([j13-9-publish.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/old-j13-9-publish.png)) | "This version is published to the Catalog." | [j13-5-published.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-5-published.png) |
| 6 | Governance → Registry: tier Medium → Save | no registry / tier in old | Risk tier Medium saved | [j13-6-tier.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-6-tier.png) |
| 7 | Datasets → dataset → Release gate on, Regression suite, english "Score at least" 70, correct "Drop at most" 10 → Save gate settings | no gate | fields "Min score (0-100)" / "Max drop (points)"; saved and read back | [j13-7-gate.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-7-gate.png) |
| 8 | v2 → ⋮ → Publish → Request publish → Submit for approval | no gate | "Change request #N is Submitted. It needs 1 approval(s)…" | [j13-8-request.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-8-request.png) |
| 9 | Governance → Change requests → v2 request | no gate | Release gate **Failed**: "dimension … more than 10.00 points below the current release's 100.00", regressed cases France + Japan | [j13-9-gate-failed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-9-gate-failed.png) |
| 10 | The v2 publish is blocked | old: nothing stops a worse version | request stays Submitted; Withdraw → withdrawn | [j13-10-blocked.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-10-blocked.png) |
| 11 | v3 → Request publish → its gate | old: no gate | gate **Passed**, no failures, Approvals (0 of 1) | [j13-11-gate-passed.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-11-gate-passed.png) |
| 12 | Cleanup: withdraw the v3 request, tier back to Low | — | withdrawn; Risk tier Low | [j13-12-cleanup.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-12-cleanup.png) |
| 13 | Cleanup: unpublish v1 | — | "This version is no longer published." | [j13-13-unpublished.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-governance/UJ-GOVERNANCE-013-13-unpublished.png) |

Docs vs observed: old docs (`agent-evaluation.mdx:673-685`) put the release decision on the user ("compare their scores in the Run History section … before deploying it"); the old app has no gate, so steps 6–11 are judged against the NG docs (`agent-lifecycle.mdx` §Evaluation gate). The deck's per-agent verdict (Passed / Warning / Failed) exists in old only on the Monitoring page (scheduled/Run now evaluation, rules `eval_auto_rules.py:585-601`: Failed below 50, Warning on a missed target or coverage < 80 %), not on a suite run.
⚠ new app: the gate runs only for tier medium+ (a low-tier agent publishes with no gate even when it has gate suites — `agent-lifecycle.mdx` tier table "low · Not run"); approval needs a 2nd user, so a one-user journey ends at "gate Passed, 0 of 1 approvals". The gate's failure text and regressed cases name dimensions by **id** (P33). The approval refusal for the author is "You proposed this change, so someone else must approve it." (four eyes is checked before the gate).

Control run for J13: v3 (same instructions as v1) passes the same gate in the same run, so v2's Failed is the regression, not the gate config. Code: gate started at submit (`services/elitea-main/internal/infra/db/repos/agent_lifecycle.go:1101`), approval refused while failed (`domain/agentlifecycle/policy.go:213-233`, 409 `release_gate_failed`), "no worse than" criterion (`releasegate/criteria.go:274-294`).

New-app fixtures J13 (run 12182309, project 15): agent `QA5-evl13-gate-12182309` 76 (versions v1 88 / v2 89 / v3 90; published clone `qa5-evl13-v1-12182309` unpublished → `…-withdrawn-1` draft), dataset 33 (gate suite still marked), dimensions 43 (correct) / 44 (english), runs 67 / 68, change requests 74 (v1 publish, published) / 75 (v2, gate failed, withdrawn) / 76 (v3, gate passed, withdrawn), gate runs started by the requests; tier back to low. Try 1 (12182256, FAIL: the NG model ignored the marker line on v1 too, so v1 scored 50 — fixture changed to a wrong-capital regression): agent 75 (84/85/86), dataset 32, dims 41/42, runs 61/62, requests 71/72/73 (withdrawn), v1 unpublished, tier low. Marker `Ref: EVL13-1-<run>` in the instructions.
Old-app fixtures J13 (dev 564): agent `QA5-evl13-gate-12182216` 247 (base 296 / v2 297 / v3 298), dataset 48 (cases 94/95), dims 46 correct / 47 marker, suite 35 (bindings 111/112), runs #188 (100) / #189 (50) / #190 (100); monitored briefly (Run now job 107, item Warning) then removed from monitoring. Nothing published.
