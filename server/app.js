const express = require('express');
const cors = require('cors');
const projectsRouter = require('./routes/projects');
const uploadsRouter = require('./routes/uploads');
require('dotenv').config();

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'ss-fabrication-works-api', time: new Date().toISOString() });
});

app.use('/api/projects', projectsRouter);
app.use('/api/uploads', uploadsRouter);

// Generic error fallback (e.g. malformed JSON bodies)
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || err.statusCode || 500;
  res.status(status).json({ ok: false, error: status < 500 ? err.message : 'Server error.' });
});

module.exports = app;
