# UJ-SKILL-018 — Publish a skill safely: latest run

**KNOWN** · run `12221446` · published 2026-12-22 11:00 UTC · maryna-apanasik · rerun · demo.elitea.ai · journey verdict **PARTIAL** · old app **WORKS** · priority 3

Journey: [UJ-SKILL-018](../../journeys/skill/UJ-SKILL-018-publish-safely.md) · spec: [UJ-SKILL-018-publish-safely.js](../../specs/skill/journeys/UJ-SKILL-018-publish-safely.js) · report: [2026-12-22-1100-maryna-apanasik-rerun.md](../../reports/skill/2026-12-22-1100-maryna-apanasik-rerun.md) · [history](../../history/skill/UJ-SKILL-018.md) · all files: Release [`evidence-skill`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-skill)

🎬 **Video of the whole run:** [UJ-SKILL-018-1.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-1.webm) (download; GitHub doesn't play release videos inline)

Known defects: **U1** reproduced · **U2** not reproduced · **U3** reproduced · **U4** reproduced

## Step 0 ✔ Seed fixtures (API); stop if the platform blocks skill publishing

- ℹ platform policy → {"is_skill_publish_blocked": false, "whitelist": []}

![UJ-SKILL-018-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-0.png)

## Step 1 ✘ Open Publish: the dialog asks for a version name and a category, Continue stays off until both are set

- ✔ Continue is disabled while the version name is empty → "enabled"
- ✘ the dialog shows Publishing Terms with an agree checkbox (old app) `[U1]` → "no terms / checkbox"
- ✔ a name with a space and "!" is refused (letters, numbers, dots, hyphens, underscores only) → "Publish skill\nPublishing snapshots this version under a new name and copies it into the public skill catalog.\nPublished version name\nPublished version name\n\nUse up to 50 letters, digits, dots, dashes or underscores.\n\nCategory\n​\nCategory\nRelease notes (optional)\nRelease notes (optional)\n
- ✔ Continue is enabled once the name and the category are set → "disabled"

![UJ-SKILL-018-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-1.png)

## Step 2 ✔ A valid skill with an icon: the check passes, Publish is enabled

- ✔ the report has no blocking issue → "Publish skill | Publishing snapshots this version under a new name and copies it into the public skill catalog. | Published version name | Published version name | ​ | Category | Quality Assurance | Category | Release notes (optional) | Release notes (optional) | Say what changed. The listing page 
- ✔ Publish is enabled → "Publish skill | Publishing snapshots this version under a new name and copies it into the public skill catalog. | Published version name | Published version name | ​ | Category | Quality Assurance | Category | Release notes (optional) | Release notes (optional) | Say what changed. The listing page 

![UJ-SKILL-018-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-2.png)

## Step 3 ✔ Instructions "Do X" are blocked: the report names the field, Publish stays disabled

- ✔ the report names the instructions as too short → "Publish skill | Publishing snapshots this version under a new name and copies it into the public skill catalog. | Published version name | Published version name | ​ | Category | Quality Assurance | Category | Release notes (optional) | Release notes (optional) | Say what changed. The listing page 
- ✔ Publish is disabled → "Publish skill | Publishing snapshots this version under a new name and copies it into the public skill catalog. | Published version name | Published version name | ​ | Category | Quality Assurance | Category | Release notes (optional) | Release notes (optional) | Say what changed. The listing page 

![UJ-SKILL-018-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-3.png)

## Step 4 ✔ A long placeholder ("TODO: Add instructions here…") is blocked

- ✔ Publish is disabled for placeholder instructions → "Publish skill | Publishing snapshots this version under a new name and copies it into the public skill catalog. | Published version name | Published version name | ​ | Category | Quality Assurance | Category | Release notes (optional) | Release notes (optional) | Say what changed. The listing page 
- ✔ the report says the instructions are a placeholder / stub `[U2]` → "Publish skill | Publishing snapshots this version under a new name and copies it into the public skill catalog. | Published version name | Published version name | ​ | Category | Quality Assurance | Category | Release notes (optional) | Release notes (optional) | Say what changed. The listing page 

![UJ-SKILL-018-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-4.png)

## Step 5 ✘ An API key in the instructions is blocked

- ✘ Publish is disabled when the instructions carry an API key `[U3]` → "Publish skill | Publishing snapshots this version under a new name and copies it into the public skill catalog. | Published version name | Published version name | ​ | Category | Quality Assurance | Category | Release notes (optional) | Release notes (optional) | Say what changed. The listing page 
- ✔ the report names the API key / secret → "Publish skill | Publishing snapshots this version under a new name and copies it into the public skill catalog. | Published version name | Published version name | ​ | Category | Quality Assurance | Category | Release notes (optional) | Release notes (optional) | Say what changed. The listing page 

![UJ-SKILL-018-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-5.png)

## Step 6 ✘ A skill without a custom icon is blocked, and says so

- ✘ Publish is disabled without a custom icon `[U4]` → "Publish skill | Publishing snapshots this version under a new name and copies it into the public skill catalog. | Published version name | Published version name | ​ | Category | Quality Assurance | Category | Release notes (optional) | Release notes (optional) | Say what changed. The listing page 
- ✔ the report names the icon → "Publish skill | Publishing snapshots this version under a new name and copies it into the public skill catalog. | Published version name | Published version name | ​ | Category | Quality Assurance | Category | Release notes (optional) | Release notes (optional) | Say what changed. The listing page 

![UJ-SKILL-018-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-6.png)

## Step 7 ✔ A description under 50 characters is blocked

- ✔ the report names the description as too short → "Publish skill | Publishing snapshots this version under a new name and copies it into the public skill catalog. | Published version name | Published version name | ​ | Category | Quality Assurance | Category | Release notes (optional) | Release notes (optional) | Say what changed. The listing page 
- ✔ Publish is disabled → "Publish skill | Publishing snapshots this version under a new name and copies it into the public skill catalog. | Published version name | Published version name | ​ | Category | Quality Assurance | Category | Release notes (optional) | Release notes (optional) | Say what changed. The listing page 

![UJ-SKILL-018-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-7.png)

## Step 8 ✔ Validate, edit the skill in a second tab, then Publish: refused, nothing is published

- ✔ after validation Publish is enabled → "Publish skill | Publishing snapshots this version under a new name and copies it into the public skill catalog. | Published version name | Published version name | ​ | Category | Quality Assurance | Category | Release notes (optional) | Release notes (optional) | Say what changed. The listing page 
- ✔ the dialog says the skill changed since the check and asks to validate again → "Publish skill | Publishing snapshots this version under a new name and copies it into the public skill catalog. | Published version name | Published version name | ​ | Category | Quality Assurance | Category | Release notes (optional) | Release notes (optional) | Say what changed. The listing page 
- ✔ no published version was created → "[[\"base\",\"draft\"]]"

![UJ-SKILL-018-8.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-8.png)

## Step 9 ✔ Publish v1.0; the listing is in the Marketplace; an agent has the skill attached

- ✔ Publish is enabled → "Publish skill | Publishing snapshots this version under a new name and copies it into the public skill catalog. | Published version name | Published version name | ​ | Category | Quality Assurance | Category | Release notes (optional) | Release notes (optional) | Say what changed. The listing page 
- ✔ the Marketplace lists the skill (Kind = Skills) → "qa5-j18-12221446-life"
- ✔ the agent shows the published skill → "qa5-j18-12221446-life\nHelps the support team draft clear replies to customer questions about shipping delays and refunds."

![UJ-SKILL-018-9.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-9.png)

## Step 10 ✔ Unpublish: the listing is gone at once and the agent keeps the skill

- ✔ the listing is gone after Unpublish → "cards still listed"
- ✔ the agent still shows the skill → "qa5-j18-12221446-life\nHelps the support team draft clear replies to customer questions about shipping delays and refunds."

![UJ-SKILL-018-10.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-10.png)

## Step 11 ✔ Publish again as v2.0: the skill is listed again

- ✔ Publish is enabled again → "Publish skill | Publishing snapshots this version under a new name and copies it into the public skill catalog. | Published version name | Published version name | ​ | Category | Quality Assurance | Category | Release notes (optional) | Release notes (optional) | Say what changed. The listing page 
- ✔ the Marketplace lists the skill again, once → "qa5-j18-12221446-life"

![UJ-SKILL-018-11.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-skill/UJ-SKILL-018-11.png)

