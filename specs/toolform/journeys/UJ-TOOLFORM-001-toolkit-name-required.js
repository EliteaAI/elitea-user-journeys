// UJ-TOOLFORM-001 — Create a toolkit: the form refuses a missing Toolkit Name · journey doc journeys/toolform/UJ-TOOLFORM-001-toolkit-name-required.md · run: ./run.sh UJ-TOOLFORM-001
// SPEC j1-toolkit-name-required — Create a toolkit: the form refuses a missing Toolkit Name and creates nothing
// Journey:  JOURNEYS.md J1 (UJ-TOOLFORM-001) · feature toolkit-forms · written 2026-12-15 by dzianisslava
// Repro:    ./run.sh 1            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 1
// Needs:    a saved GitHub configuration in the project, preselected in the New GitHub form (qa5-gh-public: a public
//           repo, no token). The spec never calls GitHub: it only fills the form.
// Fixtures: none seeded. The spec deletes every toolkit it creates, also a nameless one (name ""), in its finally block.
// Known:    D1 at step 3 and 4 — Save with an empty Toolkit Name creates a nameless toolkit (v1: "Field is required", nothing is created)
// Evidence: evidence/j1-<VERDICT>.webm · evidence/j1-<step>.png · evidence/j1.json

cleanShots();
const REPO = 'EliteaAI/elitea-testing-public';
const TK = fresh('qa5-tf');
const made = [];   // ids of toolkits this run may have created

var L = {   // var, not const: run.sh wraps the spec in try {}, and loc() (outside it) must see L
  addBtn: () => page.getByRole('button', { name: /^(\+ ?)?(New toolkit|Add)$/ }).first(),
  typeSearch: () => page.getByPlaceholder('Search toolkits'),
  githubTile: () => page.getByRole('button', { name: 'GitHub', exact: true }).first(),
  nameField: () => page.getByRole('textbox', { name: 'Toolkit Name' }),
  repoField: () => page.getByRole('textbox', { name: /Repository/ }),
  saveBtn: () => page.getByTestId('toolkit-save-button').or(page.getByTestId('page-toolbar').getByRole('button', { name: 'Save', exact: true })).first(),
  card: () => page.getByTestId('toolkit-card'),
  cardNamed: name => page.getByTestId('toolkit-card').filter({ hasText: name }).first(),
};
const mainText = async () => (await page.locator('main').innerText().catch(() => '')).replace(/\s+/g, ' ');
const listCount = async () => { await loc('card').first().waitFor({ timeout: 15000 }).catch(() => {}); return loc('card').count(); };
const openNewGithub = async () => {
  await loc('addBtn').click();
  await loc('typeSearch').waitFor({ timeout: 20000 });
  await loc('typeSearch').fill('GitHub');
  await loc('githubTile').click();
  await loc('nameField').waitFor({ timeout: 20000 });
};
let before;

try {
await step(0, 'Preconditions: a GitHub configuration exists (nothing is seeded)', async () => {
  info('names for this run', { toolkit: TK, repository: REPO });
});

await step(1, 'Toolkits & Indexes → New toolkit → GitHub: the form opens with an empty Toolkit Name', async () => {
  await openApp('toolkits/all', () => loc('addBtn').isVisible().catch(() => false));
  before = await listCount();
  info('toolkit cards before', before);
  await openNewGithub();
  await expect('Toolkit Name is empty', (await loc('nameField').inputValue()) === '', 'empty');
  await shot('1-form');
});

await step(2, 'Fill Repository and leave Toolkit Name empty', async () => {
  await loc('repoField').fill(REPO);
  await expect('Toolkit Name is still empty', (await loc('nameField').inputValue()) === '', 'empty');
  await shot('2-filled');
});

await step(3, 'Click Save: the form says Toolkit Name is required and stays open', async () => {
  await loc('saveBtn').click();
  await wait(2500);
  const t = await mainText();
  await shot('3-after-save');
  await expect('the form shows a "required" message for Toolkit Name', /\brequired\b/i.test(t), t.slice(0, 300), { defect: 'D1' });
  await expect('the page stays on the create form', page.url().includes('/create'), page.url().replace(BASE, ''), { defect: 'D1' });
  const m = page.url().match(/toolkits\/all\/(\d+)/);
  if (m) made.push(m[1]);
});

await step(4, 'Back to the list: no toolkit was created', async () => {
  await openApp('toolkits/all', () => loc('addBtn').isVisible().catch(() => false));
  const after = await listCount();
  await shot('4-list');
  await expect('the number of toolkit cards is unchanged', after === before, `before ${before} · after ${after}`, { defect: 'D1' });
});

await step(5, 'Control: with a name filled the same form creates the toolkit', async () => {
  await openNewGithub();
  await loc('nameField').fill(TK);
  await loc('repoField').fill(REPO);
  await loc('saveBtn').click();
  await poll(async () => /toolkits\/all\/\d+/.test(page.url()), Boolean, 20000, 500);
  const m = page.url().match(/toolkits\/all\/(\d+)/);
  if (m) made.push(m[1]);
  await wait(1000);
  await shot('5-created');
  await expect('the toolkit opens after Save', !!m, page.url().replace(BASE, ''));
  await expect('its page shows the name', (await loc('nameField').inputValue().catch(() => '')) === TK, TK);
});
} finally {
  // delete what this run created, and any nameless toolkit it left
  const list = await api('GET', `/elitea_core/tools/prompt_lib/${PID}?limit=100`);
  for (const r of (list.json?.rows || [])) {
    if (made.includes(String(r.id)) || (r.name || '') === '' || r.name === TK) {
      info('cleanup toolkit', { id: r.id, name: r.name, status: (await api('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${r.id}`)).status });
    }
  }
}
