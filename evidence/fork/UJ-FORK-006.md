# UJ-FORK-006 — Fork a Catalog skill to edit it: read-only until forked, the fork keeps its files and works in an agent: latest run

**KNOWN** · run `12281010` · published 2026-12-28 07:15 UTC · maryna-apanasik · round · demo.elitea.ai · journey verdict **PARTIAL (D1, D2, D3 reproduced; step 8 blocked by D4)** · old app **WORKS** · priority 1

Journey: [UJ-FORK-006](../../journeys/fork/UJ-FORK-006-fork-catalog-skill.md) · spec: [UJ-FORK-006-fork-catalog-skill.js](../../specs/fork/journeys/UJ-FORK-006-fork-catalog-skill.js) · report: [2026-12-28-maryna-apanasik-UJ-FORK-006.md](../../reports/fork/2026-12-28-maryna-apanasik-UJ-FORK-006.md) · [history](../../history/fork/UJ-FORK-006.md)

Video and screenshots of the run are kept in the QA's round folder (not uploaded to the Release `evidence-fork` yet).

Known defects: **D1** reproduced · **D2** reproduced · **D3** reproduced · **D4** reproduced (environment)


## Step 0 ✔ Seed the agent (API) and import the skill ZIP

- ✔ the skill is imported (listed) and the agent exists → "qa5-fk6-12281010 id 1020"

## Step 1 ✔ Open the skill; turn "Ignore project context" on and Save

- ✔ the base version shows Files (2) and the switch "Ignore project context" on after a reload → "Files (2) · switch true"

## Step 2 ✘ New version v2 with a different seal

- ✘ v2 keeps the two package files (Files (2)) `[D1]` → "Files (0)"
- ✔ v2 keeps "Ignore project context" on → "switch true"

## Step 3 ✔ Publish v2 to the Catalog

- ✔ the version dropdown lists the published version → "qa5-fk6-pub-12281010"

## Step 4 ✔ Open the Catalog listing: text only, with a hint to add it to your project

- ✔ the published skill is listed under Kind=Skills → "qa5-fk6-12281010"
- ✔ the listing shows the v2 instructions as text → " in it. When the user asks for the fork check, reply with one short\nsentence and then the seal line `FORK6-V2-12281010`."
- ✔ nothing on the listing is editable: no text box, no Save, no run settings → "textboxes 0, save/discard 0, settings 0"
- ✔ the listing tells you to add the skill to your project to use the copy → "hint "add it to your project and trust the copy""

## Step 5 ✔ Add to an agent: this makes your own copy

- ✔ agent shows the skill on its Skills card → "qa5-fk6-12281010\nUse when the user asks for the QA5 fork check; answers per its reference rule and ends with the fork seal.\nbase"
- ✔ the agent carries exactly one skill, and it is a new copy, not the original → "agent skills: [{"name":"qa5-fk6-12281010","description":"Use when the user asks for the QA5 fork check; answers per its reference rule and ends with the fork seal.","skill_id":1021,"version_id":1058,"version_name": · original 1020"

## Step 6 ✘ Open the copy: editable, same files, same run setting, v2 text

- ✘ the copy reads Files (2) and lists references/rules.md and scripts/calc.py `[D3]` → "Files (0) · "
- ✔ the copy has the v2 text (the forked version), not the base text → " in it. When the user asks for the fork check, reply with one short\nsentence and then the seal line `FORK6-V2-12281010`."
- ✘ the copy keeps "Ignore project context" on `[D2]` → "switch false"
- ✔ the copy is editable: the instructions box is enabled → "editable true"
- ✔ the copy has one version, named base (the forked v2 is renamed) → "base"

## Step 7 ✔ Edit the copy; the original stays as it was

- ✔ the copy shows your edit after a reload → "asks for the fork check, reply with one short\nsentence and then the seal line `FORK6-EDIT-12281010`."
- ✔ the original v2 still has its v2 text → "r asks for the fork check, reply with one short\nsentence and then the seal line `FORK6-V2-12281010`."

## Step 8 ✘ Chat with the agent: the reply follows your edit and the copied rule file

- ℹ model budget → "QA5-Fork-Agent-12281010\n\nThe usage budget for this work is used up.\n\nRefusals are reported to your administrators.\n\nView project usage\nDetails for support\nless "
- ✘ the reply has the edited seal FORK6-EDIT-12281010 `[D4]` → "QA5-Fork-Agent-12281010\n\nThe usage budget for this work is used up.\n\nRefusals are reported to your administrators.\n\nView project usage\nDetails for support\nless than a minute ago"
- ✘ the reply ends with the rule from the copied file -- FORK6-RULE -- `[D4]` → "QA5-Fork-Agent-12281010\n\nThe usage budget for this work is used up.\n\nRefusals are reported to your administrators.\n\nView project usage\nDetails for support\nless than a minute ago"
- ✔ the reply does not carry the old v2 seal → "QA5-Fork-Agent-12281010\n\nThe usage budget for this work is used up.\n\nRefusals are reported to your administrators.\n\nView project usage\nDetails for support\nless than a minute ago"
