# UJ-ARTIFACT-011 — Keep storage tidy with retention: latest run

**KNOWN** · run `12211513` · published 2026-12-21 13:57 UTC · dzianisslava · rerun · demo.elitea.ai · journey verdict **PASS** · old app **WORKS. Minor deviations from TMS** · priority 2

Journey: [UJ-ARTIFACT-011](../../journeys/artifact/UJ-ARTIFACT-011-retention.md) · spec: [UJ-ARTIFACT-011-retention.js](../../specs/artifact/journeys/UJ-ARTIFACT-011-retention.js) · report: [2026-12-21-1357-dzianisslava-rerun.md](../../reports/artifact/2026-12-21-1357-dzianisslava-rerun.md) · [history](../../history/artifact/UJ-ARTIFACT-011.md) · all files: Release [`evidence-artifact`](https://github.com/EliteaAI/elitea-user-journeys/releases/tag/evidence-artifact)

🎬 **Video of the whole run:** [UJ-ARTIFACT-011-KNOWN.webm](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-KNOWN.webm) (download; GitHub doesn't play release videos inline)

Known defects: **D1** reproduced

## Step 0 ✔ Seed a bucket with a 10 day retention (API)

- ✔ the bucket was created → "200"

![UJ-ARTIFACT-011-0.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-0.png)

## Step 1 ✔ Bucket info shows the retention policy

- ✔ Bucket info says "Retention Policy: 10 days" → "Retention Policy: 10 days"
- ✔ Bucket info shows the number of files → "Number of files: 0"

![UJ-ARTIFACT-011-1.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-1.png)
![UJ-ARTIFACT-011-1-info.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-1-info.png)

## Step 2 ✔ Edit: the name is read-only and a zero retention is refused

- ✔ the Edit bucket form shows the current retention (10) → "10"
- ✔ the bucket name cannot be changed → "name read-only"
- ✔ "Retention must be greater than 0." is shown → "Retention must be greater than 0."
- ✔ Save is disabled for 0 → "disabled"

![UJ-ARTIFACT-011-2.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-2.png)
![UJ-ARTIFACT-011-2-zero.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-2-zero.png)

## Step 3 ✔ Cancel keeps the old retention

- ℹ selected bucket after Cancel → "Chats"
- ✔ the policy is still 10 days after Cancel → "Retention Policy: 10 days"

![UJ-ARTIFACT-011-3.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-3.png)
![UJ-ARTIFACT-011-3-error.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-3-error.png)

## Step 4 ✔ Save a new retention

- ✔ Bucket info now says "Retention Policy: 20 days" → "Retention Policy: 20 days"

![UJ-ARTIFACT-011-4.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-4.png)
![UJ-ARTIFACT-011-4-saved.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-4-saved.png)

## Step 5 ✘ Create a bucket with a retention in the form

- ✘ the form has a retention unit list (Days, Weeks, Months, Years) as in the old app `[D1]` → "Retention (days) only"
- ✔ the new bucket says "Retention Policy: 7 days" → "Retention Policy: 7 days"

![UJ-ARTIFACT-011-5.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-5.png)
![UJ-ARTIFACT-011-5-created.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-5-created.png)
![UJ-ARTIFACT-011-5-form.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-5-form.png)

## Step 6 ✔ A bucket without retention says "No expiration"

- ✔ Bucket info says "Retention Policy: No expiration" → "Retention Policy: No expiration"

![UJ-ARTIFACT-011-6.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-6.png)
![UJ-ARTIFACT-011-6-none.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-6-none.png)

## Step 7 ✔ Editing the retention of a pinned bucket keeps it pinned

- ✔ the bucket is pinned (Unpin is offered) → "Unpin qa5-ret-12211513"
- ✔ the bucket is still pinned → "Unpin qa5-ret-12211513"
- ✔ the pinned bucket now says 30 days → "Retention Policy: 30 days"

![UJ-ARTIFACT-011-7.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-7.png)
![UJ-ARTIFACT-011-7-pinned.png](https://github.com/EliteaAI/elitea-user-journeys/releases/download/evidence-artifact/UJ-ARTIFACT-011-7-pinned.png)

