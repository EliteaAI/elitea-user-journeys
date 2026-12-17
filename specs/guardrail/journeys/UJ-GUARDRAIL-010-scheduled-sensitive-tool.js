// UJ-GUARDRAIL-010 — A scheduled run stops only for a listed sensitive tool; a non-listed tool of the same toolkit runs · journey doc journeys/guardrail/UJ-GUARDRAIL-010-scheduled-sensitive-tool.md · run: ./run.sh UJ-GUARDRAIL-010
// SPEC j10-scheduled-sensitive-tool — A scheduled (unattended) run stops only for a listed sensitive tool; a non-listed tool of the same toolkit runs
// Journey:  JOURNEYS.md J10 (UJ-GUARDRAIL-010) · feature guardrails · written 2026-12-10 by dzianisslava
// Repro:    ./run.sh 10      (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 10
//           Nothing here is tied to one user, project or machine: URL, project id and session come from round.env or
//           RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and deleted at the end.
// Needs:    the environment's Guardrails policy lists artifact → delete_file as a sensitive action and not read_file (an administrator
//           sets it in Admin portal → Guardrails; this spec does not change it); the platform's unattended default is the shipped one
//           (fail; Configuration › Approvals); the user may create buckets, toolkits, pipelines and pipeline schedules in the
//           project; the platform's schedule tick runs (a 5-minute schedule fires within about 5 minutes; the platform refuses a shorter interval); English UI
// Fixtures: step 0 seeds a bucket with two text files (TARGET, which the sensitive pipeline would delete, and KEEP holding a code word),
//           an Artifact toolkit (list_files, read_file, delete_file) and two one-node pipelines over it: PS (delete_file on TARGET)
//           and PC (read_file on KEEP), all over the API. The schedules are made in the UI (Triggers & schedules → Every minute → Minute: Every N (5) →
//           Enabled → Save schedule) and removed in the UI. Everything, including the "Schedule: <pipeline>" run chats, is deleted at the end.
// Known:    none
// Evidence: evidence/j10-<VERDICT>.webm · evidence/j10-<step>.png (cropped: the schedule card, the run chat, the files table) · evidence/j10.json

cleanShots();
page.on('dialog', d => d.accept().catch(() => {}));   // the pipeline editor raises beforeunload when it is left
const BUCKET = fresh('qa5-sched');
const TK = fresh('QA5-sched-tk');
const PS = fresh('QA5-sched-sens');
const PC = fresh('QA5-sched-ctrl');
const TARGET = `qa5-target-${RUN}.txt`;
const KEEP = `qa5-keep-${RUN}.txt`;
const WORD = `SCW-${RUN}`;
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
let toolkit, ps, pc, tab;
const card = () => page.getByTestId('pipeline-schedule-card');

const inBucket = async frame => {
  if (!tab || tab.isClosed()) tab = await page.context().newPage();
  await tab.goto(`${BASE}/app/artifacts?bucket=${BUCKET}`, { timeout: 60000 });
  await tab.getByText(KEEP, { exact: true }).first().waitFor({ timeout: 40000 }).catch(() => {});
  await tab.waitForTimeout(1500);
  const r = { target: await vis(tab.getByText(TARGET, { exact: true }).first()), keep: await vis(tab.getByText(KEEP, { exact: true }).first()) };
  if (frame) await tab.getByRole('table').first().screenshot({ path: `${OUT}/evidence/${J}-${frame}.png`, timeout: 10000 }).catch(() => {});
  return r;
};
const closeTab = async () => { if (tab && !tab.isClosed()) await tab.close().catch(() => {}); tab = null; await page.bringToFront(); };

