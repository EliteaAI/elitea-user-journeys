// UJ-ARTIFACT-003 — Organise and take files out · journey doc journeys/artifact/UJ-ARTIFACT-003-organise-export.md · run: ./run.sh UJ-ARTIFACT-003
// SPEC j3-organise-export — Organise and take files out (pin, folders, rename, ZIP download, delete)
// Journey:  JOURNEYS.md J3 (UJ-ARTIFACT-003) · feature artifacts · written 2026-12-02 by dzianisslava
// Repro:    ./run.sh 3            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 3
//           Nothing in this spec is tied to one user, project or machine: URL, project id and browser session come from
//           round.env or RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and
//           deleted at the end. The session must be logged in (./envcheck.sh) as a user who may create things in that project.
// Needs:    as J1; bucket pinning needs no extra permission. The spec only looks at its own qa5-* buckets, other buckets may exist
// Fixtures: step 0 seeds two buckets (qa5-org-<run> with 3 files incl. docs/sub/, qa5-pin-<run>) over the API; both deleted at the end
// Known:    none
// Evidence: evidence/j3-<VERDICT>.webm · evidence/j3-<step>.png · evidence/j3.json

const A = fresh('qa5-org');
const B = fresh('qa5-pin');
const vis = async l => l.isVisible().catch(() => false);
const cell = n => page.getByRole('cell', { name: n, exact: true });
const dlgConfirm = async re => { const d = page.getByRole('dialog').first(); await d.waitFor({ timeout: 10000 }); await d.getByRole('button', { name: re }).first().click(); await wait(1200); };
const order = () => page.getByRole('button', { name: /^Edit qa5-/ }).evaluateAll(e => e.map(x => x.getAttribute('aria-label').replace(/^Edit /, '')));

