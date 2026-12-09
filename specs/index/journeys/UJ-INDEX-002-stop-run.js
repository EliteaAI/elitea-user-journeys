// UJ-INDEX-002 — Watch progress and stop a run · journey doc journeys/index/UJ-INDEX-002-stop-run.md · run: ./run.sh UJ-INDEX-002
// SPEC j2-stop-run — Watch progress and stop a run
// Journey:  JOURNEYS.md J2 (UJ-INDEX-002) · feature indexes · written 2026-12-09 by Sshchornyi
// Repro:    ./run.sh 2            (from the round folder; ./envcheck.sh first)
// Needs:    project with embedding model text-embedding-3-small and PgVector
// Fixtures: step 0 over the API: bucket qa5-big-<stamp> with 240 files, artifact toolkit with index tools
// Known:    none
// Evidence: evidence/j2-<VERDICT>.webm · evidence/j2-<step>.png · evidence/j2.json

const BUCKET = fresh('qa5-big');
const IDX = fresh('qa5-j2b').slice(0, 32);
let tk;
async function uploadMany(n) {
  return page.evaluate(async ([p, b, n]) => {
    let ok = 0;
    const one = async (i) => {
      const fd = new FormData();
      fd.append('file', new Blob([`# QA5 bulk ${i}\nRef: IDX-2${i}\n` + 'Lorem ipsum dolor sit amet. '.repeat(200)], { type: 'text/plain' }), `qa5-bulk-${i}.txt`);
      const r = await fetch(`/api/v2/artifacts/objects/${p}/${b}?overwrite=true`, { method: 'POST', body: fd });
      if (r.status < 300) ok++;
    };
    for (let s = 0; s < n; s += 12) await Promise.all(Array.from({ length: Math.min(12, n - s) }, (_, k) => one(s + k)));
    return ok;
  }, [PID, BUCKET, n]);
}

await step(0, 'Seed 240 files (API)', async () => {
  await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
  const ok = await uploadMany(240);
  info('uploaded', ok);
  await expect('240 files uploaded', ok === 240, `${ok}`);
  tk = await fixture('toolkit', { create: `/elitea_core/tools/prompt_lib/${PID}`,
    body: { name: fresh('QA5-idx-tk'), type: 'artifact', description: '',
      settings: { bucket: BUCKET, embedding_model: 'text-embedding-3-small', selected_tools: ['index_data', 'search_index', 'stepback_search_index', 'stepback_summary_index'] } } });
  await note('fixtures', fixtures, 1500);
});

await step(1, 'Start index', async () => {
  await openApp(`toolkits/all/${tk.id}`, page.getByRole('tab', { name: 'Indexes' }));
  await page.getByRole('tab', { name: 'Indexes' }).click();
  await page.getByRole('button', { name: 'Add index' }).click();
  await page.getByRole('textbox', { name: 'Index Name' }).fill(IDX);
  await page.getByRole('button', { name: 'Index', exact: true }).click();
  const stop = page.getByRole('button', { name: /stop/i }).first();
  await stop.waitFor({ timeout: 45000 }).catch(() => {});
  const txt = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
  info('body', txt.slice(0, 600));
  await expect('in-progress status shown', /indexing|in progress|running|started/i.test(txt), txt.slice(0, 400));
  await expect('Stop control visible while running', await stop.isVisible().catch(() => false), 'Stop button');
});

await step(2, 'Click Stop', async () => {
  const stop = page.getByRole('button', { name: /stop/i }).first();
  await stop.click();
  const ok = await waitText(/stopped|cancel/i, 60000);
  const txt = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
  await expect('status Stopped/Cancelled shown', ok, txt.slice(0, 500));
  await expect('Reindex available', await page.getByRole('button', { name: /reindex/i }).first().isVisible().catch(() => false), txt.slice(0, 300));
});
