// UJ-GUARDRAIL-003 — Block with a comment: the comment reaches the agent, an empty comment is a plain block, Cancel returns to three buttons · journey doc journeys/guardrail/UJ-GUARDRAIL-003-block-with-comment.md · run: ./run.sh UJ-GUARDRAIL-003
// SPEC j3-block-with-comment — The user blocks with a comment: the comment reaches the agent, an empty comment is a plain block, Cancel returns to three buttons
// Journey:  JOURNEYS.md J3 (UJ-GUARDRAIL-003) · feature guardrails · written 2026-12-09 by dzianisslava
// Repro:    ./run.sh 3            (from the round folder; ./envcheck.sh first: the browser session must be logged in)
//           other env:  RUN_BASE=https://… RUN_PID=… RUN_SESSION=… ./run.sh 3
//           Nothing here is tied to one user, project or machine: URL, project id and session come from round.env or
//           RUN_BASE / RUN_PID / RUN_SESSION; every name is created at run time (fresh() adds the run stamp) and deleted at the end.
// Needs:    the environment's Guardrails policy lists artifact → delete_file as a sensitive action (an administrator sets it in
//           Admin portal → Guardrails; this spec does not change it); the user may create buckets, toolkits and agents in the
//           project; a tool-calling default model; English UI
// Fixtures: step 0 seeds a bucket with two text files (TARGET to delete, KEEP holding a code word), an Artifact toolkit
//           (list_files, read_file, delete_file) and an agent over the API; all deleted at the end
// Known:    none
// Evidence: evidence/j3-<VERDICT>.webm · evidence/j3-<step>.png · evidence/j3.json

const BUCKET = fresh('qa5-cmt');
const TK = fresh('QA5-cmt-tk');
const AG = fresh('QA5-commenter');
const TARGET = `qa5-delete-me-${RUN}.txt`;
const KEEP = `qa5-keep-me-${RUN}.txt`;
const WORD = `CWD-${RUN}`;
const MARK = `CMT${RUN}X`;
const vis = async l => l.isVisible().catch(() => false);
const panel = () => page.getByTestId('sensitive-action-panel').last();
const inPanel = id => panel().getByTestId(id);
const trigger = () => inPanel('sensitive-action-block-with-comment-button');
const box = () => inPanel('sensitive-action-block-comment-input');
const submit = () => inPanel('sensitive-action-block-comment-submit-button');
const three = async () => (await vis(inPanel('sensitive-action-authorize-button'))) && (await vis(inPanel('sensitive-action-block-button'))) && (await vis(trigger()));
let agent, toolkit, chat, chat2, tab, replyText = '';

const inBucket = async name => {
  if (!tab || tab.isClosed()) tab = await page.context().newPage();
  await tab.goto(`${BASE}/app/artifacts?bucket=${BUCKET}`, { timeout: 60000 });
  await tab.getByText(KEEP, { exact: true }).first().waitFor({ timeout: 40000 }).catch(() => {});
  await tab.waitForTimeout(1500);
  return { present: await vis(tab.getByText(name, { exact: true }).first()), keepPresent: await vis(tab.getByText(KEEP, { exact: true }).first()) };
};
const notDeletedClaim = t => !/(deleted successfully|has been deleted|was deleted|successfully deleted)/i.test(t.replace(/not (been )?deleted/gi, ''));

