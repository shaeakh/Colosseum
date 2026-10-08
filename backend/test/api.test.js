import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/database.js';

test('Colosseum Backend MongoDB & API Integration Tests', async (t) => {
  let server;
  const testPort = 3099;
  const baseUrl = `http://localhost:${testPort}`;

  await t.test('connect to MongoDB and start test server', async () => {
    await connectDB();
    await new Promise((resolve) => {
      server = app.listen(testPort, resolve);
    });
  });

  await t.test('GET / returns 200 with service information', async () => {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.status, 'running');
  });

  await t.test('GET /api/v1/health returns 200 ok', async () => {
    const res = await fetch(`${baseUrl}/api/v1/health`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.status, 'ok');
  });

  await t.test('GET /api/v1/sync/manifest returns package manifest', async () => {
    const res = await fetch(`${baseUrl}/api/v1/sync/manifest`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.success, true);
    assert.equal(data.data.packageVersion, '1.0.0');
    assert.equal(data.data.totalFloors, 4);
    assert.equal(data.data.totalViewpoints, 28);
  });

  await t.test('GET /api/v1/tours/bundle returns complete offline tour package', async () => {
    const res = await fetch(`${baseUrl}/api/v1/tours/bundle?lang=en`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    const bundle = body.data;

    // Check bundle integrity
    assert.ok(bundle.manifest);
    assert.equal(bundle.landmarks.length, 5);
    assert.equal(bundle.floors.length, 4);

    // Verify all 28 viewpoints exist across the 4 floors
    const totalVps = bundle.floors.reduce((acc, f) => acc + f.viewpoints.length, 0);
    assert.equal(totalVps, 28);

    // Verify sample viewpoint properties
    const firstVp = bundle.floors[0].viewpoints[0];
    assert.ok(firstVp.id);
    assert.ok(firstVp.title);
    assert.ok(firstVp.description);
    assert.ok(firstVp.normalizedX !== undefined);
  });

  await t.test('GET /api/v1/floors returns floor overview list', async () => {
    const res = await fetch(`${baseUrl}/api/v1/floors`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.success, true);
    assert.equal(data.data.length, 4);
  });

  await t.test('GET /api/v1/floors/:id returns specific floor detail', async () => {
    const res = await fetch(`${baseUrl}/api/v1/floors/floor_underground`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.success, true);
    assert.equal(data.data.id, 'floor_underground');
    assert.equal(data.data.viewpoints.length, 7);
  });

  await t.test('GET /api/v1/landmarks returns 5 calibrated landmark overlays', async () => {
    const res = await fetch(`${baseUrl}/api/v1/landmarks`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.success, true);
    assert.equal(data.data.length, 5);
    const colosseum = data.data.find((l) => l.id === 'colosseum');
    assert.ok(colosseum);
    assert.equal(colosseum.widthMeters, 190.0);
  });

  await t.test('GET /api/v1/languages returns 8 supported languages', async () => {
    const res = await fetch(`${baseUrl}/api/v1/languages`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.success, true);
    assert.equal(data.data.length, 8);
  });

  await t.test('POST /api/v1/tickets/validate validates seeded demo token', async () => {
    const res = await fetch(`${baseUrl}/api/v1/tickets/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: 'COL-DEMO-2026', deviceId: 'test-device-1' }),
    });
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.success, true);
    assert.equal(data.data.isValid, true);
    assert.equal(data.data.tier, 'full_access');
  });

  await t.test('POST /api/v1/tickets/validate rejects invalid token', async () => {
    const res = await fetch(`${baseUrl}/api/v1/tickets/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: 'INVALID-TOKEN-999' }),
    });
    assert.equal(res.status, 400);
    const data = await res.json();
    assert.equal(data.success, false);
  });

  await t.test('teardown server and disconnect DB', async () => {
    await new Promise((resolve) => server.close(resolve));
    await disconnectDB();
  });
});
