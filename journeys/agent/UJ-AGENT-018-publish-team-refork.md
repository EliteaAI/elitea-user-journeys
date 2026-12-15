---
id: "UJ-AGENT-018"
title: "Ship a multi-agent team: publish it with its sub-agent's skills, let colleagues read it in Agent Hub and fork it as often as they need"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J18"
spec: "specs/agent/journeys/UJ-AGENT-018-publish-team-refork.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: ""
written: "2026-12-09 AksanaBakovets"
report: "reports/agent/2026-12-09-AksanaBakovets.md"
---

# UJ-AGENT-018 — Ship a multi-agent team: publish it with its sub-agent's skills, let colleagues read it in Agent Hub and fork it as often as they need

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Spec | [`UJ-AGENT-018-publish-team-refork.js`](../../specs/agent/journeys/UJ-AGENT-018-publish-team-refork.js) · `./run.sh UJ-AGENT-018` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-018 evidence](../../evidence/agent/UJ-AGENT-018.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

Goal: *"I publish an agent whose sub-agent uses a skill, both on a shared model. Validation passes. Colleagues read
the full welcome in Agent Hub and fork it — twice into the same project and once into another — and each fork is
their own."*
Old TMS: ELITEA-3802, 0159, 0181, 4119, 4120, 4121, 4308, 4309, 4310.
Old UI path: agent → Publish wizard → Agent Hub → card → Show more → Fork → project → Confirm.
New app entry: publish wizard (`agent-lifecycle/ui/PublishWizard*`), catalog card, fork dialog. Parity manifest:
`API-002 forkAgent` and `PERM-029` are **todo**.

| Step | Action (UI) | Old app (observed 2026-12-11) | New app — expected (in UI) | Evidence |
|---|---|---|---|---|
| 0 | Seed over API: `QA5-team` (`Ref: TEAM-1`, 6-line welcome message) with sub-agent `QA5-team-child` + skill `qa5-team-skill` (`Ref: TSKILL-1`), both on a shared public model | QA5-team 86 → QA5-team-child 85 + skill `qa5-team-skill` 47, all on Claude Haiku 5.5 (shared from project 1); descriptions and instructions lengthened for validation | fixtures exist | [j18-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-0.png) |
| 1 | Publish `QA5-team` → Validation | first run: Critical 2, both labelled `[sub-agent: QA5-team-child (base)]` (instructions < 100 chars, vague description); after the fix: no critical, no model finding, Publish enabled (`old/j18-1.png`). Once a transient "Validation failed" with no findings, OK on retry | validation passes, no model error | [j18-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-1.png) |
| 2 | Publish | published `qa5-team-pub` (99); later `qa5-team-pub2` (100) with a 13-line welcome (`old/j18-2.png`) | published version listed | [j18-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-2.png) |
| 3 | Agent Hub → `QA5-team` card | 6-line welcome: shown in full, no Show more (8-line clamp); 13-line welcome: clamped with **Show more** (`old/j18-3.png`) | Show more visible for the welcome | [j18-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-3.png) |
| 4 | Show more | Show more → full text ending `QA5-WELCOME-END`, same as the editor; button becomes **Show less** (`old/j18-4.png`) | full welcome text visible | [j18-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-4.png) |
| 5 | Fork into project 18, then fork again into 18 | Fork is in the panel's icon-only menu (Export / Fork / Share) → "Fork parameters": project, main entity, nested QA5-team-child, "Include qa5-team-skill" ticked → "Fork Complete": 2 agents, 1 skill. Two forks in 761: 87 and 89 (`old/j18-5a.png`, `old/j18-5.png`) | two forks in the list | [j18-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-5.png) |
| 6 | Fork into the second project (demo 25 / old 406) | fork into 406 "Bugs & Features" → 1136 (+ child 1137) (`old/j18-6.png`) | fork in the other project | [j18-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-6.png) |
| 7 | Rename the first fork; ask the second "Who are you? use your sub-agent" | rename 87 → QA5-team-fork1; 86 and 89 keep their names; 89 delegates: `Ref: TCHILD-1` + `Ref: TEAM-1`, but ⚠ **no** `Ref: TSKILL-1` — the skill is not used, also in the original child alone (control `old/j18-7-ctrl.png`) (`old/j18-7.png`) | second fork's name unchanged; reply contains `TSKILL-1` | [j18-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-018-7.png) |

New app (2026-12-11, demo.elitea.ai project 18, run `12112105`, `KNOWN`): validation WARN only (no conversation starters), publish works once the admin block is off, Fork lists the other projects only (id 23 "Bugs & Features", not 25) with no nested-agent / "Include skill" choice, two forks carry the sub-agent, a fork delegates; **D21** a multi-line welcome renders with its line breaks collapsed, so no Show more (control `12112028`: a long paragraph does). Fixtures (last run): team 396, sub-agent 395, skill 28, forks 64 and 67 in project 23.

Control run: publish `QA5-team-child` alone. If it validates and step 1 doesn't, the defect is in the nested
validation. Fork once (as UJ-AGENT-006) to separate "fork broken" from "re-fork broken".
