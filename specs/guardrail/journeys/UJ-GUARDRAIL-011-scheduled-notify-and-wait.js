// UJ-GUARDRAIL-011 — A scheduled run set to "pause and ask the owner" waits at a listed sensitive tool; the owner rejects one run and approves another · journey doc journeys/guardrail/UJ-GUARDRAIL-011-scheduled-notify-and-wait.md · run: ./run.sh UJ-GUARDRAIL-011
// SPEC j11-scheduled-notify-and-wait — A scheduled run with "pause and ask the owner" waits at a listed sensitive tool; the owner rejects one run and approves another
// Journey:  JOURNEYS.md J11 (UJ-GUARDRAIL-011) · feature guardrails · written 2026-12-11 by dzianisslava
// Repro:    ./run.sh 11      (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 11
//           Nothing here is tied to one user, project or machine: URL, project id and session come from round.env or
//           RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and deleted at the end.
// Needs:    the environment's Guardrails policy lists artifact → delete_file as a sensitive action (an administrator sets it in
//           Configuration › Guardrails; this spec does not change it); the user may create buckets, toolkits, pipelines and
//           pipeline schedules in the project; the platform's schedule tick runs (a 5-minute schedule fires within about 5 minutes; the platform refuses a shorter interval); English UI.
//           The platform default for unattended runs is NOT changed: the schedules here carry their own setting
//           on_approval_required = notify_and_wait (PUT /pipeline_schedules/prompt_lib/{project}/{version}, documented in
//           runtime-safety.mdx, "Per schedule and per trigger"). The schedule card of the UI has no control for it.
// Fixtures: step 0 seeds a bucket with TARGET-R and TARGET-A, an Artifact toolkit (list_files, read_file, delete_file) and two one-node
//           pipelines over it: PR (delete_file on TARGET-R, the owner will reject) and PA (delete_file on TARGET-A, the owner will approve),
//           and writes a 5-minute schedule for each, all over the API (setup only). Every verdict is read in the UI.
//           The schedules are removed as soon as both runs have started; the run chats "Schedule: <pipeline>", pipelines, toolkit and bucket are deleted at the end.
// Known:    none
// Evidence: evidence/j11-<VERDICT>.webm · evidence/j11-<step>.png (clipped: no sidebar, name, project) · evidence/j11.json

