// CONTROL for D1 (UJ-PIPELINE-005): same project, same agents. The TOOLS "+ Agent" menu lists them, so the data exists and
// the node picker's empty list is specific to the node-panel picker (attachedOnly, ProjectAgentPicker.tsx:103).
page.on('dialog', d => d.accept().catch(() => {}));
const A = await api('GET', `/elitea_core/applications/prompt_lib/${PID}?limit=100&agents_type=classic`);
const P = await api('GET', `/elitea_core/applications/prompt_lib/${PID}?limit=100&agents_type=pipeline`);
const agent = (A.json?.rows || []).find(r => /^QA5-pj5-subagent-/.test(r.name));
await step(1, 'TOOLS "+ Agent" lists the project agents', async () => {
  const p = (P.json?.rows || []).find(r => /^QA5-pj5-parent-a-/.test(r.name));
  await openApp(`pipelines/all/${p.id}`, page.locator('.react-flow__node').first());
  await wait(1500);
  await page.getByRole('button', { name: 'Agent', exact: true }).first().click(); await wait(2500);
  const t = await page.locator('.MuiPopover-paper, [role="menu"], [role="listbox"]').last().innerText().catch(() => '');
  await shot('1-tools-agent-list');
  await expect('the TOOLS + Agent menu lists a project agent that the node picker does not', t.includes(agent.name), t);
});