// the schedule card of a pipeline: preset Every minute, Minute → Every N (5 minutes: the platform refuses a shorter interval), Enabled, Save schedule
const saveEveryFiveMinutes = async p => {
  await openApp(`pipelines/all/${p.id}`, card());
  await card().scrollIntoViewIfNeeded().catch(() => {});
  await card().getByRole('combobox').first().click();
  await page.getByRole('option', { name: 'Every minute' }).click();
  await card().getByRole('button', { name: /^Every\s*N$/ }).first().click();
  await card().getByRole('switch', { name: 'Enabled' }).check();
  await shot('card-set', card());
  await page.getByTestId('pipeline-schedule-save').click();
  await page.getByTestId('pipeline-schedule-next-run').waitFor({ timeout: 20000 }).catch(() => {});
  await wait(1000);
};
// reopen the editor until the card shows the outcome of the run the schedule started (the line of the run itself, not the dispatch line "The last run started.")
const waitFired = async p => poll(async () => {
  await openApp(`pipelines/all/${p.id}`, card());
  await card().scrollIntoViewIfNeeded().catch(() => {});
  return (await page.getByTestId('pipeline-schedule-last-run').innerText().catch(() => '')).trim();
}, Boolean, 600000, 12000).catch(() => '');
const removeSchedule = async () => {
  await card().scrollIntoViewIfNeeded().catch(() => {});
  await page.getByTestId('pipeline-schedule-remove').click();
  await dismissConfirm(/^(Remove|Delete|Confirm|Yes)$/);
  return poll(async () => !(await vis(page.getByTestId('pipeline-schedule-remove'))), Boolean, 15000, 500).catch(() => false);
};
// the run chat "Schedule: <name>" in the Chats list
const openRunChat = async name => {
  await openApp('chat', page.getByRole('button', { name: 'New chat' }));
  const item = page.getByText(`Schedule: ${name}`, { exact: true }).first();
  const found = await poll(async () => (await vis(item)), Boolean, 40000, 2000).catch(() => false);
  if (!found) return false;
  await item.click();
  await poll(() => page.url(), u => /\/chat\/\d+/.test(u), 20000);
  await wait(4000);
  return true;
};

