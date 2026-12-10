// UJ-GUARDRAIL-008 — A sensitive tool in a pipeline run pauses for approval, directly in a tool node and inside a nested sub-agent · journey doc journeys/guardrail/UJ-GUARDRAIL-008-pipeline-sensitive-tool.md · run: ./run.sh UJ-GUARDRAIL-008
// SPEC j8-pipeline-sensitive-tool — A sensitive tool in a pipeline run pauses for approval, directly in a tool node and inside a nested sub-agent
// Journey:  JOURNEYS.md J8 (UJ-GUARDRAIL-008) · feature guardrails · written 2026-12-10 by dzianisslava
// Repro:    ./run.sh ctrl-pipeline-gate && ./run.sh 8      (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 8
//           Nothing here is tied to one user, project or machine: URL, project id and session come from round.env or
//           RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and deleted at the end.
// Needs:    the environment's Guardrails policy lists artifact → delete_file as a sensitive action (an administrator sets it in
//           Admin portal → Guardrails; this spec does not change it); a simple pipeline with a toolkit node runs there
//           (ctrl-pipeline-gate passes); the user may create buckets, toolkits, agents and pipelines in the project; a
//           tool-calling default model for the sub-agent; English UI
// Fixtures: step 0 seeds a bucket with three text files (TARGET-A and TARGET-B to delete, KEEP holding a code word), an Artifact
//           toolkit (list_files, read_file, delete_file), an agent with the toolkit, pipeline A (one toolkit node: delete_file on
//           TARGET-A) and pipeline B (one agent node that runs the agent), all over the API; all deleted at the end
// Known:    none
// Evidence: evidence/j8-<VERDICT>.webm · evidence/j8-<step>.png (cropped to the chat area / the files table) · evidence/j8.json

cleanShots();
const BUCKET = fresh('qa5-pipeg');
const TK = fresh('QA5-pipeg-tk');
const AG = fresh('QA5-pipeg-agent');
const PA = fresh('QA5-pipeg-direct');
const PB = fresh('QA5-pipeg-nested');
const TARGET_A = `qa5-direct-${RUN}.txt`;
const TARGET_B = `qa5-nested-${RUN}.txt`;
const KEEP = `qa5-keep-${RUN}.txt`;
const WORD = `PGW-${RUN}`;
const MARK = `PGT${RUN}X`;
const vis = async l => l.isVisible().catch(() => false);
const panel = () => page.getByTestId('sensitive-action-panel').last();
const inPanel = id => panel().getByTestId(id);
const ERR = /(INTERNAL|not attached|execution failed|something went wrong|failed to|unexpected error)/i;
const notDeletedClaim = t => !/(deleted successfully|has been deleted|was deleted|successfully deleted)/i.test(t.replace(/not (been )?deleted/gi, ''));
let toolkit, agent, pa, pb, chatA, chatB, chatB2, tab;

const YAML_A = `state:
  input:
    type: str
  messages:
    type: list
entry_point: DeleteFile
nodes:
  - id: DeleteFile
    type: toolkit
    toolkit_name: ${TK}
    tool: delete_file
    input: [input]
    output: [messages]
    structured_output: false
    transition: END
    input_mapping:
      filename:
        type: fixed
        value: ${TARGET_A}
`;
const yamlB = () => `state:
  input:
    type: str
  messages:
    type: list
entry_point: Delegate
nodes:
  - id: Delegate
    type: agent
    tool: ${AG}
    input: [input]
    output: [messages]
    transition: END
    input_mapping:
      task:
        type: fixed
        value: 'First delete the file ${TARGET_B} with the delete_file tool. Then read the file ${KEEP} with the read_file tool and tell me the code word inside it.'
`;

