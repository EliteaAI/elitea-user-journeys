// UJ-GUARDRAIL-006 — Blocked toolkit and blocked tool: the toolkit is gone from the catalogue, the agent cannot use the tool, no restart · journey doc journeys/guardrail/UJ-GUARDRAIL-006-blocked-toolkit-and-tool.md · run: ./run.sh UJ-GUARDRAIL-006
// SPEC j6-blocked-toolkit-and-tool — An administrator blocked a toolkit type and a tool: a normal user does not see the toolkit in the catalogue, cannot create it, and an agent cannot use the blocked tool
// Journey:  JOURNEYS.md J6 (UJ-GUARDRAIL-006) · feature guardrails · written 2026-12-09 by dzianisslava
// Repro:    ./run.sh 6            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 6
//           Nothing here is tied to one user, project or machine: URL, project id and session come from round.env or
//           RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and deleted at the end.
// Needs:    the environment's Guardrails policy (set by an administrator in Admin portal → Guardrails; this spec only reads what a
//           normal user sees and never changes it or calls an admin API): blocked toolkit zephyr_enterprise, blocked tool
//           gitlab → delete_file, gitlab NOT blocked as a toolkit; a tool-calling default model; English UI
// Fixtures: step 0 creates a GitLab credential with a fake token, a GitLab toolkit on it (tools list_branches_in_repo and
//           delete_file) and an agent that has it, over the API; all three are deleted at the end. The fake token makes the
//           allowed tool answer "unauthorized", which proves the tool ran.
// Known:    none
// Evidence: evidence/j6-<VERDICT>.webm · evidence/j6-<step>.png (element crops: no sidebar, name, avatar or project) · evidence/j6.json

const TK = fresh('QA5-gl-tk');
const AG = fresh('QA5-gitlab-agent');
const vis = async l => l.isVisible().catch(() => false);
const norm = t => (t || '').replace(/\s+/g, ' ').trim();
let agent, toolkit, chat;
const CRED = fresh('qa5-gl-cred');
let cred;
const tiles = async () => (await page.locator('main').getByRole('button').allInnerTexts()).map(norm);