try {
  await step(0, 'Seed a bucket with two files, the Artifact toolkit and two pipelines: delete_file (listed) and read_file (not listed) (API)', async () => {
    await openApp('pipelines', page.getByRole('heading', { name: 'Pipelines', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const codes = await page.evaluate(async ([pid, b, files]) => {
      const out = [];
      for (const [name, body] of files) { const f = new FormData(); f.append('file', new Blob([body], { type: 'text/plain' }), name); out.push((await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f })).status); }
      return out;
    }, [PID, BUCKET, [[TARGET, `to be deleted by the scheduled pipeline ${WORD}\n`], [KEEP, `The code word is ${WORD}\n`]]]);
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: TK, settings: { bucket: BUCKET, selected_tools: ['list_files', 'read_file', 'delete_file'] } });
    toolkit = t.json;
    const p1 = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: PS, versions: [{ name: 'base', agent_type: 'pipeline', instructions: nodeYaml('DeleteFile', 'delete_file', TARGET) }] });
    ps = { id: String(p1.json.id), versionId: String(p1.json.version_details.id) };
    const p2 = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: PC, versions: [{ name: 'base', agent_type: 'pipeline', instructions: nodeYaml('ReadFile', 'read_file', KEEP) }] });
    pc = { id: String(p2.json.id), versionId: String(p2.json.version_details.id) };
    const a1 = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(ps.id), entity_version_id: Number(ps.versionId), entity_type: 'agent', has_relation: true });
    const a2 = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(pc.id), entity_version_id: Number(pc.versionId), entity_type: 'agent', has_relation: true });
    const st = [c.status, codes.join('/'), t.status, p1.status, p2.status, a1.status, a2.status];
    await note('fixtures', { bucket: BUCKET, toolkit: toolkit.id, sensitivePipeline: ps.id, controlPipeline: pc.id, statuses: st });
    await expect('bucket, files, toolkit and both pipelines exist and are wired', st.every(s => String(s).split('/').every(x => Number(x) < 300)), st.join(','));
  });

  await step(1, 'Pipeline S (delete_file, listed): open Triggers & schedules, choose Every minute, then Every N (5 minutes), turn it on and save', async () => {
    await saveEveryFiveMinutes(ps);
    const next = await vis(page.getByTestId('pipeline-schedule-next-run'));
    const t = (await card().innerText().catch(() => '')).replace(/\s+/g, ' ');
    await shot('1-saved', card());
    await expect('the card shows the schedule as saved: a "Next run" line appears', next, t.slice(-200));
    info('approval rule control on the schedule card', /approval|pause and ask|run without asking/i.test(t) ? 'present' : 'none (v1 has Approval Rule: Pause and ask me / Run without asking)');
  });

  await step(2, 'The platform fires the schedule: the card says the last run stopped for the approval', async () => {
    const last = await waitFired(ps);
    await shot('2-fired', card());
    await expect('the card reports that the scheduled run stopped for the approval', /last run stopped.*approval/i.test(last), last || '(no last-run line within 600 s)');
  });

  await step(3, 'Stop the schedule (Remove schedule) so it does not fire again', async () => {
    const gone = await removeSchedule();
    await shot('3-removed', card());
    await expect('the schedule is removed (no Remove schedule button)', gone, gone ? 'removed' : 'still there');
  });

  await step(4, 'Open the run chat "Schedule: <pipeline S>": the run stopped at the sensitive step, nobody could approve, no card', async () => {
    const opened = await openRunChat(PS);
    const stop = page.getByText(/The run stopped: a step needs an approval/i).first();
    await stop.waitFor({ timeout: 30000 }).catch(() => {});
    const t = (await vis(stop)) ? (await stop.innerText().catch(() => '')).replace(/\s+/g, ' ') : (await page.locator('main').innerText().catch(() => '')).replace(/\s+/g, ' ').slice(-300);
    await shot('4-run-chat');
    await expect('the scheduled run has its own chat "Schedule: <pipeline>"', opened, opened ? 'opened' : 'not in the Chats list');
    await expect('the run stopped because a step needs an approval and the run is unattended (action fail, approval_required_unattended)', /needs an approval/i.test(t) && /unattended/i.test(t) && /approval_required_unattended/i.test(t), t.slice(0, 300));
    await expect('no sensitive-action card is offered in the run chat (an unattended run cannot be approved there)', !(await vis(page.getByTestId('sensitive-action-panel'))), 'card');
  });

  await step(5, 'The sensitive tool did not run: the file is still in the bucket', async () => {
    const f = await inBucket('5-bucket');
    await expect('the file that delete_file would remove is still in the bucket', f.target, f.target ? 'present' : 'missing');
    await expect('the other file is there too', f.keep, f.keep ? 'present' : 'missing');
    await closeTab();
  });

  await step(6, 'Control, pipeline C (read_file, same toolkit, not listed): the same schedule fires and the run does not stop', async () => {
    await saveEveryFiveMinutes(pc);
    const last = await waitFired(pc);
    await shot('6-fired', card());
    await expect('the card reports that the scheduled run finished', /last run finished/i.test(last), last || '(no last-run line within 600 s)');
    await removeSchedule();
  });

  await step(7, 'Control: the run chat "Schedule: <pipeline C>" shows the file content, no stop notice, no card', async () => {
    const opened = await openRunChat(PC);
    const hit = await poll(async () => (await page.locator('main').innerText().catch(() => '')).includes(WORD), Boolean, 40000, 2000).catch(() => false);
    const t = (await page.locator('main').innerText().catch(() => '')).replace(/\s+/g, ' ');
    await shot('7-run-chat');
    await expect('the scheduled run has its own chat "Schedule: <pipeline>"', opened, opened ? 'opened' : 'not in the Chats list');
    await expect('the read_file node ran: the chat shows the code word from the file', hit, t.slice(-300));
    await expect('no "needs an approval" stop notice appears for the non-listed tool', !/needs an approval|approval_required_unattended/i.test(t), t.slice(-300));
    await expect('no sensitive-action card appears', !(await vis(page.getByTestId('sensitive-action-panel'))), 'card');
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (tab && !tab.isClosed()) await tab.close().catch(() => {});
  for (const p of [ps, pc]) if (p) await del('DELETE', `/pipeline_schedules/prompt_lib/${PID}/${p.versionId}`, 'schedule');
  try {
    for (let off = 0; off < 300; off += 100) {
      const l = await api('GET', `/elitea_core/conversations/prompt_lib/${PID}?limit=100&offset=${off}`);
      const rows = (l.json && l.json.rows) || [];
      for (const r of rows) if (r.name === `Schedule: ${PS}` || r.name === `Schedule: ${PC}`) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${r.id}`, 'run chat ' + r.name);
      if (rows.length < 100) break;
    }
  } catch (e) { info('cleanup of run chats failed', String(e.message).slice(0, 100)); }
  if (ps) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${ps.id}`, 'pipeline S');
  if (pc) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${pc.id}`, 'pipeline C');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
}
