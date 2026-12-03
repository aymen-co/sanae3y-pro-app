'use strict';

// End-to-end API tests against a real server instance on an ephemeral port,
// backed by an in-memory SQLite database. Run with: npm test

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret';

const { openDatabase } = require('../db/connection');
const { seed } = require('../db/seed');
const { createApp } = require('../app');

let server;
let base;
let db;

before(async () => {
  db = openDatabase(':memory:');
  seed(db, { withDemoUser: false });
  const app = createApp(db);
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', resolve);
  });
  base = `http://127.0.0.1:${server.address().port}/api`;
});

after(() => {
  server.close();
  db.close();
});

async function api(path, { method = 'GET', body, token } = {}) {
  const res = await fetch(base + path, {
    method,
    headers: {
      ...(body ? { 'content-type': 'application/json' } : {}),
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: res.status, body: await res.json() };
}

const creds = { name: 'Test User', phone: '+201111111111', password: 'secret-1' };
let token;

test('health check responds ok', async () => {
  const { status, body } = await api('/health');
  assert.equal(status, 200);
  assert.equal(body.status, 'ok');
});

test('categories come from the seeded database', async () => {
  const { status, body } = await api('/categories');
  assert.equal(status, 200);
  assert.equal(body.categories.length, 8);
  const plumbing = body.categories.find((c) => c.id === 'plumbing');
  assert.equal(plumbing.label, 'سباكة');
  assert.equal(plumbing.minPrice, 100);
});

test('register creates an account and returns a token', async () => {
  const { status, body } = await api('/auth/register', { method: 'POST', body: creds });
  assert.equal(status, 201);
  assert.ok(body.token);
  assert.equal(body.user.phone, creds.phone);
  assert.ok(!('password_hash' in body.user));
  token = body.token;
});

test('registering the same phone again fails with 409', async () => {
  const { status } = await api('/auth/register', { method: 'POST', body: creds });
  assert.equal(status, 409);
});

test('login rejects a wrong password and accepts the right one', async () => {
  const bad = await api('/auth/login', {
    method: 'POST',
    body: { phone: creds.phone, password: 'wrong-password' },
  });
  assert.equal(bad.status, 401);

  const good = await api('/auth/login', {
    method: 'POST',
    body: { phone: creds.phone, password: creds.password },
  });
  assert.equal(good.status, 200);
  assert.ok(good.body.token);
});

test('protected endpoints require a token', async () => {
  assert.equal((await api('/requests/mine')).status, 401);
  assert.equal((await api('/orders')).status, 401);
  assert.equal((await api('/profile')).status, 401);
});

test('creating a request also opens a current order', async () => {
  const payload = { categoryId: 'electrician', details: 'تركيب مروحة سقف', price: 200 };
  const { status, body } = await api('/requests', { method: 'POST', body: payload, token });
  assert.equal(status, 201);
  assert.equal(body.request.status, 'pending');
  assert.equal(body.order.status, 'current');
  assert.equal(body.order.requestId, body.request.id);

  const mine = await api('/requests/mine', { token });
  assert.equal(mine.body.requests.length, 1);

  const orders = await api('/orders?status=current', { token });
  assert.equal(orders.body.orders.length, 1);
  assert.equal(orders.body.orders[0].categoryId, 'electrician');
});

test('requests and orders are scoped to their owner', async () => {
  const other = await api('/auth/register', {
    method: 'POST',
    body: { name: 'Other User', phone: '+201222222222', password: 'secret-2' },
  });
  const theirs = await api('/requests/mine', { token: other.body.token });
  assert.equal(theirs.body.requests.length, 0);
  const theirOrders = await api('/orders', { token: other.body.token });
  assert.equal(theirOrders.body.orders.length, 0);
});

test('validation rejects bad input', async () => {
  const badCategory = await api('/requests', {
    method: 'POST',
    body: { categoryId: 'nope', details: 'تفاصيل كافية هنا' },
    token,
  });
  assert.equal(badCategory.status, 400);

  const shortDetails = await api('/requests', {
    method: 'POST',
    body: { categoryId: 'painter', details: 'no' },
    token,
  });
  assert.equal(shortDetails.status, 400);

  const weakPassword = await api('/auth/register', {
    method: 'POST',
    body: { name: 'Weak', phone: '+201333333333', password: '123' },
  });
  assert.equal(weakPassword.status, 400);
});

test('canceling an order marks it and its request canceled', async () => {
  const orders = await api('/orders?status=current', { token });
  const orderId = orders.body.orders[0].id;
  const { status, body } = await api(`/orders/${orderId}/cancel`, { method: 'POST', token });
  assert.equal(status, 200);
  assert.equal(body.order.status, 'canceled');

  const canceled = await api('/orders?status=canceled', { token });
  assert.equal(canceled.body.orders.length, 1);

  const request = await api(`/requests/${body.order.requestId}`, { token });
  assert.equal(request.body.request.status, 'canceled');

  const again = await api(`/orders/${orderId}/cancel`, { method: 'POST', token });
  assert.equal(again.status, 409);
});

test('profile read and update', async () => {
  const beforeUpdate = await api('/profile', { token });
  assert.equal(beforeUpdate.body.user.phone, creds.phone);

  const updated = await api('/profile', { method: 'PATCH', body: { name: 'New Name' }, token });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.user.name, 'New Name');

  const invalid = await api('/profile', { method: 'PATCH', body: { name: 'x' }, token });
  assert.equal(invalid.status, 400);
});