async function seed(bucket, files) {
  return page.evaluate(async ([pid, b, files]) => {
    await fetch(`/api/v2/artifacts/buckets/${pid}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: b }) });
    const out = [];
    for (const [n, t] of files) {
      const f = new FormData(); f.append('file', new Blob([t], { type: 'text/plain' }), n);
      out.push((await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f })).status);
    }
    return out;
  }, [PID, bucket, files]);
}

try {
  await step(0, 'Seed two buckets (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const a = await seed(A, [['qa5-a.txt', `Ref: ART-${RUN}`], ['qa5-c.txt', `Ref: ART-${RUN} c`], ['docs/sub/qa5-s.txt', `Ref: ART-${RUN} s`]]);
    const b = await seed(B, [['qa5-x.txt', `Ref: ART-${RUN} x`]]);
    await note('fixtures', { A, B, uploads: [...a, ...b] });
    await openApp(`artifacts?bucket=${A}`, cell('qa5-a.txt'));
    await expect('both buckets are listed in the sidebar', (await order()).includes(A) && (await order()).includes(B), (await order()).join(', '));
  });

  await step(1, 'Pin the second bucket', async () => {
    const before = await order();
    await page.getByRole('button', { name: `Pin ${B}` }).click();
    await expect('the bucket moves to the top of the list', await poll(async () => (await order())[0] === B, Boolean, 10000).catch(() => false), (await order()).join(', '));
    await expect('its pin button now offers Unpin', await vis(page.getByRole('button', { name: `Unpin ${B}` })), `Unpin ${B}`);
    info('order before', before.join(', '));
    await shot('1-pinned', page.locator('body'));
  });

  await step(2, 'Reload: the pin survives', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    await expect('the pinned bucket is still first', await poll(async () => (await order())[0] === B, Boolean, 15000).catch(() => false), (await order()).join(', '));
    await expect('and still offers Unpin', await vis(page.getByRole('button', { name: `Unpin ${B}` })), `Unpin ${B}`);
  });

  await step(3, 'Navigate into docs/sub and back through the breadcrumb, then switch buckets', async () => {
    await openApp(`artifacts?bucket=${A}`, cell('qa5-a.txt'));
    await expect('the bucket root lists docs, qa5-a.txt and qa5-c.txt', (await vis(cell('docs'))) && (await vis(cell('qa5-a.txt'))) && (await vis(cell('qa5-c.txt'))), 'docs, qa5-a.txt, qa5-c.txt');
    await cell('docs').click(); await cell('sub').waitFor({ timeout: 10000 }).catch(() => {});
    await cell('sub').click(); await cell('qa5-s.txt').waitFor({ timeout: 10000 }).catch(() => {});
    await shot('3-sub', page.locator('main'));
    await expect('docs/sub shows qa5-s.txt', await vis(cell('qa5-s.txt')), 'qa5-s.txt');
    await expect('the address contains the bucket and the folder', page.url().includes(`bucket=${A}`) && /folder=docs/.test(decodeURIComponent(page.url())), page.url());
    const crumb = page.getByRole('button', { name: A, exact: true }).or(page.getByRole('link', { name: A, exact: true })).first();
    await expect('the bucket name is a link in the header', await vis(crumb), A);
    await crumb.click(); await wait(1500);
    await shot('3-root', page.locator('main'));
    await expect('a click on the bucket name returns to the root (docs and qa5-a.txt listed)', (await vis(cell('docs'))) && (await vis(cell('qa5-a.txt'))), 'root rows');
    await expect('the address has no folder any more', !/folder=/.test(decodeURIComponent(page.url())), page.url());
    await page.getByText(B, { exact: true }).first().click(); await wait(1500);
    await shot('3-switch', page.locator('main'));
    await expect('the other bucket shows its file', await vis(cell('qa5-x.txt')), 'qa5-x.txt');
    await expect('the address names the other bucket', page.url().includes(`bucket=${B}`), page.url());
    await page.getByText(A, { exact: true }).first().click(); await wait(1500);
    await expect('back on the first bucket its files are shown again', await vis(cell('qa5-a.txt')), 'qa5-a.txt');
  });

  await step(4, 'Rename a file: a taken name is refused, a free name works', async () => {
    await openApp(`artifacts?bucket=${A}`, cell('qa5-a.txt'));
    await page.getByRole('button', { name: 'Rename qa5-a.txt' }).click();
    const d = page.getByRole('dialog').first();
    const input = d.getByRole('textbox').first();
    await input.waitFor({ timeout: 10000 });
    await expect('the dialog is prefilled with the base name (extension kept apart)', (await input.inputValue()) === 'qa5-a', await input.inputValue());
    await input.fill('qa5-c');
    await d.getByRole('button', { name: 'Rename', exact: true }).click(); await wait(1500);
    await shot('4-taken', page.locator('body'));
    await expect('a taken name is refused with a message', await waitText(/already exists|already taken|in use/i, 8000), 'already exists');
    await expect('qa5-a.txt is untouched (still in the table behind the dialog)', await vis(page.getByText('qa5-a.txt', { exact: true }).first()), 'qa5-a.txt');
    await input.fill('qa5-b');
    await d.getByRole('button', { name: 'Rename', exact: true }).click(); await wait(2000);
    await expect('the file shows its new name', await vis(cell('qa5-b.txt')), 'qa5-b.txt');
    await expect('the old name is gone', !(await vis(cell('qa5-a.txt'))), 'qa5-a.txt');
  });

  await step(5, 'Download two files as a ZIP', async () => {
    await page.getByRole('checkbox', { name: 'Select qa5-b.txt' }).check();
    await page.getByRole('checkbox', { name: 'Select qa5-c.txt' }).check();
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), page.getByRole('button', { name: 'Download selected' }).click()]);
    const name = dl.suggestedFilename();
    await shot('5-zip', page.locator('body'));
    await expect('the browser receives a .zip', /\.zip$/i.test(name), name);
    await page.getByRole('checkbox', { name: 'Select qa5-b.txt' }).uncheck().catch(() => {});
    await page.getByRole('checkbox', { name: 'Select qa5-c.txt' }).uncheck().catch(() => {});
  });

  await step(6, 'Delete a file, then the docs folder', async () => {
    await page.getByRole('button', { name: 'Delete qa5-c.txt' }).click();
    await shot('6-confirm', page.locator('body'));
    await dlgConfirm(/^(Delete|Confirm|Yes)$/);
    await expect('qa5-c.txt is gone', !(await vis(cell('qa5-c.txt'))), 'qa5-c.txt');
    await expect('qa5-b.txt is still there', await vis(cell('qa5-b.txt')), 'qa5-b.txt');
    await page.getByRole('checkbox', { name: 'Select docs' }).check();
    await page.getByRole('button', { name: 'Delete selected' }).click();
    await dlgConfirm(/^(Delete|Confirm|Yes)$/);
    await expect('the docs folder is gone', !(await vis(cell('docs'))), 'docs');
    await shot('6-after', page.locator('main'));
  });

} finally {
  for (const b of [A, B]) { try { const r = await api('DELETE', `/artifacts/buckets/${PID}/${b}`); await note('cleanup', { bucket: b, status: r.status }); } catch (e) { info('cleanup failed', String(e.message).slice(0, 120)); } }
}
