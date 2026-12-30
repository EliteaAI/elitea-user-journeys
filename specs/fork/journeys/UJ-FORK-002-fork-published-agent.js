// UJ-FORK-002 — Fork a published agent into my project and keep working on it as a fork · journey doc journeys/fork/UJ-FORK-002-fork-published-agent.md · run: ./run.sh UJ-FORK-002
// UJ-FORK-002 — Fork a published agent into my project and keep working on it as a fork · journey doc journeys/fork/UJ-FORK-002-fork-published-agent.md · run: ./run.sh UJ-FORK-002
// SPEC j2-fork-published-agent — UJ-FORK-002: take a published (Catalog / Agent Hub) agent into my project as a fork, find its origin,
// see what the publisher changed next to my own edit, and publish the fork on its own
// Journey:  JOURNEYS.md J2 (UJ-FORK-002) · feature fork · written 2026-12-30 by maryna-apanasik
// Repro:    RUN_PID=<my project> RUN_VARS="TPID:'<second project>'" ./run.sh UJ-FORK-002     (./run.sh check first; the browser session must be logged in)
// Needs:    TWO projects the account can write to: RUN_PID (where the fork lands) and TPID (RUN_VARS) (the "publisher" project, e.g. a team project).
//           Agent publishing must not be blocked in the deployment (admin setting "Block Agent Publishing" off); the account may publish.
// Fixtures: step 0 over the API, fresh() names: qa5-fk2-pub-<run> (publisher project, version base, published as pub-v1) and
//           qa5-fk2-local-<run> (my project, not a fork). Markers: "Ref: PUB-V1-<run>" in the instructions, "LOCAL EDIT <run>" for my edit.
//           Step 6 publishes pub-v2 (API: the publisher's later change). Everything is deleted in step 9 (versions unpublished first).
// Known:    D1 step 4 — the table "Forked from" link of a fork of a Catalog agent opens /app/agents/all/<catalog id> = "Agent not found"; the control
//                       controls/ctrl-forked-from-team-agent.js shows the same for any cross-project fork (the source id is looked up in the current project)
//                       (the old app shows a tooltip naming the source, not clickable)
//           D3 step 3 — the fork arrives without the published version's tags (old app copies them); publishing the fork then fails validation until a tag is added
//           D2 steps 5-7 — no "Compare to public version" menu item and no version pickers; NG offers "Upstream update available / Review update"
//                       (three-way: Base / Theirs / Ours, resolution radios) instead. Recorded as DIFFERS, asserted as the TMS expectation.
// Evidence: evidence/UJ-FORK-002-<VERDICT>.webm · evidence/UJ-FORK-002-<step>.png · evidence/UJ-FORK-002.json

cleanShots();   // frames go to the public journeys repo: no sidebar, name, project or chat list

page.on('dialog', d => { info('dialog accepted', d.type()); d.accept().catch(() => {}); });

const TPID = (ENV.VARS && ENV.VARS.TPID) || ENV.TARGET_PID;   // publisher project: passed at run time (RUN_VARS="TPID:'<id>'"), never written into files
const PUB_REF = `Ref: PUB-V1-${RUN}`, LOCAL_EDIT = `LOCAL EDIT ${RUN}`, V2_WELCOME = `Hello v2 ${RUN}`;
const LONG = 'You are PUB, a publisher test agent used to check forking of public agents. Answer every question in one short sentence and end with the line below.';
const pubVersion = (name, instr, welcome, starters) => ({ name, agent_type: 'openai', instructions: instr, welcome_message: welcome,
  conversation_starters: starters, tags: [{ name: 'qa_parity' }], llm_settings: {}, meta: { step_limit: 25 } });
let pub, pubV1, pubV2, local, fork, forkName = '', forkVid, listingUrl = '', myListing = '', publishedForkSrcVid = '';
let compareOffered = null, reviewOpened = false, forkHadTag = true;

