# UJ-PIPELINE-008 — Keep versions of a pipeline, pick the default, compare the selector with Agents and Skills: latest run

**KNOWN** · run `12181031` · published 2026-12-18 09:25 UTC · bhargavipatel22 · round · demo.elitea.ai · journey verdict **PARTIAL · run KNOWN** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-PIPELINE-008](../../journeys/pipeline/UJ-PIPELINE-008-versions-selector.md) · spec: [UJ-PIPELINE-008-versions-selector.js](../../specs/pipeline/journeys/UJ-PIPELINE-008-versions-selector.js) · report: [2026-12-09-bhargavipatel22.md](../../reports/pipeline/2026-12-09-bhargavipatel22.md) · [history](../../history/pipeline/UJ-PIPELINE-008.md) · all files: Release [`evidence-pipeline`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-pipeline)

🎬 **Video of the whole run:** [UJ-PIPELINE-008-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced · **D2** reproduced · **D3** reproduced · **D4** reproduced · **U1** reproduced · **U2** reproduced

## Step 0 ✔ Seed fixtures (API) and the named versions (UI)


![UJ-PIPELINE-008-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-0.png)

## Step 1 ✔ ELITEA-0812: Save as new version redirects to the new version

- ✔ the page opens on the base version and the selector shows it → "base"
- ✔ a node was added (Save becomes usable) → "2 -> 3"
- ✔ dialog closed, no error notice → "https://demo.elitea.ai/app/pipelines/latest/937/1025"
- ✔ redirected to the new version: selector shows test-v2 → "test-v2"
- ✔ the page is functional: the added node is on the canvas → "3"

![UJ-PIPELINE-008-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-1.png)

## Step 2 ✔ ELITEA-2002: Create a pipeline version, switch back and forth

- ✔ v1_test is listed in the version dropdown → "v1_test, test-v2, feature/update-v1, dev-test, staging-v2, Production-v1, base"
- ✔ base keeps the original topology (no added node) → "2 -> 2"
- ✔ v1_test shows the added LLM node → "3 expected, got 3"

![UJ-PIPELINE-008-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-2.png)

## Step 3 ✘ ELITEA-2003: Delete a pipeline version

- ✔ ver_to_delete is selected → "ver_to_delete"
- ✔ the delete dialog names the version → "Delete version\nAre you sure you want to delete ver_to_delete? Enter the name to complete the action.\nName\nCancel\nDelete"
- ✘ the dialog asks only to confirm (dev: Cancel / Delete, no name to type) `[U2]` → "1 text field(s)"
- ✔ ver_to_delete is gone from the dropdown → "v1_test, test-v2, feature/update-v1, dev-test, staging-v2, Production-v1, base"
- ✔ the page falls back to the default version (base) → "base"

![UJ-PIPELINE-008-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-3.png)

## Step 4 ✘ ELITEA-2063: Version dropdown and switch

- ✘ a "VERSION:" label sits before the selector `[U1]` → "label count 0"
- ✔ the selector shows base → "base"
- ✔ the dropdown lists every version → "v1_test, test-v2, feature/update-v1, dev-test, staging-v2, Production-v1, base"
- ✔ selected version name appears in the selector → "test-v2"
- ✔ canvas shows the topology of test-v2 (one more node) → "2 -> 3"
- ✔ the Version ID in Information changes → "1012 -> 1025"
- ✔ base restores the original topology and Version ID → "2 nodes, id 1012"

![UJ-PIPELINE-008-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-4.png)

## Step 5 ✔ ELITEA-3274: The selector opens and lists all versions

- ✔ the dropdown opens and lists all 7 versions → "v1_test, test-v2, feature/update-v1, dev-test, staging-v2, Production-v1, base"
- ✔ no JavaScript error was logged → ""

![UJ-PIPELINE-008-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-5.png)
![UJ-PIPELINE-008-5-dropdown.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-5-dropdown.png)

## Step 6 ✔ ELITEA-3275: Selected indicator (checkmark and row highlight)

- ✔ the selected row (base) shows a checkmark → "base"
- ✔ the selected row is highlighted → "rgba(74, 77, 232, 0.22)"
- ✔ the new selection (Production-v1) has checkmark and highlight → "Production-v1 rgba(74, 77, 232, 0.22)"
- ✔ the previous version has no checkmark → "Production-v1"

![UJ-PIPELINE-008-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-6.png)

## Step 7 ✘ ELITEA-3276: Default version pin icon and tooltip

- ✘ the default row (base, not selected) shows a pin icon `[D1]` → "svg 0, text \"base\""
- ✘ the pin carries the tooltip "Default version" `[D1]` → "label count 0"
- ✘ every non-default row has its own "Set as default" control `[D1]` → "0 on the staging-v2 row"
- ✔ Production-v1 is marked as the default and still shows the checkmark (both indicators coexist) → "Production-v1 – 18.12.2026 | Thota Bhargavi Patel · Dec 18, 2026, 10:32 AM | DEFAULT check=true"
- ✔ the default stays marked when another version is selected; the checkmark follows the selection → "Production-v1 – 18.12.2026 | Thota Bhargavi Patel · Dec 18, 2026, 10:32 AM | DEFAULT check=false"

![UJ-PIPELINE-008-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-7.png)
![UJ-PIPELINE-008-7-default-row.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-7-default-row.png)

## Step 8 ✔ ELITEA-3277: Switching version updates the canvas topology

- ✔ the selector shows the new version → "test-v2"
- ✔ the canvas has the extra node and its connections → "nodes 2 -> 3, edges 1 -> 2"
- ✔ all nodes are rendered with labels → "End | Ask LLM Entrypoint | Printer_1 Printer"
- ✔ back on base the original topology returns → "nodes 2, edges 1"

![UJ-PIPELINE-008-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-8.png)

## Step 9 ✘ ELITEA-3278: Version search by name (PARTLY RUN: one creator only)

- ✘ the search field is visible and says "Search by version or author" `[D3]` → "Search versions"
- ✔ "prod" finds only Production-v1, "PROD" does the same (case-insensitive) → "Production-v1 / Production-v1"
- ✔ "v" lists every version whose name contains v → "Production-v1, v1_test, test-v2, feature/update-v1, dev-test, staging-v2, base"
- ✔ clearing the field returns every version → "Production-v1, v1_test, test-v2, feature/update-v1, dev-test, staging-v2, base"
- ✔ the creator name finds the versions that account created → "\"thota\" -> Production-v1, v1_test, test-v2, feature/update-v1, dev-test, staging-v2, base"
- ✔ "feature/update" finds feature/update-v1 → "feature/update-v1"
- ✔ "-" finds the names with a hyphen → "Production-v1, test-v2, feature/update-v1, dev-test, staging-v2"
- ℹ "_" and "." matched through the creator e-mail in dev; not asserted → {"under": "Production-v1, v1_test, test-v2, feature/update-v1, dev-test, staging-v2, base", "dot": "Production-v1, v1_test, test-v2, feature/update-v1, dev-test, staging-v2, base"}
- ✔ an unknown text shows "No versions found" → "VERSIONS\nNo versions found\nSet as default\nDelete version"
- ✔ no JavaScript error was logged → ""

![UJ-PIPELINE-008-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-9.png)
![UJ-PIPELINE-008-9-no-result.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-9-no-result.png)

## Step 10 ✘ ELITEA-3279: Version metadata

- ✔ Production-v1: date and time in "Mon DD, YYYY, hh:mm" format → "Production-v1 – 18.12.2026 | Thota Bhargavi Patel · Dec 18, 2026, 10:32 AM | DEFAULT"
- ✔ v1_test: date and time in "Mon DD, YYYY, hh:mm" format → "v1_test – 18.12.2026 | Thota Bhargavi Patel · Dec 18, 2026, 10:33 AM"
- ✔ test-v2: date and time in "Mon DD, YYYY, hh:mm" format → "test-v2 – 18.12.2026 | Thota Bhargavi Patel · Dec 18, 2026, 10:32 AM"
- ✔ feature/update-v1: date and time in "Mon DD, YYYY, hh:mm" format → "feature/update-v1 – 18.12.2026 | Thota Bhargavi Patel · Dec 18, 2026, 10:32 AM"
- ✔ dev-test: date and time in "Mon DD, YYYY, hh:mm" format → "dev-test – 18.12.2026 | Thota Bhargavi Patel · Dec 18, 2026, 10:32 AM"
- ✔ staging-v2: date and time in "Mon DD, YYYY, hh:mm" format → "staging-v2 – 18.12.2026 | Thota Bhargavi Patel · Dec 18, 2026, 10:32 AM"
- ✘ base: date and time in "Mon DD, YYYY, hh:mm" format `[D3]` → "base"
- ✔ Production-v1: the creator is shown ("· by <creator>") → "Production-v1 – 18.12.2026 | Thota Bhargavi Patel · Dec 18, 2026, 10:32 AM | DEFAULT"
- ✔ v1_test: the creator is shown ("· by <creator>") → "v1_test – 18.12.2026 | Thota Bhargavi Patel · Dec 18, 2026, 10:33 AM"
- ✔ test-v2: the creator is shown ("· by <creator>") → "test-v2 – 18.12.2026 | Thota Bhargavi Patel · Dec 18, 2026, 10:32 AM"
- ✔ feature/update-v1: the creator is shown ("· by <creator>") → "feature/update-v1 – 18.12.2026 | Thota Bhargavi Patel · Dec 18, 2026, 10:32 AM"
- ✔ dev-test: the creator is shown ("· by <creator>") → "dev-test – 18.12.2026 | Thota Bhargavi Patel · Dec 18, 2026, 10:32 AM"
- ✔ staging-v2: the creator is shown ("· by <creator>") → "staging-v2 – 18.12.2026 | Thota Bhargavi Patel · Dec 18, 2026, 10:32 AM"
- ✘ base: the creator is shown ("· by <creator>") `[D3]` → "base"
- ✘ the version name is shown without a "– DD.MM.YYYY" suffix `[D3]` → "Production-v1 – 18.12.2026, v1_test – 18.12.2026, test-v2 – 18.12.2026, feature/update-v1 – 18.12.2026, dev-test – 18.12.2026, staging-v2 – 18.12.2026, base"

![UJ-PIPELINE-008-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-10.png)
![UJ-PIPELINE-008-10-rows.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-10-rows.png)

## Step 11 ✘ ELITEA-3280: Sorting by timestamp is kept during search

- ✘ the full list is newest first, base last (the default is not moved) `[D1]` → "Production-v1, v1_test, test-v2, feature/update-v1, dev-test, staging-v2, base"
- ✔ without the default, the rest is newest first → "v1_test, test-v2, feature/update-v1, dev-test, staging-v2, base"
- ✔ a search keeps the order of the matching versions ("v" also matches base through the creator name, as in dev) → "Production-v1, v1_test, test-v2, feature/update-v1, dev-test, staging-v2, base"
- ✔ after clearing the search the order is the same as before → "Production-v1, v1_test, test-v2, feature/update-v1, dev-test, staging-v2, base"
- ✔ another search keeps the order too → "Production-v1, test-v2, feature/update-v1, dev-test, staging-v2"

![UJ-PIPELINE-008-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-11.png)

## Step 12 ✘ ELITEA-3281: The selector looks the same in Agents, Pipelines and Skills

- ℹ measures → {"agent": {"w": 239, "rowH": 53, "font": "14px", "ph": "Search versions", "hasSearch": true}, "pipeline": {"w": 279, "rowH": 53, "font": "14px", "ph": "Search versions", "hasSearch": true}, "skill": {"w": 239, "rowH": 36, "font": "14px", "ph": "Search versions", "hasSearch": true}}
- ✘ the dropdown has the same width in all three `[D4]` → "agent 239, pipeline 279, skill 239"
- ✘ the row height is the same in all three `[D4]` → "53 / 53 / 36"
- ✔ the font size is the same in all three → "14px / 14px / 14px"
- ✔ all three have a search field with the same placeholder → "Search versions / Search versions / Search versions"

![UJ-PIPELINE-008-12.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-12.png)
![UJ-PIPELINE-008-12-agent.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-12-agent.png)
![UJ-PIPELINE-008-12-pipeline.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-12-pipeline.png)
![UJ-PIPELINE-008-12-skill.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-12-skill.png)

## Step 13 ✘ ELITEA-0833: Edit the description in a non-latest version

- ✔ the new version v2-qa-desc-12181031 opens → "v2-qa-desc-12181031"
- ✘ Save is disabled while nothing is changed `[D2]` → "disabled=false"
- ✘ a success notice appears `[D2]` → "Ask\nLLM\nEntrypoint | + Starter | Clear Test | Hello, Thota!What can I do for you today?Claude Haiku 5.5 | + Starter | Ask\nLLM\nEntrypoint"
- ✘ Save shows the saved state (disabled again) `[D2]` → "disabled=false"
- ✔ the edited description persists in this version after a reload → "Updated pipeline description v2"
- ✔ the description is updated in the other versions (base) → "Updated pipeline description v2"

![UJ-PIPELINE-008-13.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-13.png)

## Step 14 ✘ ELITEA-0834: Edit the name in a non-latest version

- ✔ the new version v2-qa-name-12181031 opens → "v2-qa-name-12181031"
- ✘ Save is disabled while nothing is changed `[D2]` → "disabled=false"
- ✘ a success notice appears `[D2]` → "Ask\nLLM\nEntrypoint | + Starter | Clear Test | Hello, Thota!What can I do for you today?Claude Haiku 5.5 | Ask\nLLM\nEntrypoint | + Starter | Updated name 12181031"
- ✘ Save shows the saved state (disabled again) `[D2]` → "disabled=false"
- ✔ the edited name persists in this version after a reload → "Updated name 12181031"
- ✔ the name is updated in the other versions (base) → "Updated name 12181031"

![UJ-PIPELINE-008-14.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-pipeline/UJ-PIPELINE-008-14.png)

