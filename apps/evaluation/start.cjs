'use strict';
const { createEvaluationDatabase } = require('./database.cjs');
const { createEvaluationServer } = require('./server.cjs');
async function start({ createDatabase = createEvaluationDatabase, createServer = createEvaluationServer, signals = process, log = console.log } = {}) {
  const database = await createDatabase();
  let application;
  let origin;
  async function closeOwnedResources() {
    try { if (application) await application.close(); }
    finally { await database.close(); }
  }
  try {
    application = createServer(database.pool, { ingressSecret: database.ingressSecret });
    origin = await application.listen();
    log(`TrustRx synthetic evaluation: ${origin}/#evaluation=${application.bootstrapKey}`);
    log('New isolated PostgreSQL cluster. Synthetic data only. External integrations disabled. Ctrl+C stops the app and database.');
  } catch (error) {
    try { await closeOwnedResources(); }
    catch (cleanupError) { throw new AggregateError([error, cleanupError], 'Evaluation startup and cleanup failed'); }
    throw error;
  }
  let stopping;
  function stop() {
    if (!stopping) {
      signals.removeListener('SIGINT', onSignal);
      signals.removeListener('SIGTERM', onSignal);
      stopping = closeOwnedResources();
    }
    return stopping;
  }
  function onSignal() {
    void stop().catch(() => { console.error('Evaluation shutdown failed; inspect the owned temporary cluster.'); process.exitCode = 1; });
  }
  signals.on('SIGINT', onSignal); signals.on('SIGTERM', onSignal);
  return { application, database, origin, stop };
}
if (require.main === module) start().catch(() => { console.error('Evaluation could not start. See docs/EVALUATION_QUICKSTART.md for prerequisites and recovery.'); process.exitCode = 1; });
module.exports = { start };