var L = {
  lifecycle: () => page.getByTestId('agent-lifecycle-menu-button'),
  versionTrigger: () => page.getByTestId('version-selector-trigger'),
  nameInput: () => page.getByTestId('agent-name-input'),
  hireDlg: () => page.getByRole('dialog', { name: /^Hire / }),
  pubDlg: () => page.getByTestId('publish-version-dialog'),
};
const setProject = id => page.evaluate(p => { for (const s of [sessionStorage, localStorage]) s.setItem('el.project.id', p); }, String(id));
async function openAt(pid, route, ready) {   // openApp() always switches back to RUN_PID; here the project is chosen first
  await setProject(pid);
  await page.goto(`${BASE}/app/${route}`, { timeout: 60000 });
  await poll(async () => (await ready.first().isVisible().catch(() => false)), Boolean, 60000, 1000);
  await wait(1500); await dismiss();
}
async function menuItems(trigger) {
  await trigger.click(); await wait(800);
  const t = (await page.getByRole('menuitem').allInnerTexts()).map(s => s.trim()).filter(Boolean);
  await page.keyboard.press('Escape'); await wait(400);
  return t;
}
async function putVersion(pid, appId, vid, mutate) {   // read the version, change it, write it back (keeps the origin meta of a fork)
  const d = (await api('GET', `/elitea_core/application/prompt_lib/${pid}/${appId}`)).json || {};
  const v = d.version_details || {};
  const body = { name: v.name, agent_type: v.agent_type || 'openai', instructions: v.instructions, welcome_message: v.welcome_message,
    conversation_starters: v.conversation_starters, tags: (v.tags || []).map(t => ({ name: t.name })), llm_settings: v.llm_settings || {}, meta: v.meta || {} };
  mutate(body);
  const r = await api('PUT', `/elitea_core/version/prompt_lib/${pid}/${appId}/${vid}`, body);
  if (r.status >= 300) throw new Error(`PUT version ${vid}: HTTP ${r.status} ${JSON.stringify(r.json).slice(0, 200)}`);
}
async function publishApi(pid, vid, label) {
  const r = await api('POST', `/elitea_core/publish/prompt_lib/${pid}/${vid}`, { version_name: label, category: 'Quality Assurance' });
  if (r.status >= 300) throw new Error(`publish ${label}: HTTP ${r.status} ${JSON.stringify(r.json).slice(0, 200)}`);
  return r.json;
}
async function cleanup() {
  const rm = async (pid, a, what) => { if (!a) return; const r = await api('DELETE', `/elitea_core/application/prompt_lib/${pid}/${a.id}`); info(`delete ${what}`, `HTTP ${r.status}`); };
  if (publishedForkSrcVid) { const r = await api('POST', `/elitea_core/unpublish/prompt_lib/${PID}/${publishedForkSrcVid}`, { reason: 'qa cleanup' }); info('unpublish fork version', `HTTP ${r.status}`); }
  if (pub) for (const v of [pubV2, pubV1]) if (v) { const r = await api('POST', `/elitea_core/unpublish/prompt_lib/${TPID}/${v.srcVid}`, { reason: 'qa cleanup' }); info(`unpublish ${v.label}`, `HTTP ${r.status}`); }
  await rm(PID, fork, 'fork'); await rm(PID, local, 'local agent'); await rm(TPID, pub, 'publisher agent');
  fork = local = pub = null;
}
const blocked = async why => { await cleanup().catch(() => {}); throw new Error(`BLOCKED: ${why}`); };

