const express = require('express');
const { add } = require('./math');
const app = express();

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', commit: process.env.RENDER_GIT_COMMIT || 'local' });
});

module.exports = app;