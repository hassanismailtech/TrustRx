'use strict';
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const net = require('node:net');
const { randomBytes } = require('node:crypto');
const execute = promisify(execFile);
const ROOT = path.resolve(__dirname, '../..');
const DEMO = Object.freeze({
  organisation: '10000000-0000-4000-8000-000000000001',
  otherOrganisation: '10000000-0000-4000-8000-000000000002',
  facility: '20000000-0000-4000-8000-000000000001',
  otherFacility: '20000000-0000-4000-8000-000000000002',
  credential: '30000000-0000-4000-8000-000000000001',
  otherCredential: '30000000-0000-4000-8000-000000000002',
});

async function freePort() {
  const server = net.createServer();
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  const port = server.address().port;
  await new Promise((resolve) => server.close(resolve));
  return port;
}

/** Creates only a new private, loopback-only synthetic cluster; never reads DATABASE_URL. */
async function createEvaluationDatabase({ pgBin = process.env.TRUSTRX_PG_BIN, Pool = require('pg').Pool } = {}) {
  if (!pgBin) {
    if (process.platform === 'win32') pgBin = 'C:\\Program Files\\PostgreSQL\\18\\bin';
    else throw new Error('Set TRUSTRX_PG_BIN to the PostgreSQL bin directory. No existing database is used.');
  }
  const executable = (name) => path.join(pgBin, name + (process.platform === 'win32' ? '.exe' : ''));
  await fs.access(executable('initdb'));
  const directory = await fs.mkdtemp(path.join(process.env.TRUSTRX_EVALUATION_TEMP || os.tmpdir(), 'trustrx-synthetic-pg-'));
  const data = path.join(directory, 'data');
  const password = randomBytes(32).toString('hex');
  const runtimePassword = randomBytes(32).toString('hex');
  const ingressSecret = randomBytes(32).toString('hex');
  const passwordFile = path.join(directory, 'bootstrap-password');
  const postgresLog = path.join(directory, 'postgres.log');
  await fs.writeFile(passwordFile, password, { mode: 0o600 });
  const env = Object.fromEntries(['PATH', 'SystemRoot', 'SYSTEMROOT', 'TEMP', 'TMP', 'HOME', 'LANG'].filter((key) => process.env[key]).map((key) => [key, process.env[key]]));
  const options = { windowsHide: true, timeout: 60000, env, maxBuffer: 1024 * 1024 };
  let admin;
  let pool;
  let started = false;
  let step = 'initialise';
  async function close() {
    if (pool) { await pool.end(); pool = null; }
    if (admin) { await admin.end(); admin = null; }
    if (started) { await execute(executable('pg_ctl'), ['-D', data, '-m', 'fast', '-w', 'stop'], options); started = false; }
  }
  try {
    await execute(executable('initdb'), ['-D', data, '-U', 'evaluation_migrator', '--auth=scram-sha-256', '--pwfile=' + passwordFile, '--encoding=UTF8', '--no-locale'], options);
    await fs.appendFile(path.join(data, 'postgresql.conf'), "\nunix_socket_directories = ''\n");
    await fs.unlink(passwordFile);
    step = 'start isolated cluster';
    const port = await freePort();
    await execute(executable('pg_ctl'), ['-D', data, '-l', postgresLog, '-o', `-h 127.0.0.1 -p ${port}`, '-w', 'start'], options);
    started = true;
    step = 'connect and create synthetic database';
    const connection = { host: '127.0.0.1', port, database: 'postgres', connectionTimeoutMillis: 5000, statement_timeout: 10000 };
    admin = new Pool({ ...connection, user: 'evaluation_migrator', password, max: 2 });
    await admin.query('CREATE DATABASE trustrx_synthetic_evaluation');
    await admin.end();
    admin = new Pool({ ...connection, database: 'trustrx_synthetic_evaluation', user: 'evaluation_migrator', password, max: 2 });
    const migrationFiles = (await fs.readdir(path.join(ROOT, 'db/migrations'))).filter((name) => /^\d{4}_[a-z_]+\.sql$/.test(name)).sort();
    for (const name of migrationFiles) { step = 'apply ' + name; await admin.query(await fs.readFile(path.join(ROOT, 'db/migrations', name), 'utf8')); }
    step = 'seed synthetic enrolment';
    // Both role name and password are generated/constant values, never user input.
    await admin.query(`CREATE ROLE evaluation_runtime LOGIN PASSWORD '${runtimePassword}' NOSUPERUSER NOCREATEDB NOCREATEROLE NOBYPASSRLS`);
    await admin.query('GRANT USAGE ON SCHEMA public TO evaluation_runtime; GRANT SELECT, INSERT, UPDATE ON ALL TABLES IN SCHEMA public TO evaluation_runtime');
    await admin.query('INSERT INTO organisations(id,external_ref) VALUES ($1,$2),($3,$4)', [DEMO.organisation, 'SYNTHETIC_PROGRAMME', DEMO.otherOrganisation, 'SYNTHETIC_OTHER']);
    await admin.query("INSERT INTO facilities(id,organisation_id,facility_ref,status) VALUES ($1,$2,'DEMO_NORTH','active'),($3,$4,'DEMO_OTHER','active')", [DEMO.facility, DEMO.organisation, DEMO.otherFacility, DEMO.otherOrganisation]);
    await admin.query("INSERT INTO reporter_credentials(id,organisation_id,facility_id,credential_ref,status) VALUES ($1,$2,$3,'DEMO_REPORTER','active'),($4,$5,$6,'DEMO_OTHER_REPORTER','active')", [DEMO.credential, DEMO.organisation, DEMO.facility, DEMO.otherCredential, DEMO.otherOrganisation, DEMO.otherFacility]);
    pool = new Pool({ ...connection, database: 'trustrx_synthetic_evaluation', user: 'evaluation_runtime', password: runtimePassword, max: 6 });
    return { pool, admin, directory, ingressSecret, migrations: migrationFiles, close, reconnect: async () => {
      await pool.end();
      pool = new Pool({ ...connection, database: 'trustrx_synthetic_evaluation', user: 'evaluation_runtime', password: runtimePassword, max: 6 });
      return pool;
    } };
  } catch (error) {
    await close().catch(() => {});
    await fs.unlink(passwordFile).catch(() => {});
    // Keep the underlying error private: PostgreSQL errors can include command arguments.
    const details = [String(error.stderr || error.message)];
    if (step === 'start isolated cluster') {
      try { details.push(await fs.readFile(postgresLog, 'utf8')); }
      catch (logError) {
        if (logError.code !== 'ENOENT') details.push(`PostgreSQL startup log unavailable (${logError.code || 'READ_FAILED'}).`);
      }
    }
    const detail = details.join('\n').replaceAll(password, '[redacted]').replaceAll(runtimePassword, '[redacted]').replaceAll(ingressSecret, '[redacted]').slice(-1200);
    throw new Error(`Synthetic database setup failed at ${step} (${error.code || 'DATABASE_SETUP'}): ${detail}`);
  }
}
module.exports = { createEvaluationDatabase, DEMO, freePort };
