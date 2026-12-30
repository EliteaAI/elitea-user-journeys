// UJ-FORK-003 — Fork and the Viewer role · journey doc journeys/fork/UJ-FORK-003-fork-viewer-role.md · run: ./run.sh UJ-FORK-003
// UJ-FORK-003 — Fork and the Viewer role: a Viewer cannot fork into a project, an Editor or Admin can · journey doc journeys/fork/UJ-FORK-003-fork-viewer-role.md · run: ./run.sh UJ-FORK-003
// SPEC j3-fork-viewer-role — UJ-FORK-003: fork an agent and a pipeline into a project where the account is only a Viewer (rejected, nothing
//   created) and into a project where it may edit (works), plus the Fork dialog's target list (source project excluded).
// Journey:  JOURNEYS.md J3 (UJ-FORK-003) · feature fork · written 2026-12-30 by maryna-apanasik
// Repro:    RUN_PID=<source project> RUN_VARS="TARGET:'<editable project name>',VIEWER:'<viewer project name>',VIEWER_PID:'<its id>'" ./run.sh UJ-FORK-003
//           (./run.sh check first; the browser session must be logged in). Ids and names are passed at run time, never committed.
// Needs:    * RUN_PID (source): a project where you may create agents and pipelines.
//           * TARGET (optional): the NAME of a second project where you have Editor/Admin rights (default: the first project the Fork dialog
//             offers). Without any second project the Editor steps (6, 7) stop with BLOCKED.
//           * VIEWER + VIEWER_PID (optional): the NAME and the ID of a project where your account has ONLY the Viewer role. How to get one:
//             ask a project admin to add your account to a team project with the Viewer role (this spec never changes memberships).
//             Without them the Viewer steps (2, 3, 4) are recorded as BLOCKED (info rows) and the spec goes on with the rest.
//             Check the role over the API: GET /auth/permissions/prompt_lib/<id> has no models.applications.fork.post / applications.create.
// Fixtures: step 0 over the API, fresh() names qa5-fk3-agent-<run> and qa5-fk3-pipe-<run> in RUN_PID; the copies made in TARGET are deleted
//           in cleanup (also if a step fails). Nothing is created in the Viewer project; if the fork there WORKS (a defect) the copy is deleted too.
// Known:    D1 step 1 — Fork is enabled with nothing picked: the dialog preselects the SOURCE project invisibly (UJ-FORK-001, elitea-ng/elitea-platform#4950)
//           D2 steps 6, 7 — no "Fork Complete" / "Got it" after Fork: a notice only, the browser stays on the source (UJ-FORK-001, #4951)
//           D4 steps 2, 3, 4 — a Viewer (no models.applications.applications.create) CAN fork an agent and a pipeline into the project: the fork route
//           is gated by models.applications.fork.post only (router.go:6205), which the Viewer role holds, and the handler checks no create permission,
//           while a direct create answers 403 (router.go:5144). The old app's Viewer-shaped project lacks fork.post and refuses with 403.
//           The copies CANNOT be deleted by the Viewer (DELETE 403): they stay in the Viewer project until someone with edit rights removes them.
//           Step 5 shows how the dialog words a refused fork (SIMULATED 403: a real refusal never happens while D4 reproduces).
// Evidence: evidence/UJ-FORK-003-<VERDICT>.webm · evidence/UJ-FORK-003-<step>.png · evidence/UJ-FORK-003.json

cleanShots();   // frames go to the public journeys repo: no sidebar, name, project or chat list

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const TARGET = (ENV.VARS && ENV.VARS.TARGET) || '';
const VIEWER = (ENV.VARS && ENV.VARS.VIEWER) || '';
const VIEWER_PID = (ENV.VARS && ENV.VARS.VIEWER_PID) || '';
const AGENT_REF = `Ref: FK3-AGENT-${RUN}`, PIPE_REF = `FK3-PIPE-${RUN}`;
const created = [];   // { pid, kind, id } copies and sources to delete at the end
let agent, pipe, targetName = '', targetPid = '';
const blockedSteps = [];