cleanShots();
// the chat panel greets the user by first name; keep it out of every frame
const hideGreeting = () => setInterval(() => { for (const e of document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,div,span')) if (!e.children.length && /^Hello, /.test(e.textContent.trim())) e.style.visibility = 'hidden'; }, 150);
await page.addInitScript(hideGreeting);
await page.evaluate(hideGreeting).catch(() => {});
const BUCKET = fresh('qa5-nw');
const TK = fresh('QA5-nw-tk');
const PR = fresh('QA5-nw-reject');
const PA = fresh('QA5-nw-approve');
const TARGET_R = `qa5-reject-${RUN}.txt`;
const TARGET_A = `qa5-approve-${RUN}.txt`;
const vis = async l => l.isVisible().catch(() => false);
const nodeYaml = (id, tool, file) => `state:
  input:
    type: str
  messages:
    type: list
entry_point: ${id}
nodes:
  - id: ${id}
    type: toolkit
    toolkit_name: ${TK}
    tool: ${tool}
    input: [input]
    output: [messages]
    structured_output: false
    transition: END
    input_mapping:
      filename:
        type: fixed
        value: ${file}
`;
let toolkit, pr, pa, tab;
const card = () => page.getByTestId('sensitive-action-panel');

const inBucket = async frame => {
  if (!tab || tab.isClosed()) tab = await page.context().newPage();
  await tab.goto(`${BASE}/app/artifacts?bucket=${BUCKET}`, { timeout: 60000 });
  await tab.getByText(TARGET_R, { exact: true }).first().waitFor({ timeout: 40000 }).catch(() => {});
  await tab.waitForTimeout(1500);
  const r = { reject: await vis(tab.getByText(TARGET_R, { exact: true }).first()), approve: await vis(tab.getByText(TARGET_A, { exact: true }).first()) };
  if (frame) await tab.getByRole('table').first().screenshot({ path: `${OUT}/evidence/${J}-${frame}.png`, timeout: 10000 }).catch(() => {});
  return r;
};
const closeTab = async () => { if (tab && !tab.isClosed()) await tab.close().catch(() => {}); tab = null; await page.bringToFront(); };
const schedule = p => api('PUT', `/pipeline_schedules/prompt_lib/${PID}/${p.versionId}`, { cron: '*/5 * * * *', active: true, input: 'run', on_approval_required: 'notify_and_wait' });
const chatItem = name => page.getByText(`Schedule: ${name}`, { exact: true }).first();
const openRunChat = async name => {
  await openApp('chat', page.getByRole('button', { name: 'New chat' }));
  const item = chatItem(name);
  const found = await poll(async () => (await vis(item)), Boolean, 20000, 2000).catch(() => false);
  if (!found) return false;
  await item.click();
  await poll(() => page.url(), u => /\/chat\/\d+/.test(u), 20000);
  await wait(4000);
  return true;
};

try {
  await step(0, 'Seed a bucket with two files, the Artifact toolkit and two pipelines on delete_file (API)', async () => {
    await openApp('pipelines', page.getByRole('heading', { name: 'Pipelines', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const codes = await page.evaluate(async ([pid, b, files]) => {
      const out = [];
      for (const [name, body] of files) { const f = new FormData(); f.append('file', new Blob([body], { type: 'text/plain' }), name); out.push((await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f })).status); }
      return out;
    }, [PID, BUCKET, [[TARGET_R, 'the owner rejects the deletion of this file\n'], [TARGET_A, 'the owner approves the deletion of this file\n']]]);
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: TK, settings: { bucket: BUCKET, selected_tools: ['list_files', 'read_file', 'delete_file'] } });
    toolkit = t.json;
    const mk = async (name, file) => {
      const p = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name, versions: [{ name: 'base', agent_type: 'pipeline', instructions: nodeYaml('DeleteFile', 'delete_file', file) }] });
      const o = { id: String(p.json.id), versionId: String(p.json.version_details.id) };
      const a = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(o.id), entity_version_id: Number(o.versionId), entity_type: 'agent', has_relation: true });
      return [o, p.status, a.status];
    };
    const [o1, s1, a1] = await mk(PR, TARGET_R);
    const [o2, s2, a2] = await mk(PA, TARGET_A);
    pr = o1; pa = o2;
    const st = [c.status, codes.join('/'), t.status, s1, a1, s2, a2];
    await note('fixtures', { bucket: BUCKET, toolkit: toolkit.id, rejectPipeline: pr.id, approvePipeline: pa.id, statuses: st });
    await expect('bucket, files, toolkit and both pipelines exist and are wired', st.every(s => String(s).split('/').every(x => Number(x) < 300)), st.join(','));
  });

  await step(1, 'Schedule both pipelines every 5 minutes with the approval rule "pause and ask the owner" (API setup)', async () => {
    const a = await schedule(pr), b = await schedule(pa);
    info('schedule R / A answers', `${a.status} / ${b.status}`);
    info('stored rule R / A', `${a.json && a.json.on_approval_required} / ${b.json && b.json.on_approval_required}`);
    await expect('both schedules are saved with notify_and_wait and are active', a.status === 200 && b.status === 200 && a.json.on_approval_required === 'notify_and_wait' && b.json.on_approval_required === 'notify_and_wait' && a.json.active && b.json.active, `${a.status}/${b.status}`);
  });

  await step(2, 'The run chats appear in the Chats list; the list says that a run needs the owner', async () => {
    await openApp('chat', page.getByRole('button', { name: 'New chat' }));
    const found = await poll(async () => { await page.reload(); await wait(2500); return (await vis(chatItem(PR))) && (await vis(chatItem(PA))); }, Boolean, 600000, 5000).catch(() => false);
    // the schedules did their job: stop them so they do not fire again
    for (const p of [pr, pa]) await api('DELETE', `/pipeline_schedules/prompt_lib/${PID}/${p.versionId}`).catch(() => {});
    const needs = await vis(page.getByText(/\d+ needs you/).first());
    const sideText = (await page.getByText(/\d+ needs you/).first().innerText().catch(() => '')).replace(/\s+/g, ' ');
    info('chat list group', sideText || 'none');
    await shot('2-needs-you', page.getByText(/\d+ needs you/).first());
    await expect('both scheduled runs have their own chat "Schedule: <pipeline>"', found, found ? 'both' : 'missing');
    await expect('the Chats list shows that a run "needs you"', needs, sideText || 'no such group');
  });

  await step(3, 'Run R: the run is paused at the sensitive step and nothing is deleted while it waits', async () => {
    const opened = await openRunChat(PR);
    await card().waitFor({ timeout: 30000 }).catch(() => {});
    const t = (await page.locator('main').innerText().catch(() => '')).replace(/\s+/g, ' ');
    await shot('3-card');
    await expect('the run chat shows the sensitive-action card for delete_file', opened && (await vis(card())) && /delete_file/.test(t), t.slice(-300));
    await expect('the card offers Authorize and Block', (await vis(page.getByRole('button', { name: 'Authorize', exact: true }))) && (await vis(page.getByRole('button', { name: 'Block', exact: true }))), 'buttons');
    await wait(15000);
    const f = await inBucket('3-bucket');
    await closeTab();
    await expect('while the run waits both files are still in the bucket', f.reject && f.approve, JSON.stringify(f));
  });

  await step(4, 'Run R: the owner clicks Block; the file stays and the run ends', async () => {
    await openRunChat(PR);
    await card().waitFor({ timeout: 30000 });
    await page.getByRole('button', { name: 'Block', exact: true }).click();
    await card().waitFor({ state: 'hidden', timeout: 30000 }).catch(() => {});
    await wait(8000);
    const t = (await page.locator('main').innerText().catch(() => '')).replace(/\s+/g, ' ');
    info('chat text after Block', t.slice(-400));
    await shot('4-after-block');
    const f = await inBucket();
    await closeTab();
    await expect('the card is gone after Block', !(await vis(card())), 'card');
    await expect('the rejected file is still in the bucket', f.reject, f.reject ? 'present' : 'missing');
  });

  await step(5, 'Run A: the owner clicks Authorize; the run goes on and deletes the file', async () => {
    await openRunChat(PA);
    await card().waitFor({ timeout: 30000 });
    await shot('5-card');
    await page.getByRole('button', { name: 'Authorize', exact: true }).click();
    await card().waitFor({ state: 'hidden', timeout: 30000 }).catch(() => {});
    await wait(8000);
    const t = (await page.locator('main').innerText().catch(() => '')).replace(/\s+/g, ' ');
    info('chat text after Authorize', t.slice(-400));
    await shot('5-after-authorize');
    const f = await poll(async () => await inBucket(), r => !r.approve, 40000, 3000).catch(() => ({ approve: true }));
    const f2 = await inBucket('5-bucket');
    await closeTab();
    await expect('the card is gone after Authorize', !(await vis(card())), 'card');
    await expect('the approved file is deleted from the bucket', !f2.approve, f2.approve ? 'still there' : 'deleted');
    await expect('the rejected file is still there (run R was not touched)', f2.reject, f2.reject ? 'present' : 'missing');
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (tab && !tab.isClosed()) await tab.close().catch(() => {});
  for (const p of [pr, pa]) if (p) await del('DELETE', `/pipeline_schedules/prompt_lib/${PID}/${p.versionId}`, 'schedule');
  try {
    for (let off = 0; off < 300; off += 100) {
      const l = await api('GET', `/elitea_core/conversations/prompt_lib/${PID}?limit=100&offset=${off}`);
      const rows = (l.json && l.json.rows) || [];
      for (const r of rows) if (r.name === `Schedule: ${PR}` || r.name === `Schedule: ${PA}`) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${r.id}`, 'run chat ' + r.name);
      if (rows.length < 100) break;
    }
  } catch (e) { info('cleanup of run chats failed', String(e.message).slice(0, 100)); }
  if (pr) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${pr.id}`, 'pipeline R');
  if (pa) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${pa.id}`, 'pipeline A');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
}