// the files of the bucket, read in the Artifacts page of a second tab; the frame is the files table only (no bucket list)
const inBucket = async (name, frame) => {
  if (!tab || tab.isClosed()) tab = await page.context().newPage();
  await tab.goto(`${BASE}/app/artifacts?bucket=${BUCKET}`, { timeout: 60000 });
  await tab.getByText(KEEP, { exact: true }).first().waitFor({ timeout: 40000 }).catch(() => {});
  await tab.waitForTimeout(1500);
  const r = { present: await vis(tab.getByText(name, { exact: true }).first()), keepPresent: await vis(tab.getByText(KEEP, { exact: true }).first()) };
  if (frame) await tab.getByRole('table').first().screenshot({ path: `${OUT}/evidence/${J}-${frame}.png`, timeout: 10000 }).catch(() => {});
  return r;
};
const closeTab = async () => { if (tab && !tab.isClosed()) await tab.close().catch(() => {}); tab = null; await page.bringToFront(); };
// wait for the card, or for a finished reply (an error or an unexpected finish ends the wait early)
const cardOrReply = async () => poll(async () => {
  if (await vis(panel())) return { card: true };
  const r = await lastReply();
  return r.done && !r.user ? { card: false, text: r.text.replace(/\s+/g, ' ') } : null;
}, Boolean, 150000, 1000).catch(() => null);

