---
id: "UJ-SKILL-003"
title: "Evolve safely with versions"
priority: "1"
area: "skill"
feature: "skills"
round_journey: "J3"
spec: "specs/skill/j3-versions.js"
old_status: "WORKS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "ELITEA-3289–3352, 2437, 1789; `test_skill_agent_version_selector.py`, `test_skill_version_set_default.py`"
written: "2026-12-01 aliaksandr-valadzko"
report: "reports/skill/2026-12-01-aliaksandr-valadzko.md"
---

# UJ-SKILL-003 — Evolve safely with versions

Priority **1** · old app **WORKS**

| | |
|---|---|
| Goal | Evolve safely with versions: make v2, compare, keep agent A on v2 while agent B stays on base |
| Old app path | Save As Version; card `base ⌄` → Versions → v2 |
| Old TMS / auto cases | ELITEA-3289–3352, 2437, 1789; `test_skill_agent_version_selector.py`, `test_skill_version_set_default.py` |
| NG app equivalent | version dropdown, New version, Compare, Set default; card version switch (promised by ng docs) |
| Spec | [`j3-versions.js`](../../specs/skill/j3-versions.js) · `./run.sh 3` from `specs/skill/` |
| Status and evidence | [MAPPING.md](../../MAPPING.md) · [history](../../history/skill.md) |

| Step | Action (UI) | Old app — observed | New app — expected | New evidence |
|---|---|---|---|---|
| 0 | Seed (API): `qa5-haiku-reply-<run>` base (`Seal: HK-BASE-1`, Title Case); agents A, B each with the skill at base | — | — | `evidence/j3-0.png` |
| 1 | Skill editor → New version `v2`, instructions all-lowercase + `Seal: HK-V2-2`, save | Save As Version (`old/j5-2-menu.png` menu shows VERSION section) | version dropdown lists `base` and `v2` | `evidence/j3-1.png` |
| 2 | Compare versions | (old: editable side-by-side) | read-only diff shows both `HK-BASE-1` and `HK-V2-2` | `evidence/j3-2.png` |
| 3 | Agent A → skill card → version name → **v2** | card `base ⌄` → *Versions*: base / v2 → card shows **v2** (`old/j3-2-versions.png`, `old/j3-3-v2-pinned.png`) | card shows `v2` (ng docs: "select the version name on the card to switch") | `evidence/j3-3.png` |
| 4 | Agent A chat: "Write a short haiku about autumn." | reply lowercase, `Seal: HK-V2-2` (`old/j3-5-agentA-v2-reply.png`) | reply contains `Seal: HK-V2-2` | `evidence/j3-4.png` |
| 5 | Agent B chat: same message | (B stays on base) | reply contains `Seal: HK-BASE-1` | `evidence/j3-5.png` |
| 6 | Set `v2` as default; reopen agent B card | old menu "Set as a default" | agent B card still `base` (ng docs: default affects new attachments only) | `evidence/j3-6.png` |

Docs vs observed: none (old docs and old app agree: per-agent version pin on the card).
Control: if step 3 has no control, run step 4 anyway to show which text agent A uses; then Restore v2 onto base as the
only new-app way to propagate (affects every agent; recorded, not a pass).