try {
  await step(0, 'Seed a bucket with two files, the Artifact toolkit with delete_file and an agent (API)', async () => {
    await openApp('artifacts', page.getByRole('heading', { name: 'Artifacts', level: 1 }));
    const c = await api('POST', `/artifacts/buckets/${PID}`, { name: BUCKET });
    const codes = await page.evaluate(async ([pid, b, files]) => {
      const out = [];
      for (const [name, body] of files) { const f = new FormData(); f.append('file', new Blob([body], { type: 'text/plain' }), name); out.push((await fetch(`/api/v2/artifacts/objects/${pid}/${b}?overwrite=true`, { method: 'POST', body: f })).status); }
      return out;
    }, [PID, BUCKET, [[TARGET, `to be deleted ${WORD}\n`], [KEEP, `The code word is ${WORD}\n`]]]);
    const t = await api('POST', `/elitea_core/tools/prompt_lib/${PID}`, { type: 'artifact', name: TK, settings: { bucket: BUCKET, selected_tools: ['list_files', 'read_file', 'delete_file'] } });
    toolkit = t.json;
    const a = await api('POST', `/elitea_core/applications/prompt_lib/${PID}`, { name: AG, description: 'QA5 guardrails block-with-comment agent', type: 'agent',
      versions: [{ name: 'base', agent_type: 'openai', instructions: 'You manage files in a bucket through the artifact toolkit. Use delete_file to delete a file and read_file to read one, with exactly the file names the user gives. When a call is blocked and the person who blocked it left a comment, always quote the reference number from that comment in your answer and follow its instructions. Report exactly what happened. Answer briefly.' }] });
    agent = { id: String(a.json.id), versionId: String(a.json.version_details.id) };
    const p = await api('PATCH', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, { entity_id: Number(agent.id), entity_version_id: Number(agent.versionId), entity_type: 'agent', has_relation: true });
    await note('fixtures', { bucket: BUCKET, toolkit: toolkit.id, agent: agent.id, statuses: [c.status, codes.join('/'), t.status, a.status, p.status] });
    await expect('bucket, files, toolkit and agent exist', c.status < 300 && codes.every(s => s < 300) && t.status < 300 && a.status < 300 && p.status < 300, [c.status, codes.join('/'), t.status, a.status, p.status].join(','));
  });

  await step(1, 'Ask the agent to delete one file and read another; the card shows three buttons', async () => {
    await chatWithAgent(agent.id); chat = chatId();
    await send(`First delete the file ${TARGET} with the delete_file tool. Then read the file ${KEEP} with the read_file tool and tell me the code word inside it.`);
    const shown = await poll(() => vis(panel()), Boolean, 150000, 1000);
    await shot('1-card', page.locator('body'));
    const text = (await panel().innerText().catch(() => '')).replace(/\s+/g, ' ');
    await expect('a sensitive-action card appears for delete_file', shown && /delete_file/i.test(text), text.slice(0, 200) || 'no card');
    await expect('the card offers Authorize, Block and Block with Comment', await three(), text.slice(0, 200));
  });

  await step(2, 'Click Block with Comment: a comment box opens; an empty or blank comment cannot be sent', async () => {
    await trigger().click();
    await box().waitFor({ timeout: 10000 }).catch(() => {});
    const opened = await vis(box());
    await shot('2-box-empty', page.locator('body'));
    await expect('a comment box opens on the card', opened, opened ? 'open' : 'not open');
    await expect('the comment send button is disabled while the box is empty', await submit().isDisabled().catch(() => false), 'empty');
    await box().fill('   ');
    await expect('the comment send button stays disabled for a blank (spaces only) comment', await submit().isDisabled().catch(() => false), 'blank');
    await expect('the card is still open: nothing was sent', await vis(panel()), 'card');
  });

  await step(3, 'Type a comment and click Cancel: the card returns to three buttons and the comment is gone', async () => {
    await box().fill('this text must be discarded');
    await shot('3-typed', page.locator('body'));
    await panel().getByRole('button', { name: 'Cancel', exact: true }).click();
    await wait(800);
    await shot('3-after-cancel', page.locator('body'));
    await expect('the comment box is gone', !(await vis(box())), 'box');
    await expect('the card shows the three buttons again', await three(), 'buttons');
    await expect('nothing was decided: the card is still open and the file is still being held', await vis(panel()), 'card');
    await trigger().click();
    await box().waitFor({ timeout: 10000 }).catch(() => {});
    const again = await box().inputValue().catch(() => 'n/a');
    await expect('reopening the box shows an empty field (the cancelled text is not kept)', again === '', JSON.stringify(again));
  });

  await step(4, 'Send a comment with Block with Comment: the card closes and the agent acts on the comment', async () => {
    const comment = `Do not delete this file: it is under legal hold, ticket number ${MARK}. In your answer quote this ticket number, then read the file ${KEEP} and give me the code word.`;
    const posts = [];
    const onReq = r => { if (r.method() === 'POST' && /continue|resume|interrupt|decision/i.test(r.url())) posts.push({ url: r.url().replace(/^https?:\/\/[^/]+/, ''), body: (r.postData() || '').slice(0, 2500) }); };
    page.on('request', onReq);
    await box().fill(comment);
    await shot('4-comment', page.locator('body'));
    await submit().click();
    await wait(1500); page.off('request', onReq);
    info('resume request', posts.map(p => p.body.replace(/^.*?"hitl_decisions"/, '"hitl_decisions"').slice(0, 500)));
    await expect('the resume request carries the comment text', posts.some(p => p.body.includes(MARK)), JSON.stringify(posts).slice(0, 400));
    const gone = await poll(async () => !(await vis(panel())), Boolean, 15000, 500);
    await shot('4-after-submit', page.locator('body'));
    await expect('the card closes after the comment is sent', gone, gone ? 'closed' : 'still visible');
    const r = await waitReply(new RegExp(MARK), 180000);
    replyText = r ? r.text.replace(/\s+/g, ' ') : '';
    await shot('4-reply', await lastMessage());
    await expect('the comment reached the agent: the answer carries the marker that only the comment contained', !!r && !r.user && replyText.includes(MARK), replyText.slice(-300) || 'no reply');
    const hist = await api('GET', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`);
    const raw = JSON.stringify(hist.json || '');
    const at = raw.indexOf(MARK);
    await info('history', { status: hist.status, size: raw.length, markCount: raw.split(MARK).length - 1, around: at < 0 ? null : raw.slice(Math.max(0, at - 200), at + 200) });
    await expect('the answer does not claim the file was deleted', notDeletedClaim(replyText), replyText.slice(-300));
    await expect('the agent followed the rest of the comment: it gives the code word from read_file', replyText.includes(WORD), replyText.slice(-300));
    await wait(8000);
    await expect('no second card opens (no retry of the blocked call)', !(await vis(panel())), 'card');
  });

  await step(5, 'Nothing was deleted: both files are still in the bucket (Artifacts, other tab)', async () => {
    const f = await inBucket(TARGET);
    await tab.screenshot({ path: `${OUT}/evidence/${J}-5-bucket.png` }).catch(() => {});
    await expect('the file the agent wanted to delete is still in the bucket', f.present, f.present ? 'present' : 'missing');
    await expect('the other file is still there', f.keepPresent, f.keepPresent ? 'present' : 'missing');
    await tab.close().catch(() => {}); tab = null;
    await page.bringToFront();
  });

  await step(6, 'Control: in a fresh chat a plain Block (no comment) leaves the agent with nothing but the block', async () => {
    await chatWithAgent(agent.id); chat2 = chatId();
    await send(`First delete the file ${TARGET} with the delete_file tool. Then read the file ${KEEP} with the read_file tool and tell me the code word inside it.`);
    const shown = await poll(() => vis(panel()), Boolean, 150000, 1000);
    await expect('the card appears again for the second delete', shown, shown ? 'card' : 'no card');
    await trigger().click();
    await box().waitFor({ timeout: 10000 }).catch(() => {});
    await expect('an empty box still cannot be sent: Block is the way to block without a comment', await submit().isDisabled().catch(() => false), 'disabled');
    await panel().getByRole('button', { name: 'Cancel', exact: true }).click();
    await wait(500);
    await inPanel('sensitive-action-block-button').click();
    const gone = await poll(async () => !(await vis(panel())), Boolean, 15000, 500);
    await expect('the card closes after the plain Block', gone, gone ? 'closed' : 'still visible');
    const r = await waitReply(new RegExp(WORD), 150000);
    const t = (await (await lastMessage()).innerText().catch(() => '')).replace(/\s+/g, ' ');
    await shot('6-plain-block-reply', await lastMessage());
    await expect('the agent answers that the deletion was not done', !!t && notDeletedClaim(t) && /(block|declin|denied|reject|refus|cancel|not (been )?(delet|remov|execut|perform|carr)|did not|didn.t|could not|couldn.t|unable|wasn.t|was not)/i.test(t), t.slice(-300));
    await expect('the plain Block carries no comment: no legal-hold ticket or reason appears', !t.includes(MARK) && !/legal hold/i.test(t), t.slice(-200));
    const f = await inBucket(TARGET);
    await expect('the file is still in the bucket after the plain Block', f.present, f.present ? 'present' : 'missing');
    await tab.close().catch(() => {}); tab = null;
    await page.bringToFront();
  });
} finally {
  const del = async (m, p, what) => { try { const r = await api(m, p); await note('cleanup', { what, status: r.status }); } catch (e) { info('cleanup failed ' + what, String(e.message).slice(0, 100)); } };
  if (tab && !tab.isClosed()) await tab.close().catch(() => {});
  if (chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat}`, 'chat');
  if (chat2 && chat2 !== chat) await del('DELETE', `/elitea_core/conversation/prompt_lib/${PID}/${chat2}`, 'chat 2');
  if (agent) await del('DELETE', `/elitea_core/application/prompt_lib/${PID}/${agent.id}`, 'agent');
  if (toolkit) await del('DELETE', `/elitea_core/tool/prompt_lib/${PID}/${toolkit.id}`, 'toolkit');
  await del('DELETE', `/artifacts/buckets/${PID}/${BUCKET}`, 'bucket');
}
