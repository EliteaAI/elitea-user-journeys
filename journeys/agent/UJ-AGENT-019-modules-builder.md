---
id: "UJ-AGENT-019"
title: "Give the agent built-in abilities per version, see them work, and let the Builder module change it safely"
priority: "1"
area: "agent"
feature: "agents"
round_journey: "J19"
spec: "specs/agent/journeys/UJ-AGENT-019-modules-builder.js"
old_status: "DIFFERS"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: ""
written: "2026-12-09 AksanaBakovets"
report: "reports/agent/2026-12-09-AksanaBakovets.md"
---

# UJ-AGENT-019 — Give the agent built-in abilities per version, see them work, and let the Builder module change it safely

Priority **1** · old app **WORKS. Minor deviations from TMS**

| | |
|---|---|
| Spec | [`UJ-AGENT-019-modules-builder.js`](../../specs/agent/journeys/UJ-AGENT-019-modules-builder.js) · `./run.sh UJ-AGENT-019` from `specs/agent/` |
| Evidence (latest run) | [UJ-AGENT-019 evidence](../../evidence/agent/UJ-AGENT-019.md): verdict, video, a screenshot per step |
| Status | [MAPPING.md](../../MAPPING.md) · [history](../../history/agent.md) |

Goal (user words): *"I switch on the built-in modules my agent needs, keep different sets on different versions,
and see them work in the test chat. When I ask the Builder module to change my agent from chat, it changes only what I
asked for and never overwrites someone else's edit."*
Old TMS: ELITEA-4778–4787, 3097, 3098, 3104, 0043, 4749.
Old UI path: agent → Tools → **Modules** → switches → Save / Discard / Save As Version → Test Agent; ⋮ → VERSION → Delete.
New app entry: Configuration → `agent-toolkits-section` → **INTERNAL TOOLS** grid (`AgentInternalToolSwitch`, Show all /
Show less `application-tools-show-more`), version menu `agent-version-delete`. **Parity difference (decision 2, 2026-12-14):**
the grid instead of the + Modules menu. TMS 4778 (layout), 4780 (ON-first order), 4781, 4782 and 4786 (menu scroll,
keyboard, stays open) are recorded as parity differences and not checked. NG module names: Attachments, Image creation,
Data Analysis, Agent & Pipeline Builder, Planner, Ask User, Python sandbox, Swarm Mode, Sub-agents, Smart Tools Selection.

| Step | Action (UI) | Old app (observed 2026-12-14) | New app — expected (in UI) | Evidence |
|---|---|---|---|---|
| 0 | Seed over API: agent `QA5-mod` (instructions `You are a helpful assistant.` + `Ref: MOD-1`, no modules) | QA5-mod 98 / base 112 | fixture exists | [j19-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-0.png) |
| 1 | Open `QA5-mod` → Configuration → Tools | Tools row Toolkit · MCP · Agent · Pipeline · **Modules**; menu "Search modules..." with 11 switch rows, all OFF; tooltip = description (`old/j19-1.png`) | INTERNAL TOOLS grid lists the 10 NG modules once each, all OFF (parity difference: grid, not menu) | [j19-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-1.png) |
| 2 | Click **Toolkit**, close; click **Agent**, close | both open their lists next to Modules (4787) | both lists open while the grid is shown | [j19-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-2.png) |
| 3 | Switch **Python sandbox** and **Planner** ON | Save and Discard go from disabled to enabled (`old/j19-3.png`) | both switches ON; Save and Discard enabled | [j19-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-3.png) |
| 4 | Save → reload | toast "The agent has been updated"; after reload Planner + Python Sandbox ON, listed first (`old/j19-4.png`) | toast shown; after reload the two switches ON, all others OFF | [j19-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-4.png) |
| 5 | Switch **Ask User** ON → Discard → confirm | "Warning / Are you sure you want to discard changes?" → Discard → Planner + Python Sandbox only (`old/j19-5.png`) | Ask User OFF again; Python sandbox + Planner ON | [j19-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-5.png) |
| 6 | Python sandbox OFF, **Agent & Pipeline Builder** ON → Save As Version `mod-v2` | "Create version / Name / Save" → mod-v2 opens with Planner + Elitea Builder (`old/j19-6.png`) | `mod-v2` opens: Builder + Planner ON, Python sandbox OFF | [j19-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-6.png) |
| 7 | Version selector: base → `mod-v2` → base | base = Planner + Python Sandbox, v2 = Planner + Elitea Builder, every switch (`old/j19-7.png`) | each version shows its own switches every time | [j19-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-7.png) |
| 8 | base test chat: "Use the Python sandbox to compute 6*7, then print exactly MOD-PY-<result>." | reply `MOD-PY-42`; Thoughts "Python sandbox: pyodide_sandbox · 780ms" (`old/j19-8.png`) | reply has `MOD-PY-42`; Thoughts show a Python sandbox call | [j19-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-8.png) |
| 9 | Under that reply: **Copy markdown**, then **Copy text** | "Markdown copied to clipboard." / "Text copied to clipboard." (`old/j19-9.png`) | a toast after each click | [j19-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-9.png) |
| 10 | `mod-v2` test chat: "Using the Agent & Pipeline Builder, add the line 'Ref: MOD-2' at the end of the instructions of the base version of QA5-mod. Change nothing else." | Thoughts builder_read → builder_propose → builder_apply; base = `Ref: MOD-1` + `Ref: MOD-2`, modules untouched (`old/j19-10.png`). Naming "version mod-v2" made it ask back (not found) | Thoughts show the Builder's read/propose/apply (or patch) calls; base after reload = `Ref: MOD-1` + `Ref: MOD-2` | [j19-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-10.png) |
| 11 | Ask the Builder to **propose** (not apply) `Ref: MOD-4` on base → second tab: base instructions = `Ref: MOD-3`, Save → first tab: "go" | changeset shown + "Reply go"; after the other edit: "I didn't apply anything. The apply failed with a conflict…" + a new proposal; base stays `Ref: MOD-3` (`old/j19-11a.png`, `old/j19-11b.png`, `old/j19-11.png`) | reply reports a conflict; base after reload = `Ref: MOD-3`, no `MOD-4` | [j19-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-11.png) |
| 12 | Open `mod-v2` → version menu → Delete; click inside the dialog; click the overlay | "Delete confirmation / Are you sure to delete the mod-v2 version? It can't be restored."; inner click keeps it, overlay closes it (`old/j19-12.png`) | confirmation names `mod-v2`; inner click keeps it, outside click closes it; base (default) has no enabled Delete | [j19-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-agent/UJ-AGENT-019-12.png) |

Control run: step 8's prompt on `mod-v2` (Python sandbox OFF). No sandbox call there + one in step 8 = the switch drives
the runtime. If neither has one, the defect is in the module runtime, not the switch.
Step 11 depends on the model following "propose only". If it applies at once, repeat the step once. If it still applies, record
"not reproducible from the UI" and leave 3104 to an API check.
