// SPEC ctrl-d3-short-desc — evidence for J6 D3: a skill whose description is under 50 characters saves fine in the
// editor, but Publish refuses it with "Description is too short (min 50 chars)". Nothing gets published.
// Repro:    ./run.sh ctrl-d3-short-desc     (other env: RUN_BASE=… RUN_PID=… RUN_SESSION=…)
// Fixtures: step 0 (API) skill qa5-shortdesc-<run>, description "Reviews code." (13 chars); cleanup deletes it.

const DESC = 'Reviews code.';
let skill;
try {
  await step(0, 'Seed a skill with a 13-character description (API)', async () => {
    skill = await skillFixture(fresh('qa5-shortdesc'), DESC,
      '## Code review\nWhen the user gives you code, review it and list concrete issues with a fix for each one.');
  });
  await step(1, 'The editor accepts the short description', async () => {
    await openApp(`skills/all/${skill.id}`, page.getByTestId('skill-description-input'));
    const v = await page.getByTestId('skill-description-input').inputValue();
    await shot('1-editor', page.locator('main'));
    await expect('the Description field shows the saved text', v === DESC, v);
    // Expected: the editor says before Publish that publishing needs ≥ 50 characters (it shows only "N characters left").
    await expect('the editor tells the 50-character minimum for publishing', await waitText(/min(imum)?\s*50|at least 50/i, 2000),
      'no hint; only "characters left"', { defect: 'D3' });
  });
  await step(2, 'Publish it', async () => {
    await page.getByRole('button', { name: 'Publish', exact: true }).click();
    const m = page.getByTestId('skill-publish-modal'); await m.waitFor({ timeout: 15000 });
    await m.getByLabel('Published version name').fill(fresh('qa5-pub'));
    await m.getByRole('combobox').first().click(); await page.getByRole('option', { name: 'Quality Assurance' }).click();
    await m.getByTestId('skill-publish-release-notes').locator('textarea').first().fill(`QA5 parity round ${RUN}`);
    await m.getByRole('button', { name: 'Continue' }).click();
    const found = await poll(async () => /too short/i.test(await m.innerText().catch(() => '')), Boolean, 90000).catch(() => false);
    // The refusal is rendered at the bottom of the dialog body: bring it into view before the screenshot.
    const err = m.getByText(/too short/i).first();
    await err.scrollIntoViewIfNeeded().catch(() => {});
    await wait(500);
    await shot('2-refused', m);
    const txt = (await m.innerText().catch(() => '')).replace(/\s+/g, ' ');
    const at = txt.search(/too short/i);
    info('refusal', at < 0 ? 'none' : txt.slice(Math.max(0, at - 200), at + 200));
    await expect('publish says why it is refused (description too short, min 50)', found && /min 50/i.test(txt), txt.slice(-250));
    await expect('the Publish button is not offered', !(await m.getByRole('button', { name: 'Publish', exact: true }).isEnabled().catch(() => false)), 'Publish enabled');
    await page.keyboard.press('Escape');
  });
} finally {
  if (skill) { try { const r = await api('DELETE', `/elitea_core/skill/prompt_lib/${PID}/${skill.id}`); await note('cleanup', { what: 'skill', status: r.status }); } catch (e) { info('cleanup failed skill', String(e.message).slice(0, 100)); } }
}
