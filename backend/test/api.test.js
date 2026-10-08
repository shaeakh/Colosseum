import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';

test('Colosseum Backend API Tests', async (t) => {
  let server;
  const testPort = 3099;
  const baseUrl = `http://localhost:${testPort}`;

  await t.test('start server for test', async () => {
    await new Promise((resolve) => {
      server = app.listen(testPort, resolve);
    });
  });

  await t.test('GET / returns 200 with service information', async () => {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.status, 'running');
    assert.equal(data.name, 'Colosseum Audio Tour Backend API');
  });

  await t.test('GET /api/health returns 200 ok', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.status, 'ok');
    assert.equal(data.service, 'colosseum-backend');
  });

  await t.test('GET /api/tours/floors returns floor list', async () => {
    const res = await fetch(`${baseUrl}/api/tours/floors`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.success, true);
    assert.ok(Array.isArray(data.data));
    assert.equal(data.data.length, 4);
  });

  await t.test('POST /api/tickets/validate validates token', async () => {
    const res = await fetch(`${baseUrl}/api/tickets/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: 'COL-TEST-123' }),
    });
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.success, true);
    assert.equal(data.data.token, 'COL-TEST-123');
  });

  await t.test('GET /api/nonexistent returns 404', async () => {
    const res = await fetch(`${baseUrl}/api/nonexistent`);
    assert.equal(res.status, 404);
    const data = await res.json();
    assert.equal(data.success, false);
  });

  await t.test('teardown server', async () => {
    await new Promise((resolve) => {
      server.close(resolve);
    });
  });
});
