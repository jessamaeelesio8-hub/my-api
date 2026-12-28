const test = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const app = require('../app');

test('GET /health', async () => {
  const res = await request(app).get('/health');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.status, 'ok');
});

test('GET /add', async () => {
  const res = await request(app).get('/add?a=2&b=3');
  assert.strictEqual(res.body.result, 5);
});