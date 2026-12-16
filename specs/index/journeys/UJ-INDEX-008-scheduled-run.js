// UJ-INDEX-008 — A schedule really runs, unattended, and the result is searchable · journey doc journeys/index/UJ-INDEX-008-scheduled-run.md · run: ./run.sh UJ-INDEX-008
// SPEC j8-scheduled-run — A schedule really runs, unattended, and the result is searchable
// Journey:  JOURNEYS.md J8 (UJ-INDEX-008) · feature indexes · written 2026-12-15 by Sshchornyi
// Repro:    ./run.sh 8            (from the round folder; ./envcheck.sh first). Takes ~6 min (waits for the cron).
// Needs:    project with embedding model text-embedding-3-small and PgVector
// Fixtures: step 0: bucket qa5-sch-<stamp> with qa5-alpha.txt, artifact toolkit with index tools, index built via the form; step 0b uploads qa5-sched.txt AFTER the first run
// Known:    D8 (the schedule does not fire: no run by the schedule after the cron time, 10+ min; manual Reindex works: specs/ctrl-j8-manual.js)
// Evidence: evidence/j8-<VERDICT>.webm · evidence/j8-<step>.png · evidence/j8.json

const BUCKET = fresh('qa5-sch');
const IDX = fresh('qa5-sch').slice(0, 32);
const MARK = 'Schedulemarker zebra quartz lantern';
let tk, target;
async function upload(name, content) {
  return page.evaluate(async ([p, b, n, c]) => {
    const fd = new FormData(); fd.append('file', new Blob([c], { type: 'text/plain' }), n);
    return (await fetch(`/api/v2/artifacts/objects/${p}/${b}?overwrite=true`, { method: 'POST', body: fd })).status;
  }, [PID, BUCKET, name, content]);
}
const toggler = () => page.getByRole('group', { name: 'Edit Index Toggler' });
const counter = async () => (await page.getByLabel('reindexed / total indexed').first().innerText().catch(() => '')).replace(/\s+/g, ' ');
const chatText = async () => (await page.getByTestId('chat-message-list').innerText().catch(() => '')).replace(/\s+/g, ' ');
async function openIndex(tab) {
  await openApp(`toolkits/all/${tk.id}`, page.getByRole('tab', { name: 'Indexes' }));
  await page.getByRole('tab', { name: 'Indexes' }).click();
  await page.getByText(IDX, { exact: true }).first().click();
  await toggler().waitFor({ timeout: 20000 });
  if (tab) await toggler().getByRole('button', { name: tab }).click();
  await wait(1200);
}
async function runSearch(query) {
  const before = await page.getByTestId('chat-message-item').count();
  await page.getByRole('textbox', { name: 'Query' }).fill(query);
  const co = page.locator('input[value="0.1"]').first();
  if (await co.count()) await co.fill('0');
  await page.getByRole('button', { name: 'Run', exact: true }).last().click();
  await poll(async () => await page.getByTestId('chat-message-item').count(), n => n > before, 90000, 1000).catch(() => {});
  await wait(5000);
  return chatText();
}

await step(0, 'Seed bucket, toolkit, index (first run completes); upload qa5-sched.txt; marker not searchable yet', async () => {
  await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
  const s0 = await upload('qa5-alpha.txt', 'QA5 alpha doc\nRef: IDX-5000\nAlpha plain text.');
  tk = await fixture('toolkit', { create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { name: fresh('QA5-sch-tk'), type: 'artifact', description: '',
      settings: { bucket: BUCKET, embedding_model: 'text-embedding-3-small', selected_tools: ['index_data', 'search_index', 'stepback_search_index', 'stepback_summary_index'] } } });
  await openApp(`toolkits/all/${tk.id}`, page.getByRole('tab', { name: 'Indexes' }));
  await page.getByRole('tab', { name: 'Indexes' }).click();
  await page.getByRole('button', { name: 'Add index' }).click();
  await page.getByRole('textbox', { name: 'Index Name' }).fill(IDX);
  await page.getByRole('button', { name: 'Index', exact: true }).click({ timeout: 15000 });
  await waitText(/In Progress/, 30000);
  await poll(() => pageText(/In Progress/), n => n === 0, 240000, 1500);
  await wait(1500);
  const c1 = await counter();
  info('counter after first run', c1);
  await expect('first run finished: 1 file indexed', /\/\s*1\b/.test(c1) && !/Failed/i.test(await page.locator('main').innerText()), c1);
  const s1 = await upload('qa5-sched.txt', `QA5 scheduled doc\nRef: IDX-5001\n${MARK}.`);
  await expect('fixtures uploaded', s0 < 300 && s1 < 300, [s0, s1]);
  await page.getByText(IDX, { exact: true }).first().click();
  await toggler().waitFor({ timeout: 20000 });
  const t = await runSearch(MARK);
  info('search before', t.slice(-400));
  await expect('marker not found before the schedule runs', !/qa5-sched\.txt/.test(t.split('Assistant').slice(1).join(' ').replace(/Ref: IDX-5001/g, '')) || !new RegExp(MARK).test(t.split('Assistant').pop()), t.slice(-300));
});

