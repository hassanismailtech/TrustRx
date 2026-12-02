const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { buildWeb } = require('../scripts/build-web.cjs');
const { DOCS, PAGES, ASSETS } = require('../apps/shared/static.cjs');

test('public build connects every entry route without shipping the private runtime or controlled documents', async (t) => {
  const result = await buildWeb();
  for (const route of PAGES) {
    const html = await fs.readFile(path.join(result.output, route === '/' ? 'index.html' : route.slice(1) + '/index.html'), 'utf8');
    assert.match(html, /product-pages\.js/);
    assert.match(html, /href="\/console\//);
  }
  const home = await fs.readFile(path.join(result.output, 'index.html'), 'utf8');
  const brandLink = home.match(/<a class="brand" href="\/"[^>]*>([\s\S]*?)<\/a>/);
  assert.ok(brandLink);
  assert.match(brandLink[0], /TrustRx/);
  assert.doesNotMatch(brandLink[0], /\baria-label=/i);
  const demoUi = await fs.readFile(path.join(__dirname, '../apps/shared/demo-ui.js'), 'utf8');
  assert.match(demoUi, /<h2>Zone heat matrix<\/h2>/);
  assert.match(demoUi, /<h2>Five-period reporting trend<\/h2>/);
  for (const [url] of ASSETS) await fs.access(path.join(result.output, url.slice(1)));
  for (const name of DOCS) await fs.access(path.join(result.output, 'docs/content', name));
  assert.deepEqual(JSON.parse(await fs.readFile(path.join(result.output, 'runtime.json'), 'utf8')), { mode: 'public_website', consoleAvailable: false });
  for (const forbidden of ['.env', 'apps/evaluation/database.cjs', 'api/v1/signals', 'docs/content/GTM_AND_FUNDING.md', 'docs/content/REGULATORY_WORKFLOW_REGISTER.md']) {
    await assert.rejects(fs.access(path.join(result.output, forbidden)), { code: 'ENOENT' });
  }
  const vercel = JSON.parse(await fs.readFile(path.join(__dirname, '../vercel.json'), 'utf8'));
  assert.equal(vercel.outputDirectory, 'build/web');
  assert.equal(vercel.buildCommand, 'npm run build:web');
  assert.equal(vercel.builds, undefined);
  assert.deepEqual(vercel.rewrites, [{ source: '/api/public/runtime', destination: '/runtime.json' }]);
  assert.ok(vercel.headers[0].headers.some((header) => header.key === 'Content-Security-Policy' && header.value.includes("frame-ancestors 'none'")));
  const { createPublicBuildServer } = require('../apps/web/preview.cjs');
  const server = createPublicBuildServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise((resolve) => { server.closeAllConnections(); server.close(resolve); }));
  const origin = 'http://127.0.0.1:' + server.address().port;
  for (const route of [...PAGES, '/console', '/docs/content/AI_SURVEILLANCE_CONTRACT.md']) assert.equal((await fetch(origin + route)).status, 200, route);
  assert.equal((await fetch(origin + '/api/v1/signals')).status, 404);
  assert.equal((await fetch(origin + '/docs/content/GTM_AND_FUNDING.md')).status, 404);
  assert.equal((await fetch(origin + '/lite', { method: 'POST' })).status, 405);
  assert.deepEqual(await (await fetch(origin + '/api/public/runtime')).json(), { mode: 'public_website', consoleAvailable: false });
});

test('product narrative retains the AI/low-connectivity vision with an explicit non-inference demo boundary', async () => {
  const content = await fs.readFile(path.join(__dirname, '../apps/web/public/product-pages.js'), 'utf8');
  for (const route of ['/lite', '/ai', '/company', '/releases']) assert.ok(content.includes("'" + route + "':"));
  assert.match(content, /LLM-powered outbreak surveillance for low-connectivity clinics/);
  assert.match(content, /Nothing is submitted and no model is called/);
  assert.match(content, /data-channel="sms"/);
  assert.match(content, /data-step="3"/);
  assert.doesNotMatch(content, /fetch\(|XMLHttpRequest|sendBeacon/);
});
