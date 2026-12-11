// ctrl-j16-save-version: does Save As Version 500 only with a `---` frontmatter block, or with any edited instructions?
page.on('dialog', d => d.accept().catch(() => {}));
const listUrl = `/elitea_core/applications/prompt_lib/${PID}?limit=100`;
const createUrl = `/elitea_core/applications/prompt_lib/${PID}`;
const instrEd = () => page.locator('.cm-content[aria-label="Instructions"]').first();
const FM = `---\nname: qa5-ctrl-meta\ndescription: QA5 probe\n---\n`;

async function saveAsVersion(label, text, vname) {
  const a = await fixture('agent', { list: listUrl, create: createUrl,
    body: { name: fresh('QA5-ctrl16'), description: 'QA5 ctrl for UJ-AGENT-016', type: 'agent', versions: [{ name: 'base', agent_type: 'openai', instructions: 'Control base. Ref: CTRL16' }] } });
  await openApp(`agents/all/${a.id}`, instrEd());
  await wait(2000);
  await instrEd().click(); await page.keyboard.press('ControlOrMeta+A'); await page.keyboard.insertText(text); await wait(500);
  const before = (await api('GET', `/elitea_core/application/prompt_lib/${PID}/${a.id}`)).json?.versions?.length;
  await page.getByText(/Save As Version/i).first().click(); await wait(1000);
  const dlg = page.locator('.MuiDialog-paper, [role=dialog]').filter({ hasText: 'Create version' }).last();
  await dlg.getByRole('textbox').first().fill(vname);
  await dlg.getByRole('button', { name: 'Save', exact: true }).click(); await wait(4000);
  const after = (await api('GET', `/elitea_core/application/prompt_lib/${PID}/${a.id}`)).json?.versions?.length;
  const open = await dlg.isVisible().catch(() => false);
  await shot(`ctrl-${label}`);
  await expect(`${label}: a new version was created (versions ${before} → ${after}), dialog closed`, after > before && !open, `before ${before}, after ${after}, dialog open ${open}`);
}
await saveAsVersion('plain', 'Control plain body. Ref: CTRL16-PLAIN', 'v-plain');
await saveAsVersion('frontmatter', FM + 'Control body with frontmatter. Ref: CTRL16-FM', 'v-fm');
