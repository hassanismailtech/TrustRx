'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const ROOT = path.resolve(__dirname, '../..');
const DOCS = new Set(['PRODUCT_PLAN.md', 'SITEMAP.md', 'TOOLS_AND_PLUGINS.md', 'ASSURANCE.md', 'PLATFORM_BLUEPRINT.md', 'TECHNICAL_PRD.md', 'DESIGN.md', 'DESIGN_REFERENCES.md', 'IMPLEMENTATION_PLAN.md', 'AI_OPERATING_MODEL.md', 'AI_SURVEILLANCE_CONTRACT.md', 'ECOSYSTEM_DECISIONS.md', 'EVALUATION_QUICKSTART.md']);
const ASSETS = new Map([
  ['/assets/africa-basemap.js', ['apps/shared/africa-basemap.js', 'text/javascript']],
  ['/assets/surveillance-demo.js', ['apps/shared/surveillance-demo.js', 'text/javascript']],
  ['/assets/demo-ui.js', ['apps/shared/demo-ui.js', 'text/javascript']],
  ['/assets/surveillance-pages.js', ['apps/web/public/surveillance-pages.js', 'text/javascript']],
  ['/assets/site.css', ['apps/web/public/site.css', 'text/css']],
  ['/assets/site.js', ['apps/web/public/site.js', 'text/javascript']],
  ['/assets/product-pages.js', ['apps/web/public/product-pages.js', 'text/javascript']],
  ['/assets/experience.css', ['apps/web/public/experience.css', 'text/css']],
  ['/assets/console.js', ['apps/console/console.js', 'text/javascript']],
  ['/assets/console.css', ['apps/console/console.css', 'text/css']],
]);
const PAGES = new Set(['/', '/platform', '/lite', '/ai', '/company', '/releases', '/intelligence', '/developers', '/community', '/download', '/docs', '/about', '/contact', '/privacy', '/terms', '/newsletter']);
function secureHeaders(response, privateResponse = false) {
  response.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; font-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'");
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'no-referrer');
  response.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  response.setHeader('Cache-Control', privateResponse ? 'no-store' : 'no-cache');
}
async function serveStatic(request, response, { evaluation = false } = {}) {
  const url = new URL(request.url, 'http://127.0.0.1');
  if (!['GET', 'HEAD'].includes(request.method)) return false;
  let location;
  let type;
  if (ASSETS.has(url.pathname)) [location, type] = ASSETS.get(url.pathname);
  else if (PAGES.has(url.pathname)) { location = 'apps/web/public/index.html'; type = 'text/html'; }
  else if (['/console', '/console/'].includes(url.pathname)) { location = 'apps/console/index.html'; type = 'text/html'; }
  else if (url.pathname === '/docs/source' && DOCS.has(url.searchParams.get('file'))) {
    location = 'docs/' + url.searchParams.get('file'); type = 'text/plain';
  } else if (url.pathname.startsWith('/docs/content/') && DOCS.has(url.pathname.slice('/docs/content/'.length))) {
    location = 'docs/' + url.pathname.slice('/docs/content/'.length); type = 'text/plain';
  } else if (url.pathname === '/api/public/runtime') {
    secureHeaders(response);
    response.setHeader('Content-Type', 'application/json; charset=utf-8');
    response.end(JSON.stringify({ mode: evaluation ? 'synthetic_evaluation' : 'public_website', consoleAvailable: evaluation }));
    return true;
  } else return false;
  try {
    const content = await fs.readFile(path.join(ROOT, location));
    secureHeaders(response, location.startsWith('apps/console'));
    response.setHeader('Content-Type', type + '; charset=utf-8');
    response.setHeader('Content-Length', content.length);
    response.end(request.method === 'HEAD' ? undefined : content);
    return true;
  } catch (error) { if (error.code === 'ENOENT') return false; throw error; }
}
module.exports = { serveStatic, secureHeaders, DOCS, ASSETS, PAGES };
