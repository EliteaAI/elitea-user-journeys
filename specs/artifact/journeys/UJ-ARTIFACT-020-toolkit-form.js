// UJ-ARTIFACT-020 — Create an Artifact toolkit in the UI · journey doc journeys/artifact/UJ-ARTIFACT-020-toolkit-form.md · run: ./run.sh UJ-ARTIFACT-020
// SPEC j20-toolkit-form — Create an Artifact toolkit in the UI (type chooser, form, save, test the List files tool, cancel creates nothing)
// Journey:  JOURNEYS.md J20 (UJ-ARTIFACT-020) · feature artifacts · written 2026-12-07 by dzianisslava
// Repro:    ./run.sh 20           (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 20
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Known:    none (default tools: the old app ticks all 16 tools in a new form, the new app ticks none; not a checked expectation)
// Needs:    a project where you may create buckets and toolkits; English UI; personal or team project both work
// Fixtures: an empty bucket qa5-tkf-<run> (created over the API, deleted at the end); the toolkit made in step 3 is deleted at the end
// Evidence: evidence/j20-<VERDICT>.webm · evidence/j20-<step>.png · evidence/j20.json

const BUCKET = fresh('qa5-tkf');
const NAME = fresh('qa5-tk');
const GHOST = fresh('qa5-cancelled');
const vis = async l => l.isVisible().catch(() => false);
let toolkitId = null;

const toolkitsList = async () => page.evaluate(async pid => { const r = await fetch(`/api/v2/elitea_core/tools/prompt_lib/${pid}?limit=200`); return (await r.text()); }, PID);
const bucketsList = async () => page.evaluate(async pid => { const r = await fetch(`/api/v2/artifacts/buckets/${pid}`); return (await r.text()); }, PID);