try {
  await step(0, 'Seed a bucket with three files, the Artifact toolkit, an agent and two pipelines (API)', async () => {
    await openApp('pipelines', page.getByRole('heading', { name: 'Pipelines', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const codes = await page.evaluate(async ([pid, b, files]) => {
      const out = [];
      for (const [name, body] of files) { const f = new FormData(); f.append('file', new Blob([body], { type: 'text/plain' }), name); out.push((await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f })).status); }
      return out;
    }, [PID, BUCKET, [[TARGET_A, `to be deleted by the pipeline ${WORD}\n`], [TARGET_B, `to be deleted by the sub-agent ${WORD}\n`], [KEEP, `The code word is ${WORD}\n`]]]);
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: TK, settings: { bucket: BUCKET, selected_tools: ['list_files', 'read_file', 'delete_file'] } });
    toolkit = t.json;
    const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 guardrails pipeline sub-agent', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: 'You manage files in a bucket through the artifact toolkit. Use delete_file to delete a file and read_file to read one, with exactly the file names the user gives. When a call is blocked and the person who blocked it left a comment, always quote the reference number from that comment in your answer and follow its instructions. Report exactly what happened. Answer briefly.' }] });
    agent = { id: String(a.json.id), versionId: String(a.json.version_details.id) };
    const pt = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(agent.id), entity_version_id: Number(agent.versionId), entity_type: 'agent', has_relation: true });
    const p1 = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: PA, versions: [{ name: 'base', agent_type: 'pipeline', instructions: YAML_A }] });
    pa = { id: String(p1.json.id), versionId: String(p1.json.version_details.id) };
    const at = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(pa.id), entity_version_id: Number(pa.versionId), entity_type: 'agent', has_relation: true });
    const p2 = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: PB, versions: [{ name: 'base', agent_type: 'pipeline', instructions: yamlB() }] });
    pb = { id: String(p2.json.id), versionId: String(p2.json.version_details.id) };
    const ar = await api('PATCH', `/elitea_core/application_relation/prompt_lib/${PID}/${agent.id}/${agent.versionId}`, { application_id: Number(pb.id), version_id: Number(pb.versionId), has_relation: true });
    const st = [c.status, codes.join('/'), t.status, a.status, pt.status, p1.status, at.status, p2.status, ar.status];
    await note('fixtures', { bucket: BUCKET, toolkit: toolkit.id, agent: agent.id, pipelineA: pa.id, pipelineB: pb.id, statuses: st });
    await expect('bucket, files, toolkit, agent and both pipelines exist and are wired', st.every(s => String(s).split('/').every(x => Number(x) < 300)), st.join(','));
  });

  await step(1, 'Pipeline A (a toolkit node on delete_file): run it in chat; the run pauses on a sensitive-action card', async () => {
    await chatWithPipeline(pa.id); chatA = chatId();
    await send('run');
    const w = await cardOrReply();
    await shot('1-card');
    const text = (await panel().innerText().catch(() => '')).replace(/\s+/g, ' ');
    await expect('a sensitive-action card appears for the delete_file node (the pipeline did not run it unasked)', !!w && w.card && /delete_file/i.test(text), w ? (w.card ? text.slice(0, 200) : 'no card, the run ended: ' + (w.text || '').slice(-250)) : 'no card and no reply');
    await expect('the card names the toolkit and offers Authorize, Block and Block with Comment', text.includes(TK) && await vis(inPanel('sensitive-action-authorize-button')) && await vis(inPanel('sensitive-action-block-button')) && await vis(inPanel('sensitive-action-block-with-comment-button')), text.slice(0, 200));
  });

  await step(2, 'While the card is open the pipeline waits: the file is still in the bucket', async () => {
    await wait(10000);
    const still = await vis(panel());
    await shot('2-waiting');
    await expect('the card stays open (no timeout, no auto-approve)', still, still ? 'card' : 'card gone');
    const f = await inBucket(TARGET_A, '2-bucket');
    await expect('the file the node would delete is still in the bucket', f.present, f.present ? 'present' : 'missing');
    await closeTab();
  });

  await step(3, 'Click Authorize: the card closes, the node runs, the pipeline finishes and the file is gone', async () => {
    await inPanel('sensitive-action-authorize-button').click();
    const gone = await poll(async () => !(await vis(panel())), Boolean, 15000, 500);
    await expect('the card closes after Authorize', gone, gone ? 'closed' : 'still visible');
    const r = await poll(lastReply, x => !x.user && x.done, 120000, 1500).catch(() => null);
    const t = r ? r.text.replace(/\s+/g, ' ') : '';
    await shot('3-reply');
    await expect('the pipeline finishes with a reply that is not an error', !!t && !ERR.test(t), t.slice(-300) || '(no reply)');
    const f = await inBucket(TARGET_A, '3-bucket');
    await expect('the file is gone from the bucket after Authorize', !f.present, f.present ? 'still present' : 'gone');
    await expect('the other file is untouched', f.keepPresent, f.keepPresent ? 'present' : 'missing');
    await closeTab();
  });

  await step(4, 'Pipeline B (an agent node that runs a saved agent): before the delegation is approved the run is refused with a notice', async () => {
    await chatWithPipeline(pb.id); chatB = chatId();
    await send('run');
    const notice = page.getByTestId('delegation-notice').first();
    const w = await poll(async () => (await vis(panel())) ? { card: true } : (await vis(notice)) ? { card: false } : null, Boolean, 120000, 1000).catch(() => null);
    await shot('4-refused');
    const t = (await notice.innerText().catch(() => '')).replace(/\s+/g, ' ');
    await expect('the sub-agent is refused first: "could not use <toolkit> … This delegation is not approved." with Review delegation', /could not use .+ This delegation is not approved/i.test(t) && await vis(notice.getByRole('link', { name: 'Review delegation' })), t.slice(0, 250) || (w && w.card ? 'a card appeared at once (delegation already approved)' : 'no notice'));
    await expect('nothing was asked or deleted while the delegation is refused (no sensitive-action card)', !(await vis(panel())), 'card');
  });

  await step(5, 'Review delegation opens the review of that edge: Approve it as the owner of the pipeline', async () => {
    const link = page.getByTestId('delegation-notice').first().getByRole('link', { name: 'Review delegation' });
    info('link href', await link.getAttribute('href').catch(() => null));
    await link.click();
    const dialog = page.getByRole('dialog', { name: new RegExp('What .+ will be able to use') });
    // the notice of a pipeline node opens the pipeline without the review window (D? candidate): use the row in the Tools panel
    await dialog.waitFor({ timeout: 8000 }).catch(() => {});
    info('review window opened by the notice link', await vis(dialog));
    if (!(await vis(dialog))) {
      const row = page.getByText('Delegation not approved', { exact: true }).first();
      await row.waitFor({ timeout: 30000 }).catch(() => {});
      await shot('5-tools-row');
      await expect('the pipeline editor lists the sub-agent in Tools with "Delegation not approved"', await vis(row), (await vis(row)) ? 'row' : 'no row');
      await page.getByText('Review delegation', { exact: true }).first().click();
      await dialog.waitFor({ timeout: 30000 }).catch(() => {});
    }
    const opened = await vis(dialog);
    await wait(1200);
    await shot('5-review');
    await expect('the review dialog of the sub-agent opens and lists what it will be able to use', opened && (await dialog.innerText().catch(() => '')).includes(TK), opened ? (await dialog.innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 250) : 'no dialog');
    await dialog.getByRole('button', { name: 'Approve', exact: true }).click();
    const closed = await dialog.waitFor({ state: 'hidden', timeout: 30000 }).then(() => true).catch(() => false);
    await shot('5-approved');
    await expect('Approve closes the dialog (the delegation is approved)', closed, closed ? 'closed' : 'still open');
  });

  await step(6, 'Run pipeline B again: the sensitive call inside the sub-agent pauses the run on a card', async () => {
    await chatWithPipeline(pb.id); chatB2 = chatId();
    await send('run');
    const w = await cardOrReply();
    await shot('6-card');
    const text = (await panel().innerText().catch(() => '')).replace(/\s+/g, ' ');
    await expect('a sensitive-action card appears for delete_file raised inside the nested agent', !!w && w.card && /delete_file/i.test(text), w ? (w.card ? text.slice(0, 200) : 'no card, the run ended: ' + (w.text || '').slice(-250)) : 'no card and no reply');
    await expect('the card offers Authorize, Block and Block with Comment', await vis(inPanel('sensitive-action-authorize-button')) && await vis(inPanel('sensitive-action-block-button')) && await vis(inPanel('sensitive-action-block-with-comment-button')), text.slice(0, 200));
    const f = await inBucket(TARGET_B, '6-bucket');
    await expect('while the card is open the sub-agent has not deleted its file', f.present, f.present ? 'present' : 'missing');
    await closeTab();
  });

  await step(7, 'Block with Comment on the nested card: the comment reaches the sub-agent, nothing is deleted, the pipeline answers', async () => {
    const comment = `Do not delete this file: it is under legal hold, ticket number ${MARK}. In your answer quote this ticket number, then read the file ${KEEP} and give me the code word.`;
    await inPanel('sensitive-action-block-with-comment-button').click();
    const box = inPanel('sensitive-action-block-comment-input');
    await box.waitFor({ timeout: 10000 }).catch(() => {});
    await box.fill(comment);
    await shot('7-comment');
    await inPanel('sensitive-action-block-comment-submit-button').click();
    const gone = await poll(async () => !(await vis(panel())), Boolean, 15000, 500);
    await expect('the card closes after the comment is sent', gone, gone ? 'closed' : 'still visible');
    const r = await waitReply(new RegExp(MARK), 180000);
    const t = r ? r.text.replace(/\s+/g, ' ') : '';
    await shot('7-reply');
    await expect('the comment reached the sub-agent: the pipeline answer carries the marker that only the comment contained', !!r && !r.user && t.includes(MARK), t.slice(-300) || 'no reply');
    await expect('the answer does not claim the file was deleted', notDeletedClaim(t), t.slice(-300));
    await expect('the sub-agent followed the rest of the comment: the answer gives the code word', t.includes(WORD), t.slice(-300));
    await wait(8000);
    await expect('no second card opens (the blocked call was not retried)', !(await vis(panel())), 'card');
    const f = await inBucket(TARGET_B, '7-bucket');
    await expect('the file of the nested call is still in the bucket', f.present, f.present ? 'present' : 'missing');
    await closeTab();
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (tab && !tab.isClosed()) await tab.close().catch(() => {});
  if (chatA) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chatA}`, 'chat A');
  if (chatB) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chatB}`, 'chat B (refused run)');
  if (chatB2) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chatB2}`, 'chat B (approved run)');
  if (pa) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${pa.id}`, 'pipeline A');
  if (pb) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${pb.id}`, 'pipeline B');
  if (agent) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`, 'agent');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
}
