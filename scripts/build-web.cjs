'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const { DOCS, ASSETS, PAGES } = require('../apps/shared/static.cjs');
const ROOT = path.resolve(__dirname, '..');
const OUTPUT = path.join(ROOT, 'build', 'web');

async function buildWeb() {
  // This directory is exclusively generated public output; never delete build/ itself.
  if (path.dirname(OUTPUT) !== path.join(ROOT, 'build') || path.basename(OUTPUT) !== 'web') throw new Error('Unsafe output directory');
  await fs.rm(OUTPUT, { recursive: true, force: true });
  const write = async (relative, content) => { const destination = path.join(OUTPUT, relative); await fs.mkdir(path.dirname(destination), { recursive: true }); await fs.writeFile(destination, content); };
  const shell = await fs.readFile(path.join(ROOT, 'apps/web/public/index.html'));
  for (const route of PAGES) await write(route === '/' ? 'index.html' : route.slice(1) + '/index.html', shell);
  for (const [url, [source]] of ASSETS) await write(url.slice(1), await fs.readFile(path.join(ROOT, source)));
  await write('console/index.html', await fs.readFile(path.join(ROOT, 'apps/console/index.html')));
  for (const name of DOCS) await write('docs/content/' + name, await fs.readFile(path.join(ROOT, 'docs', name)));
  await write('runtime.json', JSON.stringify({ mode: 'public_website', consoleAvailable: false }));
  await write('404.html', '<!doctype html><html lang="en"><meta charset="utf-8"><title>Not found — TrustRx</title><h1>Page not found</h1><p><a href="/">TrustRx home</a> · <a href="/docs">Documentation</a></p></html>');
  return { output: OUTPUT, pages: PAGES.size, documents: DOCS.size };
}
if (require.main === module) buildWeb().then((result) => console.log(JSON.stringify(result))).catch((error) => { console.error(error.message); process.exitCode = 1; });
module.exports = { buildWeb, OUTPUT };