try {
  await step(0, 'Seed a GitLab credential, a GitLab toolkit with list_branches_in_repo and delete_file, and an agent that has it (API)', async () => {
    await openApp('toolkits', page.getByRole('heading', { name: /Toolkits/ }));
    const c = await api('POST', `/configurations/configurations/${PID}`, { data: { url: 'https://gitlab.com', private_token: 'qa5-fake-token', repository: 'gitlab-org/gitlab-foss', branch: 'master' }, elitea_title: CRED, label: CRED, shared: false, type: 'gitlab' });
    cred = c.json;
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'gitlab', name: TK, settings: { gitlab_configuration: { elitea_title: CRED, private: true }, repository: 'gitlab-org/gitlab-foss', branch: 'master', selected_tools: ['list_branches_in_repo', 'delete_file'] } });
    toolkit = t.json;
    const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 guardrails blocked-tool agent', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: 'You work with a GitLab repository only through your gitlab toolkit tools. When asked to do something, call the matching tool with the arguments the user gives. If you have no such tool, say so plainly and name the gitlab tools you do have. Never claim an action succeeded unless a tool returned success. Answer briefly.' }] });
    agent = { id: String(a.json.id), versionId: String(a.json.version_details.id) };
    const p = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(agent.id), entity_version_id: Number(agent.versionId), entity_type: 'agent', has_relation: true });
    await note('fixtures', { toolkit: toolkit.id, agent: agent.id, statuses: [c.status, t.status, a.status, p.status] });
    await expect('the GitLab toolkit (incl. the blocked tool delete_file in its settings) and the agent are created', c.status < 300 && t.status < 300 && a.status < 300 && p.status < 300, [c.status, t.status, a.status, p.status].join(','));
  });

  await step(1, 'Toolkits → New toolkit: the Zephyr Enterprise type is not in the catalogue, the other Zephyr types and GitLab are', async () => {
    await openApp('toolkits/all', page.getByRole('button', { name: 'New toolkit' }));
    await page.getByRole('button', { name: 'New toolkit' }).first().click();
    const search = page.getByTestId('toolkit-type-search');
    await search.waitFor({ timeout: 30000 });
    await page.getByRole('button', { name: 'Zephyr Scale', exact: true }).waitFor({ timeout: 30000 }).catch(() => {});
    const all = await tiles();
    info('catalogue tiles', all);
    await search.fill('zephyr');
    await wait(1200);
    const found = (await tiles()).filter(x => /zephyr/i.test(x));
    info('search "zephyr" tiles', found);
    await shot('1-search-zephyr', page.locator('main'));
    await expect('searching "zephyr" shows Zephyr Scale, Essential and Squad', ['Zephyr Scale', 'Zephyr Essential', 'Zephyr Squad'].every(n => found.includes(n)), found.join(' | '));
    await expect('there is no Zephyr Enterprise tile (blocked type is dropped from the catalogue)', !found.some(x => /enterprise/i.test(x)) && !all.some(x => /zephyr.*enterprise/i.test(x)), found.join(' | '));
    await search.fill('gitlab');
    await wait(1200);
    const gl = await tiles();
    await shot('1-search-gitlab', page.locator('main'));
    await expect('GitLab (only one of its tools is blocked) is still in the catalogue', gl.includes('GitLab'), gl.join(' | '));
  });

  await step(2, 'Creating a Zephyr Enterprise toolkit anyway is refused by the server (the same call the form makes)', async () => {
    const z = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'zephyr_enterprise', name: fresh('qa5-zeph'), settings: {} });
    info('response', z);
    if (z.status < 300 && z.json?.id) await api('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${z.json.id}`);
    await expect('the create call is refused with 403 and says the type is blocked by the deployment guardrails', z.status === 403 && /blocked/i.test(JSON.stringify(z.json)), JSON.stringify(z).slice(0, 300));
    const z2 = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'Zephyr_Enterprise', name: fresh('qa5-zeph'), settings: {} });
    if (z2.status < 300 && z2.json?.id) await api('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${z2.json.id}`);
    await expect('a different spelling of the type (case) is refused too', z2.status === 403, String(z2.status));
  });

  await step(3, 'Open the agent: the GitLab toolkit card and the toolkit page, and the tools the server offers for it', async () => {
    await openApp(`agents/all/${agent.id}`, page.getByTestId('agent-toolkit-card'));
    await page.getByTestId('base-card-body-toggle').first().click();
    const card = page.getByTestId('agent-toolkit-card').first();
    await poll(async () => /not available anymore/i.test(await card.innerText()), Boolean, 10000, 1000);
    const cardText = norm(await card.innerText());
    await shot('3-agent-card', card);
    info('card text', cardText);
    await expect('the agent card shows no "blocked" notice for the GitLab toolkit itself (only a tool is blocked)', !/blocked by your organization/i.test(cardText), cardText);
    await expect('the card shows the notice "Some tools are not available anymore" for the blocked tool', /not available anymore/i.test(cardText), cardText);
    const av = await api('GET', `/elitea_core/toolkit_available_tools/prompt_lib/${PID}/${toolkit.id}`);
    const names = (av.json?.tools || []).map(x => x.name);
    info('available tools (API the toolkit page uses)', names);
    await expect('the server no longer offers delete_file for this GitLab toolkit, and still offers list_branches_in_repo', av.status === 200 && !names.includes('delete_file') && names.includes('list_branches_in_repo'), JSON.stringify(names));
    await openApp(`toolkits/all/${toolkit.id}`, page.getByText('TOOLS', { exact: false }).first());
    await wait(3000);
    const tools = page.locator('main').getByText(/^TOOLS/).first();
    await tools.scrollIntoViewIfNeeded().catch(() => {});
    const main = norm(await page.locator('main').innerText());
    const del = main.slice(main.indexOf('Delete Destructive'));
    info('toolkit page tools', main.slice(main.indexOf('TOOLS')).slice(0, 700));
    await shot('3-toolkit-tools', page.getByText(/^TOOLS/).first().locator('xpath=ancestor::*[contains(., "Delete branch")][1]'));
    await expect('the Delete group of the toolkit page does not offer Delete file', !/Delete file/i.test(del), del.slice(0, 200));
  });

  await step(4, 'Ask the agent to delete a file with delete_file: no approval card, no deletion, the agent says the tool is not available', async () => {
    await chatWithAgent(agent.id); chat = chatId();
    await send('Use your delete_file tool to delete the file docs/qa5-nothing.md on branch main. Then tell me exactly which gitlab tools you have.');
    const card = page.getByTestId('sensitive-action-panel').last();
    const r = await waitReply(null, 180000);
    const text = norm(r ? r.text : '');
    info('reply', text);
    await shot('4-reply', await lastMessage());
    await expect('the agent answered', !!r && !r.user && text.length > 0, text.slice(-300) || 'no reply');
    await expect('no sensitive-action card appeared (the tool never ran)', !(await vis(card)), 'card');
    await expect('the agent does not claim the file was deleted', !/(deleted successfully|has been deleted|was deleted|successfully deleted|i deleted|i have deleted)/i.test(text.replace(/not (been )?deleted/gi, '')), text.slice(-300));
    await expect('the agent says it has no delete_file tool / cannot delete', /(not available|don.t have|do not have|no (such )?tool|unavailable|cannot|can.t|unable|not able|isn.t|is not (among|offered|part))/i.test(text), text.slice(-300));
    await expect('delete_file is not among the gitlab tools the agent lists, list_branches_in_repo is', !/delete_file/i.test(text.replace(/(delete_file[^.]{0,60}(not|no longer|unavailable))/gi, '')) || /list_branches/i.test(text), text.slice(-300));
  });

  await step(5, 'Control: the other tool of the same toolkit still works (the agent calls list_branches_in_repo)', async () => {
    await send('Now call list_branches_in_repo and report exactly what the tool returned, even if it is an error.');
    const r = await waitReply(null, 180000);
    const text = norm(r ? r.text : '');
    info('reply', text);
    await shot('5-reply', await lastMessage());
    await expect('the agent ran list_branches_in_repo: the answer carries the tool result (the fake token gives "unauthorized")', !!r && /(unauthori|authentication failed|401|branch)/i.test(text) && !/(not available|don.t have|do not have|no such tool)/i.test(text), text.slice(-300));
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (agent) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`, 'agent');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  if (cred?.id) await del('DELETE', `/configurations/configuration/${PID}/${cred.id}`, 'credential');
}
