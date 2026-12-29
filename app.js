const express = require('express');
const { add } = require('./math');
const app = express();

app.get('/health', (req, res) => {
 res.json({ status: 'ok', message: 'Hello from CI/CD', commit: process.env.RENDER_GIT_COMMIT || 'local' });
});

app.get('/add', (req, res) => {
  const result = add(Number(req.query.a), Number(req.query.b));
  res.json({ result });
});

module.exports = app;