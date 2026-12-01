'use strict';
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const { OUTPUT } = require('../../scripts/build-web.cjs');
const { secureHeaders } = require('../shared/static.cjs');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.md': 'text/plain', '.json': 'application/json' };

/** Local preview of generated public artefacts only, including Vercel's runtime rewrite. */
function createPublicBuildServer() {
  return http.createServer(async (request, response) => {
    secureHeaders(response, request.url.startsWith('/console'));
    try {
      if (!['GET', 'HEAD'].includes(request.method)) { response.statusCode = 405; response.end('Method not allowed'); return; }
      let pathname = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname);
      if (pathname === '/dashboard') { response.writeHead(307, { Location: '/console' }); response.end(); return; }
      if (pathname.startsWith('/api/') && pathname !== '/api/public/runtime') { response.statusCode = 404; response.end('Not found'); return; }
      if (pathname === '/api/public/runtime') pathname = '/runtime.json';
      let target = path.resolve(OUTPUT, '.' + pathname);
      if (target !== OUTPUT && !target.startsWith(OUTPUT + path.sep)) { response.statusCode = 404; response.end('Not found'); return; }
      if ((await fs.stat(target)).isDirectory()) target = path.join(target, 'index.html');
      const type = TYPES[path.extname(target)];
      if (!type) { response.statusCode = 404; response.end('Not found'); return; }
      const content = await fs.readFile(target);
      response.setHeader('Content-Type', type + '; charset=utf-8');
      response.end(request.method === 'HEAD' ? undefined : content);
    } catch (error) { response.statusCode = error.code === 'ENOENT' ? 404 : 400; response.end('Page unavailable'); }
  });
}
if (require.main === module) {
  const port = Number(process.env.PORT || 4173);
  const server = createPublicBuildServer();
  server.on('error', () => { console.error('Cannot bind the preview port. Choose another PORT.'); process.exitCode = 1; });
  server.listen(port, '127.0.0.1', () => console.log(`Built TrustRx public preview: http://127.0.0.1:${port}`));
}
module.exports = { createPublicBuildServer };
