---
id: "UJ-EXPORT-002"
status: "DRAFT"
title: "Import an exported toolkit file"
priority: "2"
area: "toolkit"
feature: "toolkits"
round_journey: "— (draft)"
spec: "none (no spec file; blocked until toolkit export exists)"
old_status: "NOT WALKED"
old_app: "dev.elitea.ai"
ng_app: "demo.elitea.ai"
tms_cases: "not checked (check TMS before the first run)"
written: "2026-12-24 DzianisSlava (draft, not run)"
report: "not run: blocked, toolkit export is not implemented in either app (see UJ-EXPORT-001); the import file format is assumed .json, not confirmed"
---

# UJ-EXPORT-002 — Import an exported toolkit file

Priority **2** · old app **NOT WALKED** · status **BLOCKED: waits for toolkit export (UJ-EXPORT-001)**

| | |
|---|---|
| Goal | A user brings an exported toolkit into another project and is told to add the credentials |
| Docs | `docs/asp/import-export.mdx` (branch `mintlify`): "Import", "Toolkits During Import" |
| Spec | none — no spec file (blocked until toolkit export exists) |
| Not repeated here | toolkits that arrive inside an agent file (UJ-AGENT-022), including reuse and unknown types |

**Preconditions:** the import format is assumed `.json` until the team confirms it (the v1 import dialog code `useImport.hooks.js` accepts only `.md` and `.zip`); a toolkit file from UJ-EXPORT-001 (export is not implemented yet — see the status line); a second project with no toolkit of the same type and name.

| Step | Action (UI) | Old app | New app: expected (observable in UI) |
|---|---|---|---|
| 1 | In v1, look for an import entry that takes the toolkit file | no entry in the v1 import dialog code (it accepts only `.md` and `.zip`; to verify when toolkit export exists) | An entry exists (to verify when toolkit export exists) |
| 2 | Import the file into the second project | not observable until export ships | The toolkit appears with the same type, name, tools and non-credential settings (to verify when toolkit export exists) |
| 3 | Open the toolkit | not observable until export ships | Credentials are empty and the UI says what to set up (to verify when toolkit export exists) |
| 4 | Import the same file again | not observable until export ships | The existing toolkit is reused and no duplicate appears (to verify when toolkit export exists) |

**Cleanup:** delete the imported toolkit.

To verify (every step): the docs describe these rules only for agent and pipeline import:
- credentials must be configured again after import
- a toolkit with the same type and name is reused and the selected tools are added to it
- a deprecated toolkit type is skipped with a message that names it

Update 2026-12-28: toolkit export is not implemented yet in either app (team answer), so there is no toolkit file to import; the journey cannot run until export ships. The team answered the file format is most likely `.json` (not confirmed). Run this journey when toolkit export exists and the format is confirmed.