const L = {
  menu: kind => page.getByTestId(`${kind}-lifecycle-menu-button`),
  forkItem: kind => page.getByTestId(`${kind}-fork-menuitem`),
  dialog: () => page.getByTestId('fork-entity-dialog'),
  targetSelect: () => page.getByTestId('fork-target-project'),
  err: () => page.getByTestId('fork-error'),
  notice: () => page.getByTestId('lifecycle-notice'),
};
const setProject = id => page.evaluate(p => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', p); }, String(id));
const ROUTE = { agent: 'agents', pipeline: 'pipelines' };
const del = (pid, id) => api('DELETE', `/elitea_core/application/prompt_lib/${pid}/${id}`);
async function cleanup() {
  for (const c of created.splice(0)) { const r = await del(c.pid, c.id).catch(e => ({ status: String(e.message).slice(0, 60) })); info(`delete ${c.kind}`, `HTTP ${r.status}`); }
}
const blocked = (stepNo, why) => { blockedSteps.push(stepNo); info(`BLOCKED step ${stepNo}`, why); };
const listIn = async (pid, type) => ((await api('GET', `/elitea_core/applications/prompt_lib/${pid}?limit=100${type === 'pipeline' ? '&agents_type=pipeline' : ''}`)).json?.rows || []);

async function openFork(kind, ent) {
  await openApp(`${ROUTE[kind]}/all/${ent.id}`, L.menu(kind));
  await L.menu(kind).click(); await wait(800);
  await L.forkItem(kind).click();
  await L.dialog().waitFor({ timeout: 15000 });
}
async function options() {
  await L.targetSelect().click(); await wait(700);
  return (await page.getByRole('option').allInnerTexts()).map(s => s.replace(/​/g, '').trim()).filter(Boolean);
}
const outcome = () => poll(async () => {
  const e = await L.err().innerText().catch(() => ''); if (e) return `error:${e}`;
  const n = await L.notice().innerText().catch(() => ''); return n ? `notice:${n}` : '';
}, Boolean, 60000, 800);

// one refused-fork attempt into the Viewer project, for an agent or a pipeline
async function viewerAttempt(kind, ent, stepNo) {
  if (!VIEWER) return blocked(stepNo, `no Viewer project: pass RUN_VARS="VIEWER:'<name>',VIEWER_PID:'<id>'" (an account with the Viewer role only in that project)`);
  await openFork(kind, ent);
  const opts = await options();
  info('project options', opts);
  await shot(`${stepNo}-options`, page.getByRole('listbox'));
  if (!opts.includes(VIEWER)) {
    await expect(`the Viewer project is not offered as a target for the ${kind} (allowed by the TMS case: "not listed, or listed and rejected")`, true, `options: ${opts.join(' | ')}`);
    await page.keyboard.press('Escape'); return;
  }
  await page.getByRole('option', { name: VIEWER, exact: true }).click(); await wait(400);
  await L.dialog().getByRole('button', { name: 'Fork', exact: true }).click();
  const out = await outcome();
  info('after Fork', out); await shot(`${stepNo}-rejected`);
  await expect(`the fork of the ${kind} into the Viewer project is rejected with an error in the dialog`, /^error:/.test(out || ''), out || 'nothing', { defect: 'D4' });
  if (/^error:/.test(out || '')) {
    await expect('the error says "Access denied" (TMS 4234/4237) and names the permission problem', /access denied/i.test(out || ''), out || 'nothing');
    await expect('no raw HTML or JSON in the message', !/[<{]/.test(out || ''), out || '');
  } else info('wording of the refusal not evaluated', 'the fork was not refused (D4)');
  await expect('no success notice and no "Got it"', !/A copy was created/.test(await L.notice().innerText().catch(() => '')) && !(await page.getByRole('button', { name: 'Got it' }).isVisible().catch(() => false)), 'dialog state', { defect: 'D4' });
  if (/^notice:/.test(out || '')) { /* the fork worked: try to remove what it created (a Viewer may not delete: the copy then stays) */
    const row = (await listIn(VIEWER_PID, kind)).find(r => r.name === ent.name); if (row) created.push({ pid: VIEWER_PID, kind, id: String(row.id) });
  }
  await page.keyboard.press('Escape');
}

async function editorFork(kind, ent, stepNo) {
  await openFork(kind, ent);
  const opts = await options();
  const cand = opts.filter(o => o !== 'Select project');
  if (!cand.length) { await page.keyboard.press('Escape'); return blocked(stepNo, 'the Fork dialog offers no project besides "Select project": a second project with Editor/Admin rights is needed (RUN_VARS TARGET)'); }
  targetName = TARGET && cand.includes(TARGET) ? TARGET : cand.find(o => o !== VIEWER) || cand[0];
  await page.getByRole('option', { name: targetName, exact: true }).click(); await wait(400);
  await expect('Fork is enabled once an editable project is picked', await L.dialog().getByRole('button', { name: 'Fork', exact: true }).isEnabled(), targetName);
  await L.dialog().getByRole('button', { name: 'Fork', exact: true }).click();
  const out = await outcome();
  info('after Fork', out); await shot(`${stepNo}-forked`);
  await expect(`the ${kind} fork into the editable project works with no error ("Access denied" never appears)`, /^notice:A copy was created/.test(out || '') && !/access denied/i.test(out || ''), out || 'nothing');
  await expect('a "Fork Complete" view with a Got it button is shown (old app)', await page.getByRole('button', { name: 'Got it' }).isVisible().catch(() => false), out || 'nothing', { defect: 'D2' });
  const tl = await api('GET', '/projects/project/default/1'); targetPid = String((tl.json || []).find(p => p.name === targetName)?.id || '');
  const copy = (await listIn(targetPid, kind)).find(r => r.name === ent.name && String(r.id) !== String(ent.id));
  await expect(`the ${kind} copy exists in the editable project under the same name`, !!copy, `target has ${copy ? 'the copy' : 'no copy'}`);
  if (copy) created.push({ pid: targetPid, kind, id: String(copy.id) });
}

try {
await step(0, 'Seed an agent and a pipeline in the source project (API)', async () => {
  const llm = { temperature: null, reasoning_effort: null, max_tokens: 4096 };
  agent = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('qa5-fk3-agent'), description: 'QA5 fork/viewer journey agent', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: `You are the fork agent. ${AGENT_REF}` }] } });
  const yaml = `state:\n  input:\n    type: str\n  messages:\n    type: list\nentry_point: say\nnodes:\n  - id: say\n    type: printer\n    input_mapping:\n      printer:\n        type: fixed\n        value: "Done ${PIPE_REF}"\n    transition: END\n`;
  pipe = await fixture('pipeline', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100&agents_type=pipeline`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('qa5-fk3-pipe'), description: 'QA5 fork/viewer journey pipeline', type: 'pipeline', versions: [{ name: 'base', agent_type: 'pipeline', instructions: yaml }] } });
  created.push({ pid: PID, kind: 'agent', id: String(agent.id) }, { pid: PID, kind: 'pipeline', id: String(pipe.id) });
  await note('fixtures', fixtures);
  await openApp(`agents/all/${agent.id}`, L.menu('agent'));
  await expect('the agent opens in the source project', page.url().includes(`/${agent.id}`), page.url().replace(BASE, ''));
});

await step(1, 'Agent: ⋮ → Fork → "Fork parameters": agent entity, the source project is not in the target list', async () => {
  await openFork('agent', agent);
  const d = L.dialog(); const txt = await d.innerText(); info('fork dialog', txt);
  await expect('the dialog title reads "Fork parameters"', /Fork parameters/.test(txt), txt.slice(0, 80));
  await expect('the main entity is the agent, type agent', txt.includes(agent.name) && /Type:\s*agent/i.test(txt), txt.slice(0, 200));
  await expect('Fork is disabled until a project is picked', await d.getByRole('button', { name: 'Fork', exact: true }).isDisabled().catch(() => false), 'Fork button', { defect: 'D1' });
  const opts = await options(); info('project options', opts);
  const own = await page.evaluate(() => localStorage.getItem('el.project.name') || '');
  const others = opts.filter(o => o !== 'Select project');
  if (others.length) await expect('the source project is not offered as a target', !opts.includes(own), `options: ${opts.join(' | ')}`);
  else info('source exclusion not decidable: the dialog offers no other project', `options: ${opts.join(' | ')}`);
  if (VIEWER) info('the Viewer project is offered in the list', String(opts.includes(VIEWER)));
  await shot('1-options', page.getByRole('listbox'));
  await page.keyboard.press('Escape'); await wait(300); await page.keyboard.press('Escape');
});

await step(2, 'Viewer: fork the agent into a project where the account is only a Viewer → rejected', async () => { await viewerAttempt('agent', agent, 2); });
await step(3, 'Viewer: fork the pipeline into the same project → rejected', async () => { await viewerAttempt('pipeline', pipe, 3); });

await step(4, 'Nothing was created in the Viewer project; the account has no create permission there', async () => {
  if (!VIEWER_PID) return blocked(4, 'no VIEWER_PID: pass RUN_VARS="VIEWER:\'<name>\',VIEWER_PID:\'<id>\'"');
  const perms = ((await api('GET', `/auth/permissions/prompt_lib/${VIEWER_PID}`)).json || []).filter(x => x.enabled).map(x => x.name);
  await expect('the role check: the account has no models.applications.applications.create in the Viewer project', !perms.includes('models.applications.applications.create'), `${perms.length} permissions`);
  info('the account holds models.applications.fork.post in the Viewer project', String(perms.includes('models.applications.fork.post')));
  const probe = await api('POST', `/elitea_core/applications/prompt_lib/${VIEWER_PID}`, { name: fresh('qa5-fk3-direct'), description: 'QA5 direct create probe', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: 'probe' }] });
  await expect('a direct create in the Viewer project answers 403 (control: creating is refused)', probe.status === 403, `HTTP ${probe.status} ${JSON.stringify(probe.json).slice(0, 120)}`);
  if (probe.status < 300 && probe.json?.id) created.push({ pid: VIEWER_PID, kind: 'agent', id: String(probe.json.id) });
  const agents = await listIn(VIEWER_PID, 'agent'), pipes = await listIn(VIEWER_PID, 'pipeline');
  await expect('no copy of the agent exists in the Viewer project', !agents.some(r => r.name === agent.name), `${agents.map(r => r.name).join(', ') || 'none'}`, { defect: 'D4' });
  await expect('no copy of the pipeline exists in the Viewer project', !pipes.some(r => r.name === pipe.name), `${pipes.map(r => r.name).join(', ') || 'none'}`, { defect: 'D4' });
});

await step(5, 'SIMULATED 403: how the dialog words a refused fork (the real Viewer project does not refuse, D4)', async () => {
  const real = await api('GET', `/elitea_core/applications/prompt_lib/1?limit=1`);   // a project of another team: the account is no member
  info('real 403 body from a project the account may not use (GET, shape only)', `HTTP ${real.status} ${JSON.stringify(real.json).slice(0, 160)}`);
  const body = real.status === 403 && real.json && real.json.error ? real.json : { error: 'insufficient permissions' };
  await openFork('agent', agent);
  const opts = (await options()).filter(o => o !== 'Select project');
  if (!opts.length) { await page.keyboard.press('Escape'); return blocked(5, 'the dialog offers no project to pick'); }
  await page.getByRole('option', { name: opts[0], exact: true }).click(); await wait(400);
  let hits = 0;
  await page.route('**/elitea_core/fork/prompt_lib/**', r => { hits++; r.fulfill({ status: 403, contentType: 'application/json', body: JSON.stringify(body) }); });
  await L.dialog().getByRole('button', { name: 'Fork', exact: true }).click();
  const out = await outcome();
  await page.unroute('**/elitea_core/fork/prompt_lib/**');
  info('simulated 403 shown as', out); await shot('5-simulated-403');
  await expect('the fork request went out once and the stub answered 403 (nothing reached the server)', hits === 1, `hits ${hits}`);
  await expect('the dialog shows an error and no success notice', /^error:/.test(out || ''), out || 'nothing');
  info('wording of a refused fork (old app: Access denied: you don\'t have permission to fork into the "<project>" project)', out || 'nothing');
  await page.keyboard.press('Escape');
});

await step(6, 'Editor/Admin: fork the agent into a project with edit rights → no error', async () => { await editorFork('agent', agent, 6); });
await step(7, 'Editor/Admin: fork the pipeline into the same project → no error', async () => { await editorFork('pipeline', pipe, 7); });

await step(8, 'Catalog (Marketplace): Hire / Fork is offered in a project with edit rights', async () => {
  const ls = await api('GET', `/elitea_core/marketplace_listings/prompt_lib/${PID}?limit=20`);
  const row = (ls.json?.rows || []).find(r => r.kind === 'agent' && r.state !== 'delisted');
  if (!row) return blocked(8, 'the Marketplace has no published agent listing');
  await openApp(`marketplace/agent/${row.id}`, page.getByTestId('marketplace-hire'), 90000);
  await expect('Hire is enabled in a project where the account can create agents', await page.getByTestId('marketplace-hire').isEnabled(), 'marketplace-hire');
  await page.getByTestId('marketplace-hire-menu').click(); await wait(600);
  await expect('the Hire menu offers Fork', await page.getByTestId('marketplace-hire-fork').isVisible().catch(() => false), 'marketplace-hire-fork');
  await shot('8-hire-menu');
  await page.keyboard.press('Escape');
  if (VIEWER_PID) {
    await setProject(VIEWER_PID);
    await page.goto(`${BASE}/app/marketplace/agent/${row.id}`, { timeout: 60000 }); await wait(4000); await dismiss();
    await expect('in the Viewer project Hire is disabled (no applications.create)', await page.getByTestId('marketplace-hire').isDisabled().catch(() => false), 'marketplace-hire');
    await shot('8-viewer-hire');
    await setProject(PID);
  } else blocked(8, 'Viewer half: no VIEWER_PID, so "Hire is disabled in a Viewer project" was not looked at');
  info('Hire/Fork wizard not walked to the end', 'NOT RUN: the Catalog hire creates a copy; covered by the dialog fork of steps 6-7');
});

} finally { await cleanup().catch(() => {}); }   // also when a step throws: no fixture is left behind
await step(9, 'Cleanup: delete the copies and the fixtures (API)', async () => { await cleanup(); info('blocked steps', blockedSteps.length ? blockedSteps.join(', ') : 'none'); });