try {
  await step(0, 'Create an empty bucket (API) and open Toolkits & Indexes', async () => {
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    await expect('the bucket is created', c.status < 300, String(c.status));
    await openApp('toolkits', page.getByRole('heading', { name: 'Toolkits & Indexes' }).first());
    await shot('0-list', page.locator('main'));
    await expect('the Toolkits & Indexes page is open', await vis(page.getByRole('heading', { name: 'Toolkits & Indexes' }).first()), 'Toolkits & Indexes');
  });

  await step(1, 'Choose the toolkit type: search "art" shows only the Artifact toolkit', async () => {
    await page.getByRole('button', { name: 'New toolkit' }).last().click();
    await page.getByRole('textbox', { name: 'Search toolkits' }).waitFor({ timeout: 15000 });
    await expect('the page asks "Choose the toolkit type"', await vis(page.getByRole('heading', { name: 'Choose the toolkit type' })), 'Choose the toolkit type');
    await page.getByRole('textbox', { name: 'Search toolkits' }).fill('art'); await wait(1200);
    await shot('1-search', page.locator('main'));
    await expect('the Artifact card is listed', await vis(page.getByText('Artifact', { exact: true }).first()), 'Artifact');
    await expect('no other toolkit type is listed (for example Jira)', !(await vis(page.getByText('Jira', { exact: true }).first())), 'no Jira');
  });

  await step(2, 'Open the Artifact form: name, description, embedding model, bucket and 16 tools', async () => {
    await page.getByText('Artifact', { exact: true }).first().click();
    await page.getByRole('textbox', { name: /Toolkit Name/ }).waitFor({ timeout: 15000 });
    await shot('2-form', page.locator('body'));
    for (const f of [/Toolkit Name/, /Description/, /Bucket/]) await expect(`the form has a field ${f}`, await vis(page.getByRole('textbox', { name: f }).first()), String(f));
    await expect('the form has an Embedding Model field', await vis(page.getByText('Embedding Model').first()), 'Embedding Model');
    const tools = await page.getByRole('button').evaluateAll(b => b.map(x => (x.innerText || '').trim()));
    await info('tool buttons', tools.filter(Boolean).join(' | '));
    const names = ['Get file metadata', 'Grep file', 'List files', 'List indexes', 'Read file', 'Read multiple files', 'Search index', 'Stepback search index', 'Stepback summary index', 'Append data', 'Create file', 'Create new bucket', 'Edit file', 'Index data', 'Delete file', 'Remove index'];
    await expect('the TOOLS section lists all 16 tools', names.every(n => tools.includes(n)), String(names.filter(n => !tools.includes(n))));
    await expect('Save and Cancel are offered', (await vis(page.getByRole('button', { name: 'Save', exact: true }))) && (await vis(page.getByRole('button', { name: 'Cancel', exact: true }))), 'Save / Cancel');
  });

  await step(3, 'Fill the form and Save: the toolkit opens with its name, an id in the address and the two tabs', async () => {
    await page.getByRole('textbox', { name: /Toolkit Name/ }).fill(NAME);
    await page.getByRole('textbox', { name: /Bucket/ }).fill(BUCKET);
    await page.getByRole('button', { name: 'List files', exact: true }).click(); await wait(500);
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await page.waitForURL(/toolkits\/all\/\d+/, { timeout: 30000 }).catch(() => {});
    await wait(2000);
    await shot('3-saved', page.locator('body'));
    const m = page.url().match(/toolkits\/all\/(\d+)/); toolkitId = m ? m[1] : null;
    await expect('the address holds the toolkit id', !!toolkitId, page.url());
    await expect('the header shows the toolkit name', await vis(page.getByText(NAME, { exact: true }).first()), NAME);
    await expect('the Configuration and Indexes tabs are shown', (await vis(page.getByRole('tab', { name: 'Configuration' }))) && (await vis(page.getByRole('tab', { name: 'Indexes' }))), 'tabs');
    await expect('the saved toolkit keeps the bucket name', (await page.getByRole('textbox', { name: /Bucket/ }).inputValue().catch(() => '')) === BUCKET, BUCKET);
  });

  await step(4, 'Test settings: run List files and get a result for the empty bucket', async () => {
    await page.getByText('None', { exact: true }).first().click(); await wait(600);
    await page.getByRole('option', { name: 'List files' }).click(); await wait(1200);
    await shot('4-tool', page.locator('body'));
    await page.getByRole('button', { name: /RUN TOOL/i }).click();
    await waitText(/The tool (ran|returned)|Could not/i, 45000);
    const out = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
    await shot('4-result', page.locator('body'));
    await expect('the tool runs and does not report a missing bucket', /The tool ran/i.test(out) && !/no such file or bucket/i.test(out), out.slice(-160));
  });

  await step(5, 'Cancel in a new form creates nothing', async () => {
    await openApp('toolkits', page.getByRole('heading', { name: 'Toolkits & Indexes' }).first());
    await page.getByRole('button', { name: 'New toolkit' }).last().click();
    await page.getByRole('textbox', { name: 'Search toolkits' }).fill('art'); await wait(1000);
    await page.getByText('Artifact', { exact: true }).first().click();
    await page.getByRole('textbox', { name: /Toolkit Name/ }).fill(GHOST);
    await page.getByRole('textbox', { name: /Bucket/ }).fill(GHOST);
    await page.getByRole('button', { name: 'Cancel', exact: true }).first().click(); await wait(1000);
    const warn = page.getByRole('dialog').filter({ hasText: /cancel creation/i });
    await shot('5-warning', page.locator('body'));
    await expect('a warning asks whether to cancel the creation', await vis(warn), 'Are you sure you want to cancel creation of this toolkit?');
    await warn.getByRole('button', { name: 'Discard', exact: true }).click(); await wait(2500);
    await shot('5-cancelled', page.locator('main'));
    await expect('the form is closed (the page leaves the form)', !(await vis(page.getByRole('textbox', { name: /Toolkit Name/ }))), page.url());
    await expect('no toolkit with that name was created', !(await toolkitsList()).includes(GHOST), GHOST);
    await expect('no bucket with that name was created', !(await bucketsList()).includes(GHOST), GHOST);
  });

} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (toolkitId) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkitId}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
}
