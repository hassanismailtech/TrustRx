const test = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const { start } = require('../apps/evaluation/start.cjs');
const { createEvaluationServer } = require('../apps/evaluation/server.cjs');

function ownedRuntime({ constructionError, listenError, httpCloseError, databaseCloseError } = {}) {
  const events = [];
  const signals = new EventEmitter();
  const database = { pool: {}, ingressSecret: 'c'.repeat(64), close: async () => {
    events.push('database.close');
    if (databaseCloseError) throw databaseCloseError;
  } };
  const application = { bootstrapKey: 'synthetic-capability', listen: async () => {
    events.push('http.listen');
    if (listenError) throw listenError;
    return 'http://127.0.0.1:12345';
  }, close: async () => {
    events.push('http.close');
    if (httpCloseError) throw httpCloseError;
  } };
  return { events, signals, options: {
    signals, log: () => {}, createDatabase: async () => database,
    createServer: (pool, { ingressSecret }) => {
      assert.equal(pool, database.pool);
      assert.equal(ingressSecret, database.ingressSecret);
      if (constructionError) throw constructionError;
      return application;
    },
  } };
}

test('evaluation refuses missing or malformed cluster-owned secret before opening HTTP', () => {
  for (const ingressSecret of [undefined, null, '', 'a'.repeat(32), 'z'.repeat(64)]) {
    assert.throws(() => createEvaluationServer({}, { ingressSecret }), /cluster-owned evaluation ingress secret/);
  }
});

test('failed HTTP construction closes the owned database without registering signal handlers', async () => {
  const failure = new Error('synthetic construction failure');
  const runtime = ownedRuntime({ constructionError: failure });
  await assert.rejects(start(runtime.options), (error) => error === failure);
  assert.deepEqual(runtime.events, ['database.close']);
  assert.equal(runtime.signals.listenerCount('SIGINT'), 0);
  assert.equal(runtime.signals.listenerCount('SIGTERM'), 0);
});

test('failed HTTP listen closes both owned resources and retains the startup failure', async () => {
  const failure = new Error('synthetic listen failure');
  const runtime = ownedRuntime({ listenError: failure });
  await assert.rejects(start(runtime.options), (error) => error === failure);
  assert.deepEqual(runtime.events, ['http.listen', 'http.close', 'database.close']);
  assert.equal(runtime.signals.listenerCount('SIGINT'), 0);
  assert.equal(runtime.signals.listenerCount('SIGTERM'), 0);
});

test('startup cleanup attempts database shutdown even when HTTP cleanup fails', async () => {
  const listenError = new Error('synthetic listen failure');
  const httpCloseError = new Error('synthetic HTTP cleanup failure');
  const runtime = ownedRuntime({ listenError, httpCloseError });
  await assert.rejects(start(runtime.options), (error) => {
    assert.ok(error instanceof AggregateError);
    assert.deepEqual(error.errors, [listenError, httpCloseError]);
    return true;
  });
  assert.deepEqual(runtime.events, ['http.listen', 'http.close', 'database.close']);
});

test('repeated stop shares completion, closes once and removes only owned signal handlers', async () => {
  const runtime = ownedRuntime();
  const otherHandler = () => {};
  runtime.signals.on('SIGINT', otherHandler);
  const running = await start(runtime.options);
  assert.equal(runtime.signals.listenerCount('SIGINT'), 2);
  const first = running.stop();
  assert.equal(running.stop(), first);
  await first;
  assert.deepEqual(runtime.events, ['http.listen', 'http.close', 'database.close']);
  assert.deepEqual(runtime.signals.listeners('SIGINT'), [otherHandler]);
  assert.equal(runtime.signals.listenerCount('SIGTERM'), 0);
});

test('shutdown attempts database close after HTTP close failure without reporting success', async () => {
  const failure = new Error('synthetic HTTP close failure');
  const runtime = ownedRuntime({ httpCloseError: failure });
  const running = await start(runtime.options);
  const stopped = running.stop();
  await assert.rejects(stopped, (error) => error === failure);
  assert.equal(running.stop(), stopped);
  assert.deepEqual(runtime.events, ['http.listen', 'http.close', 'database.close']);
  assert.equal(runtime.signals.listenerCount('SIGINT'), 0);
  assert.equal(runtime.signals.listenerCount('SIGTERM'), 0);
});

test('shutdown surfaces database close failure instead of reporting success', async () => {
  const failure = new Error('synthetic database close failure');
  const runtime = ownedRuntime({ databaseCloseError: failure });
  const running = await start(runtime.options);
  await assert.rejects(running.stop(), (error) => error === failure);
  assert.deepEqual(runtime.events, ['http.listen', 'http.close', 'database.close']);
});
