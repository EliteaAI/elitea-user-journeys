# UJ-FORK-008 — What travels with a fork: model fallback, starters above the limit, Auto-discovery, editor notes, avatar: latest run

**NOT RUN as a verdict** · 2026-12-28 · maryna-apanasik · demo.elitea.ai · old app **WORKS** · priority 2

Journey: [UJ-FORK-008](../../journeys/fork/UJ-FORK-008-fork-keeps-settings.md) · spec: [UJ-FORK-008-fork-keeps-settings.js](../../specs/fork/journeys/UJ-FORK-008-fork-keeps-settings.js) · report: [2026-12-28-maryna-apanasik-UJ-FORK-008.md](../../reports/fork/2026-12-28-maryna-apanasik-UJ-FORK-008.md) · [history](../../history/fork/UJ-FORK-008.md)

The spec used its three runs on harness and setup problems (two crashes on a native file chooser, one on a leave-page dialog from
an interactive probe) before any product check ran, so there is no run JSON, video or screenshot set to publish. The report holds
what was seen by hand: D1 no Auto-discovery switch, D2 Fork leaves the user on the source, D3 stale Editor notes in the Fork dialog
right after Save. A run with `FORCE=1` (user's decision) produces the first verdict.
