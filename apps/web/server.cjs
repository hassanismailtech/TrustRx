'use strict';
const http = require('node:http');
const { serveStatic, secureHeaders } = require('../shared/static.cjs');
function createWebsiteServer() {
  return http.createServer(async (request, response) => {
    try {
      if (await serveStatic(request, response)) return;
      secureHeaders(response); response.statusCode = 404; response.end('Page not found. Return to / or /docs.');
    } catch { response.statusCode = 500; response.end('Website temporarily unavailable.'); }
  });
}
if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  createWebsiteServer().listen(port, '127.0.0.1', () => console.log(`TrustRx website: http://127.0.0.1:${port} (public content only)`));
}
module.exports = { createWebsiteServer };