await step(1, 'Configuration sub-tab: Schedule switch and cog enabled; cog opens Schedule settings', async () => {
  const sw = page.locator('input[role=switch]').first();
  await toggler().getByRole('button', { name: 'Run' }).click();
  await wait(1000);
  info('Run: switch enabled', await sw.isEnabled());
  await toggler().getByRole('button', { name: 'History' }).click();
  await wait(1000);
  await expect('switch disabled on History', !(await sw.isEnabled()), 'switch');
  await toggler().getByRole('button', { name: 'Configuration' }).click();
  await wait(1200);
  await expect('Schedule switch enabled on Configuration', await sw.isEnabled(), 'switch');
  await page.getByTestId('index-schedule-settings').locator('svg').last().click();
  await page.getByRole('dialog').getByText('Schedule settings').waitFor({ timeout: 10000 });
  await expect('modal offers Default / Advanced', await page.getByRole('radio', { name: 'Advanced' }).count() > 0, 'radiogroup');
});

await step(2, 'Advanced cron = now + 3 min', async () => {
  const tzInfo = await page.evaluate(() => Intl.DateTimeFormat().resolvedOptions().timeZone);
  const d = new Date(Date.now() + 3 * 60000);
  target = d;
  const cron = `${d.getMinutes()} ${d.getHours()} * * *`;
  info('browser tz / cron', [tzInfo, cron, d.toString()]);
  await page.getByRole('radio', { name: 'Advanced' }).check({ force: true });
  await wait(500);
  const inp = page.getByRole('dialog').locator('input[value]').filter({ hasNot: page.locator('[type=radio]') }).last();
  const cronInput = page.getByRole('dialog').locator('input:not([type=radio])').first();
  await cronInput.click();
  await page.keyboard.press('Control+A');
  await page.keyboard.press('Delete');
  await page.keyboard.type(cron, { delay: 60 });
  await wait(800);
  const typed = await cronInput.inputValue();
  info('typed cron', typed);
  await expect('Advanced cron field holds the chosen time', typed.trim() === cron, typed);
});

await step(3, 'Apply, then switch Schedule on: the schedule is saved and Active', async () => {
  await page.getByRole('dialog').getByRole('button', { name: 'Apply' }).click();
  await wait(2500);
  const sw = page.locator('input[role=switch]').first();
  // observed 2026-12-16: Apply saves a new schedule as enabled:false; the user must turn the switch on
  info('switch right after Apply (observed: off)', await sw.isChecked());
  await page.getByTestId('index-schedule-settings').locator('svg').last().click();
  await page.getByRole('dialog').waitFor({ timeout: 10000 });
  const hh = String(target.getHours()).padStart(2, '0'), mm = String(target.getMinutes()).padStart(2, '0');
  const dt = (await page.getByRole('dialog').innerText()).replace(/\s+/g, ' ');
  info('reopened modal', dt);
  await shot('3-reopened');
  await expect('reopened modal shows the saved time', new RegExp('At ' + hh + ':' + mm).test(dt), dt);
  await page.getByRole('dialog').getByRole('button', { name: 'Close' }).click();
  await wait(800);
  await sw.click({ force: true });
  await wait(2500);
  await expect('Schedule switch is on (Active)', await sw.isChecked(), 'switch');
});

await step(4, 'Navigate away to Chat and wait past the target time', async () => {
  await openApp('chat', page.getByRole('button', { name: 'New chat' }));
  const until = target.getTime() + 100000;
  await poll(async () => Date.now(), n => n >= until, 400000, 5000);
  info('waited until', new Date().toString());
});

await step(5, 'Back on the index: it has been reindexed by the schedule', async () => {
  await openIndex();
  let ok = false;
  for (let i = 0; i < 8 && !ok; i++) {
    const t = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
    ok = /Last run|Success/i.test(t) && !/In Progress/.test(t);
    if (!ok) { await wait(15000); await openIndex(); }
  }
  const t = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
  info('index page', t.slice(0, 600));
  await expect('counter shows 2 files', /\/\s*2\b/.test(await counter()), await counter(), { defect: 'D8' });
  await expect('schedule shows a successful last run', /Success/i.test(t), t.slice(0, 400), { defect: 'D8' });
});

await step(6, 'Run History lists a run by the schedule', async () => {
  await toggler().getByRole('button', { name: 'History' }).click();
  await wait(2500);
  const t = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
  info('history', t.slice(0, 800));
  await expect('history lists a second run (by the schedule) besides the first', (t.match(/Reindexed|Scheduled/gi) || []).length >= 2, t.slice(0, 500), { defect: 'D8' });
});

await step(7, 'Search the marker: found in qa5-sched.txt', async () => {
  await toggler().getByRole('button', { name: 'Run' }).click();
  await page.getByRole('textbox', { name: 'Query' }).waitFor({ timeout: 20000 });
  const t = await runSearch(MARK);
  const res = t.split('Assistant').pop();
  info('search after', res.slice(0, 600));
  await expect('marker found, from qa5-sched.txt', /qa5-sched\.txt/.test(res) && /Schedulemarker/.test(res), res.slice(0, 400), { defect: 'D8' });
});
