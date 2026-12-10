// CONTROL ctrl-d1-md-import — is D1 (ZIP import refused) a missing feature of the deployed build, or a broken Import?
// Journey:  JOURNEYS.md J10 (UJ-SKILL-010) control · written 2026-12-09 by maryna-apanasik
// Repro:    ./run.sh ctrl-d1-md-import
// Needs:    nothing. Fixtures: none (the .md import dialog is cancelled; nothing is created).
// (a) the same Import control with a .md skill file → the Import skill dialog opens (Import itself works);
// (b) root-cause data, not a verdict: the files API of an existing skill answers like an unknown route.

const NAME = fresh('qa5-ctrl-md');

await step(0, 'Import a .md skill with the same Import button', async () => {
  await openApp('skills/all', page.getByRole('heading', { name: 'Skills' }));
  const importBtn = page.getByRole('button', { name: 'Import', exact: true });
  if (!(await importBtn.isVisible().catch(() => false))) { await page.getByRole('button', { name: 'Show side panel' }).click(); await importBtn.waitFor({ timeout: 10000 }); }
  const md = `---\nname: ${NAME}\ndescription: Control file for UJ-SKILL-010 D1.\n---\n# Control\n\nAnswer briefly.\n`;
  await page.locator('[data-testid="skill-import-input"], input[type="file"][accept*=".md"]').first()
    .setInputFiles({ name: `${NAME}.md`, mimeType: 'text/markdown', buffer: Buffer.from(md, 'utf8') });
  const dlg = page.getByRole('dialog');
  const opened = await dlg.first().waitFor({ timeout: 10000 }).then(() => true).catch(() => false);
  const text = opened ? await dlg.first().innerText() : '';
  await shot('0-md-dialog', opened ? dlg.first() : undefined);
  await expect('the .md file opens the import dialog with its name', opened && text.includes(NAME), text.slice(0, 200));
  if (opened) { await dlg.first().getByRole('button', { name: /^Cancel$/ }).click().catch(() => page.keyboard.press('Escape')); }
});

await step(1, 'Root-cause data: files API vs an unknown route', async () => {
  const s = ((await api('GET', `/elitea_core/skills/prompt_lib/${PID}?limit=1`)).json.items || [])[0];
  if (!s) return info('files API', 'no skill in the project to probe');
  const v = (s.versions || [])[0] || {};
  const files = await api('GET', `/elitea_core/skill_files/prompt_lib/${PID}/${s.id}/${v.id}`);
  const unknown = await api('GET', `/elitea_core/qa5_no_such_route/prompt_lib/${PID}/${s.id}/${v.id}`);
  info('GET skill_files (existing skill)', `${files.status} ${JSON.stringify(files.json).slice(0, 80)}`);
  info('GET an unknown route', `${unknown.status} ${JSON.stringify(unknown.json).slice(0, 80)}`);
});
