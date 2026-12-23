// UJ-ARTIFACT-011 — Keep storage tidy with retention · journey doc journeys/artifact/UJ-ARTIFACT-011-retention.md · run: ./run.sh UJ-ARTIFACT-011
// SPEC j11-retention — Keep storage tidy: set, read, edit and cancel a bucket's retention; see it in Bucket info
// Journey:  JOURNEYS.md J11 (UJ-ARTIFACT-011) · feature artifacts · written 2026-12-03 by dzianisslava
// Repro:    ./run.sh 11           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 11
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    a project where you may create, edit, pin and delete artifact buckets; English UI; no model, no second user.
//           Deleting expired buckets is time based and not observable in a run, so this journey checks the policy, not the deletion
// Fixtures: step 0 seeds bucket qa5-ret-<run> with a 10 day retention over the API; steps 5-6 create qa5-retui-<run> (7 days)
//           and qa5-retnone-<run> (no retention) in the UI; all deleted at the end
// Known:    D1 (step 5): the New bucket form has one field "Retention (days)"; the old app has a unit list (Days, Weeks, Months, Years) and a number; elitea-ng/elitea-platform#4076
// Evidence: evidence/j11-<VERDICT>.webm · evidence/j11-<step>.png · evidence/j11.json

const B1 = fresh('qa5-ret');
const B2 = fresh('qa5-retui');
const B3 = fresh('qa5-retnone');
const vis = async l => l.isVisible().catch(() => false);
const retField = () => page.getByRole('textbox', { name: 'Retention', exact: true });
const nameField = () => page.getByRole('textbox', { name: 'Name', exact: true });
const saveBtn = () => page.getByRole('button', { name: 'Save bucket' });
const bucketInfo = async () => {
  await page.getByRole('button', { name: 'Bucket info' }).click();
  const t = await poll(() => page.getByText(/Retention Policy:/).first().innerText().catch(() => ''), Boolean, 8000).catch(() => '');
  const files = await page.getByText(/Number of files:/).first().innerText().catch(() => '');
  await page.keyboard.press('Escape'); await wait(300);
  return { retention: t, files };
};
async function openBucket(b) { await openApp(`artifacts?bucket=${b}`, page.getByRole('heading', { name: b }).first()); }
async function openEdit(b) {
  await page.getByRole('button', { name: `Edit ${b}` }).click();
  await retField().waitFor({ timeout: 15000 });
}
async function createViaUi(name, days) {
  await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
  await page.getByRole('button', { name: 'Create bucket', exact: true }).first().click();
  await nameField().waitFor({ timeout: 15000 });
  await nameField().fill(name);
  if (days) await retField().fill(String(days));
  for (let i = 0; i < 3 && await vis(retField()); i++) { await page.getByRole('button', { name: 'Create bucket', exact: true }).last().click(); await wait(1500); }
}

try {
  await step(0, 'Seed a bucket with a 10 day retention (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: B1, retention_days: 10 });
    await note('fixtures', { bucket: B1, status: c.status });
    await expect('the bucket was created', c.status < 300, String(c.status));
  });

  await step(1, 'Bucket info shows the retention policy', async () => {
    await openBucket(B1);
    const i = await bucketInfo();
    await shot('1-info', page.locator('body'));
    await expect('Bucket info says "Retention Policy: 10 days"', /Retention Policy:\s*10 days/.test(i.retention), i.retention);
    await expect('Bucket info shows the number of files', /Number of files:\s*0/.test(i.files), i.files);
  });

  await step(2, 'Edit: the name is read-only and a zero retention is refused', async () => {
    await openEdit(B1);
    const ro = (await nameField().getAttribute('readonly')) !== null || (await nameField().isDisabled());
    await expect('the Edit bucket form shows the current retention (10)', (await retField().inputValue()) === '10', await retField().inputValue());
    await expect('the bucket name cannot be changed', ro, 'name read-only');
    await retField().fill('0');
    await expect('"Retention must be greater than 0." is shown', await waitText(/Retention must be greater than 0/, 5000), 'Retention must be greater than 0.');
    await expect('Save is disabled for 0', await saveBtn().isDisabled(), 'disabled');
    await shot('2-zero', page.locator('body'));
  });

  await step(3, 'Cancel keeps the old retention', async () => {
    await retField().fill('5');
    await page.getByRole('button', { name: 'Cancel', exact: true }).click();
    await wait(1500);
    info('selected bucket after Cancel', await page.getByRole('heading', { level: 2 }).first().innerText().catch(() => '?'));
    await openBucket(B1);
    const i = await bucketInfo();
    await expect('the policy is still 10 days after Cancel', /10 days/.test(i.retention), i.retention);
  });

  await step(4, 'Save a new retention', async () => {
    await openEdit(B1);
    await retField().fill('20');
    await saveBtn().click();
    await wait(2000);
    await openBucket(B1);
    const i = await bucketInfo();
    await shot('4-saved', page.locator('body'));
    await expect('Bucket info now says "Retention Policy: 20 days"', /Retention Policy:\s*20 days/.test(i.retention), i.retention);
  });

  await step(5, 'Create a bucket with a retention in the form', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    await page.getByRole('button', { name: 'Create bucket', exact: true }).first().click();
    await nameField().waitFor({ timeout: 15000 });
    const unitList = await vis(page.getByRole('combobox', { name: /Retention/i })) || await vis(page.getByText('Days', { exact: true }).first());
    await shot('5-form', page.locator('body'));
    await expect('the form has a retention unit list (Days, Weeks, Months, Years) as in the old app', unitList, unitList ? 'unit list' : 'Retention (days) only', { defect: 'D1' });
    await page.getByRole('button', { name: 'Cancel', exact: true }).first().click().catch(() => {});
    await createViaUi(B2, 7);
    await openBucket(B2);
    const i = await bucketInfo();
    await shot('5-created', page.locator('body'));
    await expect('the new bucket says "Retention Policy: 7 days"', /7 days/.test(i.retention), i.retention);
  });

  await step(6, 'A bucket without retention says "No expiration"', async () => {
    await createViaUi(B3, null);
    await openBucket(B3);
    const i = await bucketInfo();
    await shot('6-none', page.locator('body'));
    await expect('Bucket info says "Retention Policy: No expiration"', /No expiration/.test(i.retention), i.retention);
  });

  await step(7, 'Editing the retention of a pinned bucket keeps it pinned', async () => {
    await openBucket(B1);
    await page.getByRole('button', { name: `Pin ${B1}` }).click();
    await expect('the bucket is pinned (Unpin is offered)', await poll(() => vis(page.getByRole('button', { name: `Unpin ${B1}` })), Boolean, 10000).catch(() => false), `Unpin ${B1}`);
    await openEdit(B1);
    await retField().fill('30');
    await saveBtn().click();
    await wait(2000);
    await openBucket(B1);
    await expect('the bucket is still pinned', await vis(page.getByRole('button', { name: `Unpin ${B1}` })), `Unpin ${B1}`);
    const i = await bucketInfo();
    await shot('7-pinned', page.locator('body'));
    await expect('the pinned bucket now says 30 days', /30 days/.test(i.retention), i.retention);
  });
} finally {
  const del = async b => { try { const r = await api('DELETE', `/artifacts/buckets/${PID}/${b}`); await note('cleanup', { bucket: b, status: r.status }, 800); } catch (e) { info('cleanup failed ' + b, String(e.message).slice(0, 100)); } };
  for (const b of [B1, B2, B3]) await del(b);
}
