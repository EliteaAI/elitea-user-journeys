// SPEC ctrl-j2-finish — control for J2: the same 240-file index, left running with NO Stop
// Journey:  JOURNEYS.md J2 control · feature indexes · written 2026-12-10
// Repro:    ./run.sh ctrl-j2-finish
// Needs:    project with embedding model text-embedding-3-small and PgVector
// Fixtures: step 0 over the API: bucket with 240 files, artifact toolkit with index tools
// Known:    none
// Purpose:  if this run never leaves "In Progress" either, D1 is a stuck run, not a broken Stop.

const BUCKET = fresh('qa5-ctl');
const IDX = fresh('qa5-j2c').slice(0, 32);
let tk;

await step(0, 'Seed 240 files (API)', async () => {
  await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
  const ok = await page.evaluate(async ([p, b]) => {
    let ok = 0;
    const one = async (i) => {
      const fd = new FormData();
      fd.append('file', new Blob([`# QA5 ctl ${i}\nRef: IDX-4${i}\n` + 'Lorem ipsum dolor sit amet. '.repeat(200)], { type: 'text/plain' }), `qa5-ctl-${i}.txt`);
      const r = await fetch(`/api/v2/artifacts/objects/${p}/${b}?overwrite=true`, { method: 'POST', body: fd });
      if (r.status < 300) ok++;
    };
    for (let s = 0; s < 240; s += 12) await Promise.all(Array.from({ length: 12 }, (_, k) => one(s + k)));
    return ok;
  }, [PID, BUCKET]);
  await expect('240 files uploaded', ok === 240, `${ok}`);
  tk = await fixture('toolkit', { create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { name: fresh('QA5-idx-tk'), type: 'artifact', description: '',
      settings: { bucket: BUCKET, embedding_model: 'text-embedding-3-small', selected_tools: ['index_data', 'search_index', 'stepback_search_index', 'stepback_summary_index'] } } });
});

await step(1, 'Start index and leave it alone', async () => {
  await openApp(`toolkits/all/${tk.id}`, page.getByRole('tab', { name: 'Indexes' }));
  await page.getByRole('tab', { name: 'Indexes' }).click();
  await page.getByRole('button', { name: 'Add index' }).click();
  await page.getByRole('textbox', { name: 'Index Name' }).fill(IDX);
  await page.getByRole('button', { name: 'Index', exact: true }).click();
  await page.getByRole('button', { name: /^stop$/i }).first().waitFor({ timeout: 45000 });
  await expect('run started (In Progress + Stop)', true, 'Stop visible');
});

await step(2, 'Wait up to 4 min for the run to leave In Progress', async () => {
  const main = page.locator('main');
  const done = await poll(async () => !/In Progress/.test(await main.innerText()), x => x, 240000, 5000).catch(() => false);
  const txt = (await main.innerText()).replace(/\s+/g, ' ');
  await expect('run finished without Stop', !!done, txt.slice(0, 200));
});