await step(0, 'Seed the publisher agent (published as pub-v1) and a local agent (API)', async () => {
  if (!TPID) await blocked('RUN_VARS="TPID:'<id>'" is not set: a second project the account can write to is needed as the publisher project');
  pub = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${TPID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${TPID}`,
    body: { name: fresh('qa5-fk2-pub'), description: 'QA5 fork2 publisher agent', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: 'You are PUB.' }] } });
  const det = (await api('GET', `/elitea_core/application/prompt_lib/${TPID}/${pub.id}`)).json || {};
  const vid = String((det.versions || [])[0]?.id || det.version_details?.id);
  await putVersion(TPID, pub.id, vid, b => Object.assign(b, pubVersion('base', `${LONG}\n${PUB_REF}`, 'Hello v1', ['Start A', 'Start B']), { meta: b.meta }));
  const p1 = await publishApi(TPID, vid, 'pub-v1');
  pubV1 = { srcVid: vid, label: 'pub-v1', res: p1 };
  local = await fixture('agent', { list: `/elitea_core/applications/prompt_lib/${PID}?limit=100`, create: `/elitea_core/applications/prompt_lib/${PID}`,
    body: { name: fresh('qa5-fk2-local'), description: 'QA5 fork2 local agent, not a fork', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: `${LONG}\nRef: LOCAL-${RUN}` }] } });
  await note('fixtures', fixtures);
  info('published', `pub-v1: listing ${p1.catalog_agent_id}`);
  await expect('the publisher agent is published (version pub-v1 listed)', !!p1.catalog_agent_id, JSON.stringify(p1));
});

await step(1, 'Open Agent Hub and find the published agent', async () => {
  await openApp(`marketplace?query=${encodeURIComponent(pub.name)}`, page.getByTestId('marketplace'));
  await wait(2500);
  const card = page.getByTestId('marketplace').getByText(pub.name, { exact: true }).first();
  await expect('the published agent is listed in Agent Hub', await card.isVisible().catch(() => false), pub.name);
  await card.click();
  await page.getByRole('heading', { name: pub.name }).first().waitFor({ timeout: 30000 }).catch(() => {});
  await wait(2000);
  listingUrl = page.url();
  const txt = await page.locator('main').innerText();
  await expect('the listing shows the version pub-v1', txt.includes('pub-v1'), txt.slice(0, 160));
  await shot('1-listing');
});

await step(2, 'Fork it into my project (Hire → Fork)', async () => {
  await page.getByRole('button', { name: 'Choose how to hire' }).click(); await wait(600);
  await page.getByRole('menuitem', { name: 'Fork', exact: true }).click();
  const d = L.hireDlg(); await d.waitFor({ timeout: 15000 });
  const t1 = await d.innerText();
  info('fork wizard step 1', t1);
  await expect('the wizard offers the published version pub-v1', /pub-v1/.test(t1), t1.slice(0, 120));
  await d.getByRole('button', { name: 'Next', exact: true }).click(); await wait(500);
  const t2 = await d.innerText();
  await expect('step 2 has Fork selected ("an editable copy that remembers the version it came from")', /Fork/.test(t2) && /editable copy/i.test(t2), t2.slice(0, 200));
  const hasTarget = /target project|choose a project|select project/i.test(t2);
  info('target project choice in the wizard (old app: Fork parameters has a Project select, source project not offered)', hasTarget ? 'a project choice exists' : 'none: the fork lands in the current project');
  await d.getByRole('button', { name: 'Next', exact: true }).click(); await wait(500);
  await d.getByRole('button', { name: 'Next', exact: true }).click(); await wait(500);
  await shot('2-review', d);
  await d.getByRole('button', { name: 'Hire', exact: true }).click();
  const done = await poll(async () => (await d.getByRole('alert').innerText().catch(() => '')), Boolean, 60000, 1000);
  info('after Hire', done);
  await expect('the wizard confirms the fork ("Fork Complete" in the old app)', /Hired|Fork/i.test(done || ''), done || 'nothing');
  await expect('a "Got it" button leading to the fork is shown (old app)', await d.getByRole('button', { name: /Got it|Open the agent/ }).first().isVisible().catch(() => false), 'Open the agent / Got it');
  await d.getByRole('button', { name: /Got it|Open the agent/ }).first().click(); await wait(3000);
});

await step(3, 'The fork opens in my project with the published version\'s configuration and names its origin', async () => {
  await poll(async () => /\/agents\/all\/\d+/.test(page.url()), Boolean, 20000, 500);
  const m = page.url().match(/\/agents\/all\/(\d+)/);
  await expect('after the wizard the browser is on the fork', !!m, page.url().replace(BASE, ''));
  if (!m) await blocked('the fork page did not open');
  const rows = ((await api('GET', `/elitea_core/applications/prompt_lib/${PID}?limit=100&sort_by=created_at&sort_order=desc`)).json?.rows || []);
  fork = rows.find(r => String(r.id) === m[1]) || { id: m[1], name: pub.name };
  fixtures.fork = { kind: 'agent', id: String(fork.id) };
  forkName = fork.name;
  await L.nameInput().waitFor({ timeout: 40000 });
  const txt = await page.locator('main').innerText();
  await expect('the page says it was forked from the published agent and version', /Forked from/.test(txt) && txt.includes('pub-v1'), (txt.match(/Forked from[^\n]*/) || [''])[0]);
  await expect('the instructions carry the publisher\'s marker', txt.includes(PUB_REF) || (await page.content()).includes(PUB_REF), PUB_REF);
  const det = (await api('GET', `/elitea_core/application/prompt_lib/${PID}/${fork.id}`)).json || {};
  forkVid = String((det.versions || [])[0]?.id || det.version_details?.id);
  info('versions of the fork', (det.versions || []).map(v => v.name).join(',') + ' (old app: "base")');
  await expect('exactly one version', (det.versions || []).length === 1, (det.versions || []).map(v => v.name).join(','));
  const panel = page.getByTestId('edit-application-configuration-tab-panel');
  forkHadTag = (await panel.getByText('qa_parity', { exact: true }).count()) > 0;
  await expect('the publisher\'s tag travelled with the fork (old app: tags are copied)', forkHadTag, forkHadTag ? 'qa_parity' : 'Tags field empty', { defect: 'D3' });
  await shot('3-fork');
});

await step(4, '"Forked from" in card view and table view points to the published original', async () => {
  await openApp('agents/all', page.locator('main'));
  await wait(2500);
  const tblBtn = page.getByRole('button', { name: 'Table view' });
  if (await tblBtn.isVisible().catch(() => false)) { await tblBtn.click(); await wait(2000); }
  const row = () => page.locator('tr', { hasText: forkName }).first();
  const link = () => row().getByTestId('entity-row-forked-from');
  await expect('table view: the fork row shows a "Forked from" link', await link().isVisible().catch(() => false), forkName);
  const rowTxt = await row().innerText().catch(() => '');
  await expect('table view: the row names the source and version', rowTxt.includes('pub-v1'), rowTxt.replace(/\s+/g, ' ').slice(0, 160));
  await shot('4-table', page.locator('main'));
  const before = page.url();
  await link().click().catch(() => {}); await wait(3500);
  const after = page.url().replace(BASE, '');
  const bodyTxt = await page.locator('main').innerText().catch(() => '');
  info('table link opens', after + (/not found|no longer exists/i.test(bodyTxt) ? ' — "Agent not found"' : ''));
  await expect('the table link opens the published original (listing or agent), not an error page', !/Agent not found|no longer exists/i.test(bodyTxt) && page.url() !== before, after + ' | ' + bodyTxt.slice(0, 80), { defect: 'D1' });
  await shot('4-link-result');
  await openApp('agents/all', page.locator('main')); await wait(1500);
  const cardBtn = page.getByRole('button', { name: 'Card list view' });
  if (await cardBtn.isVisible().catch(() => false)) { await cardBtn.click(); await wait(2000); }
  const cardTxt = await page.locator('main').innerText();
  await expect('card view: the fork shows "Forked from"', /Forked from/.test(cardTxt), 'list text');
  await shot('4-card', page.locator('main'));
});

await step(5, 'Compare to Public Version is offered on the fork and not on a local agent', async () => {
  await openApp(`agents/all/${fork.id}`, L.nameInput());
  const lc = await menuItems(L.lifecycle());
  const vs = await menuItems(L.versionTrigger());
  info('fork: lifecycle menu', lc.join(' | ')); info('fork: version menu', vs.join(' | '));
  compareOffered = [...lc, ...vs].some(t => /compare to public/i.test(t));
  await expect('the fork offers "Compare to public version"', compareOffered, [...lc, ...vs].join(' | '), { defect: 'D2' });
  await openApp(`agents/all/${local.id}`, L.nameInput());
  const lc2 = [...(await menuItems(L.lifecycle())), ...(await menuItems(L.versionTrigger()))];
  info('local agent: menus', lc2.join(' | '));
  await expect('a local (non-fork) agent does not offer "Compare to public version"', !lc2.some(t => /compare to public/i.test(t)), lc2.join(' | '));
  const lt = await page.locator('main').innerText();
  await expect('a local agent shows no "Forked from" / upstream-update notice', !/Forked from|Upstream update/.test(lt), lt.slice(0, 120));
  await shot('5-local');
});

await step(6, 'The publisher releases pub-v2 and I edit my fork: the publisher\'s change shows next to my edit', async () => {
  const dv = (await api('POST', `/elitea_core/versions/prompt_lib/${TPID}/${pub.id}`, pubVersion('v2', `${LONG}\nRef: PUB-V2-${RUN}`, V2_WELCOME, ['Start A', 'Start B', 'Start C']))).json || {};
  const v2id = String(dv.id);
  await putVersion(TPID, pub.id, v2id, b => Object.assign(b, pubVersion('v2', `${LONG}\nRef: PUB-V2-${RUN}`, V2_WELCOME, ['Start A', 'Start B', 'Start C']), { meta: b.meta }));
  const p2 = await publishApi(TPID, v2id, 'pub-v2');
  pubV2 = { srcVid: v2id, label: 'pub-v2', res: p2 };
  await putVersion(PID, fork.id, forkVid, b => { b.instructions = `${b.instructions}\n${LOCAL_EDIT}`; });
  await openApp(`agents/all/${fork.id}`, L.nameInput());
  await wait(2500);
  const txt = await page.locator('main').innerText();
  await expect('the fork page shows the instructions with my local edit', txt.includes(LOCAL_EDIT) || (await page.content()).includes(LOCAL_EDIT), LOCAL_EDIT);
  const notice = (txt.match(/Upstream update available[^\n]*/) || [''])[0];
  await expect('the fork tells that the publisher released a newer version (pub-v2)', /pub-v2/.test(notice), notice || 'no notice');
  const rev = page.getByRole('button', { name: /Review update/ });
  await expect('a way to compare with the publisher\'s version is offered', await rev.isVisible().catch(() => false), 'Review update');
  await rev.click(); await wait(2500);
  const d = page.getByRole('dialog').first();
  const dt = await d.innerText().catch(() => '');
  reviewOpened = /Review the upstream update/.test(dt);
  info('review dialog', dt.slice(0, 700));
  await expect('the dialog opens', reviewOpened, dt.slice(0, 80));
  await expect('the publisher\'s change (pub-v2 instructions and welcome message) is shown', dt.includes(`PUB-V2-${RUN}`) && dt.includes(V2_WELCOME), dt.slice(0, 200));
  await expect('my local edit is shown on the same screen', dt.includes(LOCAL_EDIT), LOCAL_EDIT);
  await expect('the dialog has public/your version pickers (old app: Your version / Public version)', (await d.getByRole('combobox').count()) >= 2, `comboboxes: ${await d.getByRole('combobox').count()}`, { defect: 'D2' });
  await shot('6-review', d);
});

await step(7, 'The comparison is read-only: closing it changes neither my fork nor the publisher\'s agent', async () => {
  const d = page.getByRole('dialog').first();
  const apply = d.getByRole('button', { name: /Propose the merge|Apply|Save/ }).first();
  info('apply button state', (await apply.isDisabled().catch(() => null)) ? 'disabled until every conflict is resolved' : 'enabled');
  const editable = await d.locator('textarea, input[type=text]').count();
  await expect('the compared texts are not editable text fields', editable === 0, `text fields: ${editable}`);
  await d.getByRole('button', { name: 'Cancel', exact: true }).click(); await wait(1200);
  await openApp(`agents/all/${fork.id}`, L.nameInput());
  const txt = await page.locator('main').innerText();
  await expect('my fork still has my edit and the v1 text (nothing was merged)', (txt.includes(LOCAL_EDIT) || (await page.content()).includes(LOCAL_EDIT)) && !/PUB v2|PUB-V2/.test(txt), 'instructions');
  const det = (await api('GET', `/elitea_core/application/prompt_lib/${PID}/${fork.id}`)).json || {};
  await expect('the fork still has exactly one version (no new version was created)', (det.versions || []).length === 1, (det.versions || []).map(v => v.name).join(','));
  await shot('7-after-close');
});

await step(8, 'Publish the fork to Agent Hub on its own', async () => {
  await openApp(`agents/all/${fork.id}`, L.lifecycle());
  if (!forkHadTag) {   // D3: the fork arrives without tags and the validator wants one: add it in the editor, as the user would
    const panel = page.getByTestId('edit-application-configuration-tab-panel');
    const tags = panel.getByRole('combobox').first();
    await tags.click(); await tags.pressSequentially('qa_parity', { delay: 30 }); await tags.press('Enter'); await wait(600);
    await page.keyboard.press('Escape');
    const save = page.getByTestId('agent-save-button');
    await poll(() => save.isEnabled().catch(() => false), Boolean, 10000, 500);
    await save.click(); await wait(3000);
    info('tag added by hand before publishing', 'qa_parity');
  }
  await L.lifecycle().click(); await wait(800);
  await page.getByTestId('agent-publish-menuitem').click();
  const d = L.pubDlg(); await d.waitFor({ timeout: 15000 });
  await d.getByTestId('publish-version-name').fill('fork-pub-v1');
  await d.getByTestId('publish-category').click(); await wait(500);
  await page.getByRole('option').filter({ hasNotText: /^Category$/ }).first().click(); await wait(300);
  await d.getByTestId('publish-terms-agree').check();
  await d.getByRole('button', { name: /^(Continue|Publish)$/ }).last().click();
  await poll(async () => (await d.getByTestId('publish-validation-report').count()) + (await d.getByTestId('publish-blocked-reason').count()) + (await d.getByTestId('publish-error').count()) > 0, Boolean, 150000, 1500);
  const rep = await d.innerText();
  info('validation report', rep.slice(0, 400));
  await expect('validation of the fork passes (tags and instructions travelled with the fork)', !/FAIL|Critical issues/.test(rep), rep.slice(0, 300));
  await d.getByRole('button', { name: /^(Continue|Publish)$/ }).last().click().catch(() => {});
  await poll(async () => !(await d.isVisible().catch(() => false)), Boolean, 60000, 1500);
  const vers = ((await api('GET', `/elitea_core/application/prompt_lib/${PID}/${fork.id}`)).json?.versions || []);
  const pv = vers.find(v => v.status === 'published');
  publishedForkSrcVid = pv ? String(pv.id) : '';
  await expect('the fork\'s version is published', !!pv, vers.map(v => `${v.name}:${v.status}`).join(','));
  await openApp(`marketplace?query=${encodeURIComponent(forkName)}`, page.getByTestId('marketplace'));
  await wait(2500);
  const cards = page.getByTestId('marketplace').getByRole('link').filter({ hasText: forkName });
  const n = await cards.count();
  await expect('Agent Hub lists two separate entries: the original and the fork', n >= 2, `entries named ${forkName}: ${n}`);
  const mine = cards.filter({ hasText: 'fork-pub-v1' }).first();
  await expect('the fork has its own entry with version fork-pub-v1', await mine.isVisible().catch(() => false), 'entry with fork-pub-v1');
  await mine.click(); await wait(3000);
  myListing = page.url();
  await expect('its page differs from the original agent\'s page', myListing !== listingUrl, `${myListing.replace(BASE, '')} vs ${listingUrl.replace(BASE, '')}`);
  await expect('the new entry can be forked again', await page.getByRole('button', { name: 'Choose how to hire' }).isVisible().catch(() => false), 'Choose how to hire');
  await shot('8-own-listing');
});

await step(9, 'Clean up the fixtures (API)', async () => {
  await cleanup();
  await expect('cleanup requests were sent', true, 'see info rows');
});
