'use strict';
const workspace = document.querySelector('#workspace');
const escaped = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const label = (value) => String(value).replaceAll('_', ' ').replace(/^./, (c) => c.toUpperCase());
const dateLabel = (value) => new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
const key = new URLSearchParams(location.hash.slice(1)).get('evaluation');
if (/^[a-f0-9]{64}$/.test(key || '')) { sessionStorage.setItem('trustrx-evaluation-key', key); history.replaceState(null, '', '/console/#overview'); }
let publicPlayground = false; let session = null; let runtime = null; let viewGeneration = 0; let receipt = null;
const headings = (section, title, description, action = '') => `<div class="workspace-heading"><div><span class="eyebrow">${section}</span><h1>${title}</h1><p>${description}</p></div>${action}</div>`;
const status = (state) => `<span class="status ${state === 'under_review' ? 'review' : ''}">${escaped(label(state))}</span>`;
const unavailable = (title, message, action = '') => `<div class="panel"><div class="empty"><h3>${title}</h3><p>${message}</p>${action}</div></div>`;
async function api(path, { method = 'GET', body, headers = {} } = {}) {
  const response = await fetch(path, { method, credentials: 'same-origin', headers: { ...(body === undefined ? {} : { 'Content-Type': 'application/json' }), ...headers }, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
  const data = await response.json();
  if (!response.ok) { if (response.status === 401) { session = null; updateSessionUi(); } const error = new Error(data.error || 'REQUEST_FAILED'); error.status = response.status; throw error; }
  return data;
}
function announce(message) { document.querySelector('#announcement').textContent = message; }
function errorMarkup(error) {
  const messages = { STATE_CONFLICT: 'This signal changed while you were reviewing it. Reload its latest state before deciding again.', IDEMPOTENCY_CONFLICT: 'That submission key belongs to a different payload. Start a new submission; do not silently change an uncertain request.', UNAUTHENTICATED: 'Your session is unavailable or expired. End the session and reconnect from the local launch URL.', INVALID_REQUEST: 'The request could not be accepted. Check the structured values and try again.', FORBIDDEN: 'Your current role cannot perform this action.' };
  return `<div class="error-box" role="alert">${escaped(messages[error.message] || 'The action could not be confirmed. Your input remains available. Check the connection before retrying.')}</div>`;
}
function updateSessionUi() {
  document.querySelector('#actor').textContent = session ? label(session.role) : 'No active session';
  document.querySelector('#sign-out').hidden = !session;
}
async function showLogin() {
  document.querySelector('#connection').textContent = runtime?.consoleAvailable ? 'Local service available' : 'Public website only';
  if (!runtime?.consoleAvailable) {
    workspace.innerHTML = headings('Console / Evaluation', 'Start the connected workspace.', 'This website instance has no private API or active evaluation database.') + unavailable('Run the synthetic evaluation locally', 'The same repository serves the company website, docs and console. The evaluation launcher adds a new isolated PostgreSQL cluster and protected workflow endpoints.', '<a class="button" href="/docs?file=EVALUATION_QUICKSTART.md">Open quickstart</a>');
    return;
  }
  const hasKey = /^[a-f0-9]{64}$/.test(sessionStorage.getItem('trustrx-evaluation-key') || '');
  workspace.innerHTML = `<div class="session-box"><span class="eyebrow">TrustRx / Synthetic evaluation</span><h1>Choose a task.<br>Explore the whole journey.</h1><p class="muted">The local server issues a scoped session for your selected synthetic role. This evaluation chooser is not production authentication.</p><div class="notice">No real facilities, reporter contacts or health records. External messaging, anchoring and institutional handoffs are disabled.</div>${hasKey ? `<div class="role-options"><button class="role-option" data-role="reporter"><strong>Reporter</strong><span>Submit a structured signal and receive a durable reference.</span></button><button class="role-option" data-role="reviewer"><strong>Reviewer</strong><span>Open the work queue, inspect history and record a decision.</span></button><button class="role-option" data-role="tenant_admin"><strong>Programme administrator</strong><span>Evaluate the connected reporting and review journey.</span></button></div>` : '<div class="error-box">Open the launch URL from your local terminal first. Its temporary evaluation key is required to start a session.</div>'}<div id="login-error"></div><div class="actions"><a href="/">← Company website</a><a href="/docs">Read the documentation ↗</a></div></div>`;
  document.querySelectorAll('[data-role]').forEach((button) => button.addEventListener('click', async () => {
    document.querySelectorAll('[data-role]').forEach((item) => { item.disabled = true; });
    try { await api('/api/evaluation/session', { method: 'POST', body: { role: button.dataset.role }, headers: { 'X-Evaluation-Key': sessionStorage.getItem('trustrx-evaluation-key') } }); session = await api('/api/v1/session'); updateSessionUi(); navigate('overview'); }
    catch (error) { document.querySelector('#login-error').innerHTML = errorMarkup(error); document.querySelectorAll('[data-role]').forEach((item) => { item.disabled = false; }); }
  }));
}
function navigate(view) { if (location.hash === '#' + view) render(); else location.hash = view; }
function table(items) {
  if (!items.length) return unavailable('No signals in this queue', 'Submit a synthetic signal, then return here to review it.', session.canReport ? '<a class="button small" href="#report">Submit signal</a>' : '');
  return `<div class="table-wrap"><table class="signal-table"><thead><tr><th scope="col">Signal</th><th scope="col">Observation</th><th scope="col">Status</th><th scope="col">Received</th><th scope="col">Action</th></tr></thead><tbody>${items.map((item) => `<tr><td><strong>${escaped(item.facilityRef)}</strong><small>${escaped(item.signalId.slice(0, 8))}</small></td><td>${escaped(label(item.syndromeCode.replace('DEMO_', '')))}<small>${escaped(item.caseCount)} reported observations · synthetic</small></td><td>${status(item.state)}</td><td>${escaped(dateLabel(item.receivedAt))}</td><td><button data-signal="${escaped(item.signalId)}">Review →</button></td></tr>`).join('')}</tbody></table></div>`;
}
function connectSignalButtons() { document.querySelectorAll('[data-signal]').forEach((button) => button.addEventListener('click', () => navigate('signal/' + button.dataset.signal))); }
async function overview(generation) {
  if (!session.canReview) {
    workspace.innerHTML = headings('Reporting / Overview', 'Your reporting workspace.', 'Submit a structured synthetic observation and keep its receipt reference.') + `<div class="workspace-grid"><div class="panel"><div class="panel-content"><h2>Start with a structured signal.</h2><p>Identity and facility are bound by the local server. You supply a synthetic syndrome, count and reporter-assessed priority.</p><a class="button" href="#report">Submit a signal →</a></div></div>${workflowPanel()}</div>`;
    return;
  }
  const page = await api('/api/v1/reviewer/queue?limit=50'); if (generation !== viewGeneration) return;
  const received = page.items.filter((item) => item.state === 'received').length;
  const reviewing = page.items.filter((item) => item.state === 'under_review').length;
  const counts = ['DEMO_FEVER', 'DEMO_GASTRO', 'DEMO_RESP'].map((code) => page.items.filter((item) => item.syndromeCode === code).length);
  workspace.innerHTML = headings('Programme / Overview', 'A clear view of the next step.', 'Current reviewable signals · Synthetic programme · Refreshed ' + escaped(new Date().toLocaleTimeString()), session.canReport ? '<a class="button small" href="#report">＋ Submit signal</a>' : '') + `<div class="console-metrics"><article class="console-metric"><p>Awaiting review</p><strong>${received}</strong><small>Received signals in this page</small></article><article class="console-metric"><p>Under review</p><strong>${reviewing}</strong><small>Human review started</small></article><article class="console-metric"><p>Visible queue</p><strong>${page.items.length}${page.nextCursor ? '+' : ''}</strong><small>Up to 50 records; not a global total</small></article><article class="console-metric"><p>External connections</p><strong>—</strong><small>Disabled in evaluation</small></article></div><div class="workspace-grid"><div><section class="panel"><div class="panel-heading"><h2>Signals awaiting action</h2><a href="#queue">Open queue →</a></div>${table(page.items.slice(0, 5))}</section><section class="panel"><div class="panel-heading"><h2>Queue composition</h2><span>Signal records, not disease incidence</span></div><div class="panel-content"><div class="mini-chart" role="img" aria-label="${escaped(counts.map((n, index) => ['Fever', 'Gastro', 'Respiratory'][index] + ': ' + n + ' synthetic signals').join('; '))}">${counts.map((n, index) => `<div class="chart-column"><strong>${n}</strong><div class="chart-bar h${Math.min(n, 6)} ${index === 0 ? 'current' : ''}"></div><span>${['Fever', 'Gastro', 'Respiratory'][index]}</span></div>`).join('')}</div><p class="panel-note">Synthetic signal counts from the visible review queue. Bar height caps at six; labels show exact values. Not a time series or outbreak measure.</p></div></section></div>${workflowPanel()}</div>`;
  connectSignalButtons();
}
function workflowPanel() { return `<aside class="panel"><div class="panel-heading"><h2>What the status means</h2></div><div class="panel-content"><div class="workflow-step"><span class="step-num">1</span><div><strong>Received</strong><p>The service durably accepted the signal. This does not confirm clinical truth.</p></div></div><div class="workflow-step"><span class="step-num">2</span><div><strong>Under review</strong><p>A human starts assessment. Decisions and rationale are recorded in the audit history.</p></div></div><div class="workflow-step"><span class="step-num">3</span><div><strong>Reviewed disposition</strong><p>Verification or rejection follows the allowed workflow. Official action is a separate process.</p></div></div><div class="workflow-step"><span class="step-num">4</span><div><strong>Handoff & acknowledgement</strong><p>Not connected in this evaluation. A saved review never implies an official handoff.</p></div></div></div></aside>`; }
function report() {
  if (!session.canReport) { workspace.innerHTML = unavailable('Reporter permission required', 'Your reviewer session cannot submit signals. End this session and choose a synthetic reporter or programme administrator.'); return; }
  const submissionKey = crypto.randomUUID().replaceAll('-', ''); let frozen = null;
  workspace.innerHTML = headings('Reporting / New signal', 'Submit a structured signal.', 'Synthetic observations only. Programme, reporter and facility are resolved by the server.') + `<div class="workspace-grid"><section class="panel"><div class="panel-heading"><h2>Signal details</h2><span>DEMO_NORTH · Synthetic facility</span></div><div class="panel-content"><form id="report-form"><div class="field"><label for="syndrome">Syndrome</label><select id="syndrome" name="syndromeCode"><option value="DEMO_FEVER">Fever — synthetic observation</option><option value="DEMO_GASTRO">Gastrointestinal — synthetic observation</option><option value="DEMO_RESP">Respiratory — synthetic observation</option></select><small>These demonstration categories are not approved case definitions or diagnoses.</small></div><div class="form-row"><div class="field"><label for="count">Reported observation count</label><input id="count" name="caseCount" type="number" min="1" max="9999" step="1" value="1" required><small>Whole number from 1 to 9,999.</small></div><div class="field"><label for="priority">Reporter-assessed priority</label><select id="priority" name="severity"><option value="low">Low</option><option value="moderate">Moderate</option><option value="high">High</option><option value="critical">Critical</option></select><small>A reported value, not an algorithmic outbreak severity.</small></div></div><div id="report-result" aria-live="polite"></div><button class="button" type="submit">Submit synthetic signal →</button></form></div></section>${workflowPanel()}</div>`;
  document.querySelector('#report-form').addEventListener('submit', async (event) => {
    event.preventDefault(); const form = event.currentTarget; const button = form.querySelector('button[type=submit]'); const result = document.querySelector('#report-result');
    const current = { syndromeCode: form.elements.syndromeCode.value, caseCount: Number(form.elements.caseCount.value), severity: form.elements.severity.value };
    if (frozen && JSON.stringify(current) !== JSON.stringify(frozen)) { result.innerHTML = '<div class="error-box" role="alert">The prior submission outcome is uncertain. Restore its values to retry with the same key, or reload to start a separate submission.</div>'; return; }
    frozen = current; button.disabled = true; result.textContent = 'Awaiting durable acceptance…';
    try {
      const response = await api('/api/v1/signals', { method: 'POST', body: frozen, headers: { 'Idempotency-Key': submissionKey } }); receipt = response;
      result.innerHTML = `<div class="success-box"><strong>${response.outcome === 'replay' ? 'Previous acceptance recovered.' : 'Signal durably received.'}</strong><br>Reference: <span class="receipt-ref">${escaped(response.signalRef)}</span><br>State: received. Review, external anchoring and official handoff are not implied.</div>`;
      form.querySelectorAll('input,select,button[type=submit]').forEach((element) => { element.disabled = true; });
      const next = document.createElement('a'); next.href = session.canReview ? '#queue' : '#overview'; next.className = 'button secondary'; next.textContent = session.canReview ? 'Open review queue →' : 'Return to overview'; result.append(next); announce('Signal durably received. Receipt reference is available.');
    } catch (error) { result.innerHTML = errorMarkup(error); button.disabled = false; button.textContent = 'Retry the same submission'; }
  });
}
async function queue(generation, cursor = null) {
  if (!session.canReview) { workspace.innerHTML = unavailable('Reviewer permission required', 'A reporter session cannot read the programme review queue.'); return; }
  const response = await api('/api/v1/reviewer/queue?limit=10' + (cursor ? '&before=' + encodeURIComponent(cursor) : '')); if (generation !== viewGeneration) return;
  workspace.innerHTML = headings('Review / Work queue', 'Every signal has an owner next.', 'Received and under-review signals only. Newest first; stable pagination preserves tied timestamps.') + `<section class="panel"><div class="panel-heading"><h2>Reviewable signals</h2><button id="refresh-queue" class="button secondary small">Refresh from newest</button></div>${table(response.items)}<div class="queue-actions"><span>${response.items.length} records on this page</span>${response.nextCursor ? '<button id="next-page" class="button secondary small">Next page →</button>' : '<span>End of queue</span>'}</div></section>`;
  connectSignalButtons(); document.querySelector('#refresh-queue').addEventListener('click', () => render()); document.querySelector('#next-page')?.addEventListener('click', () => queue(++viewGeneration, response.nextCursor).catch(showFailure));
}
async function signalDetail(id, generation) {
  const detail = await api('/api/v1/signal?id=' + encodeURIComponent(id)); if (generation !== viewGeneration) return;
  const signal = detail.signal; const allowed = { received: ['under_review', 'rejected'], under_review: ['verified', 'rejected'] }[signal.state] || [];
  workspace.innerHTML = headings('Review / Signal detail', 'Inspect the signal. Record the decision.', escaped(signal.id), '<a href="#queue" class="button secondary small">← Review queue</a>') + `<div class="workspace-grid"><div><section class="panel"><div class="panel-heading"><h2>Structured observation</h2>${status(signal.state)}</div><div class="panel-content"><dl class="detail-grid"><div class="detail-value"><dt>Facility</dt><dd>${escaped(signal.facilityRef)} · synthetic</dd></div><div class="detail-value"><dt>Syndrome</dt><dd>${escaped(label(signal.syndromeCode.replace('DEMO_', '')))}</dd></div><div class="detail-value"><dt>Reported count</dt><dd>${escaped(signal.caseCount)}</dd></div><div class="detail-value"><dt>Reporter-assessed priority</dt><dd>${escaped(label(signal.severity))}</dd></div><div class="detail-value wide"><dt>Durable receipt time</dt><dd>${escaped(dateLabel(signal.receivedAt))}</dd></div></dl></div></section><section class="panel"><div class="panel-heading"><h2>Human review</h2><span>Expected state: ${escaped(label(signal.state))}</span></div><div class="panel-content">${allowed.length ? `<form id="decision-form"><div class="field"><label for="decision">Decision</label><select id="decision" name="nextState">${allowed.map((state) => `<option value="${state}">${state === 'under_review' ? 'Start review' : state === 'verified' ? 'Mark verified in synthetic workflow' : 'Reject signal'}</option>`).join('')}</select></div><div class="field"><label for="rationale">Decision rationale</label><textarea id="rationale" name="rationale" minlength="8" maxlength="1000" required placeholder="Explain the synthetic review decision."></textarea><small>8–1,000 characters. No real health information. The server records actor and time.</small></div><div id="decision-result"></div><button class="button" type="submit">Record decision</button></form>` : '<p>This signal has left the review queue. No external handoff is performed by this evaluation.</p>'}</div></section></div><aside><section class="panel"><div class="panel-heading"><h2>Audit timeline</h2></div><div class="panel-content"><ol class="timeline">${detail.audit.map((event) => `<li><strong>${escaped(event.action === 'signal.received' ? 'Durably received' : label(event.toState))}</strong><small>${escaped(dateLabel(event.occurredAt))} · ${escaped(event.actorRef || 'System')}</small>${event.rationale ? '<p>' + escaped(event.rationale) + '</p>' : ''}</li>`).join('')}</ol></div></section><section class="panel"><div class="panel-heading"><h2>External state</h2></div><div class="panel-content"><p><strong>Integrity anchoring:</strong> pending; adapter disabled.</p><p><strong>Official handoff:</strong> not attempted.</p><p class="panel-note">Private receipt and review evidence exist independently of external action. No outbreak is declared.</p></div></section></aside></div>`;
  document.querySelector('#decision-form')?.addEventListener('submit', async (event) => {
    event.preventDefault(); const form = event.currentTarget; const button = form.querySelector('button'); button.disabled = true;
    try { await api('/api/v1/reviewer/decisions', { method: 'POST', body: { signalId: id, expectedState: signal.state, nextState: form.elements.nextState.value, rationale: form.elements.rationale.value } }); announce('Review decision recorded.'); await render(); }
    catch (error) { document.querySelector('#decision-result').innerHTML = errorMarkup(error); button.disabled = false; }
  });
}
function showFailure(error) { if (error.status === 401) { session = null; updateSessionUi(); showLogin(); return; } workspace.innerHTML = headings('Workspace / Service state', 'The latest state is unavailable.', 'No success or external action is inferred from a failed response.') + errorMarkup(error) + '<button id="retry-view" class="button secondary">Reload this view</button>'; document.querySelector('#retry-view').addEventListener('click', render); }
async function render() {
  if (!session) return showLogin();
  const generation = ++viewGeneration; const view = location.hash.slice(1) || 'overview';
  document.querySelectorAll('[data-view]').forEach((link) => { if (link.dataset.view === (view.startsWith('signal/') ? 'queue' : view)) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current'); });
  workspace.innerHTML = '<p class="loading">Loading the latest authorised state…</p>';
  try {
    if (view === 'overview') await overview(generation);
    else if (view === 'report') report();
    else if (view === 'queue') await queue(generation);
    else if (view.startsWith('signal/')) await signalDetail(view.slice(7), generation);
    else if (view === 'map') workspace.innerHTML = headings('Geography / Coverage', 'A map needs trustworthy geography.', 'Synthetic signals in this evaluation have no approved geographic coordinates.') + unavailable('No geographic layer connected', 'No invented pins, real facility locations or public/private data mixing. Geographic boundaries, rights, precision and disclosure policy must be selected and tested first.', '<a class="button secondary" href="/intelligence">Explore public-source context</a>');
    else if (view === 'export') workspace.innerHTML = headings('Data / Exports', 'Export is a governed workflow.', 'The evaluation does not expose raw records or claim FHIR/SORMAS compatibility.') + unavailable('Export adapter not connected', 'Authorised scope, snapshot consistency, field minimisation, safe CSV and expiring downloads need implementation and acceptance before export is enabled.', '<a class="button secondary" href="/docs?file=TECHNICAL_PRD.md">Read export requirements</a>');
    else workspace.innerHTML = unavailable('View not found', 'Choose a task from the console navigation.');
  } catch (error) { if (generation === viewGeneration) showFailure(error); }
}
document.querySelector('#sign-out').addEventListener('click', async () => { try { await api('/api/evaluation/logout', { method: 'POST', body: {} }); session = null; receipt = null; updateSessionUi(); await showLogin(); } catch (error) { showFailure(error); } });
window.addEventListener('hashchange', () => { if(!publicPlayground) render(); });
(async () => { try {
  runtime = await api('/api/public/runtime');
  if(runtime.mode === 'public_website' && runtime.consoleAvailable === false){ publicPlayground = true; window.startTrustRxPlayground(); return; }
  if (runtime.consoleAvailable) {
    session = await api('/api/v1/session');
    document.querySelector('#connection').textContent = 'Local service connected';
  }
} catch (error) {
  if (error.status === 401 && runtime?.consoleAvailable) { session = null; updateSessionUi(); await showLogin(); return; }
  showFailure(error);
  return;
}
updateSessionUi();
await render(); })();
