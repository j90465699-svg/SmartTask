const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { env } = require('./config/env');

const app = express();

app.use(helmet());

const corsOptions = {
  origin(origin, callback) {
    // Allow non-browser tools (e.g., Postman, curl) that do not send an Origin header.
    if (!origin) {
      return callback(null, true);
    }

    const normalizedOrigin = origin.replace(/\/+$/, '');
    if (env.frontendOrigins.includes(normalizedOrigin)) {
      return callback(null, true);
    }

    const error = new Error('Origin is not allowed by CORS policy.');
    error.statusCode = 403;
    error.code = 'CORS_ORIGIN_DENIED';
    return callback(error);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
};

app.use(cors(corsOptions));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

app.get('/api/health', (req, res) => {
  res.status(200).json({
    ok: true,
    status: 'ok',
    service: 'smarttask-backend',
    environment: env.nodeEnv,
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
  });
});

app.use((req, res) => {
  res.status(404).json({
    ok: false,
    code: 'NOT_FOUND',
    message: `Route ${req.method} ${req.originalUrl} was not found.`,
  });
});

app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const isInvalidJson =
    err instanceof SyntaxError && err.status === 400 && 'body' in err;

  let statusCode = 500;
  if (isInvalidJson) {
    statusCode = 400;
  } else if (Number.isInteger(err.statusCode) && err.statusCode >= 400 && err.statusCode < 600) {
    statusCode = err.statusCode;
  } else if (Number.isInteger(err.status) && err.status >= 400 && err.status < 600) {
    statusCode = err.status;
  }

  const code = isInvalidJson
    ? 'INVALID_JSON'
    : err.code || (statusCode >= 500 ? 'INTERNAL_SERVER_ERROR' : 'REQUEST_ERROR');

  if (statusCode >= 500) {
    console.error('[SmartTask Backend Error]', err);
  }

  const message =
    statusCode >= 500 && env.isProduction
      ? 'An unexpected internal server error occurred.'
      : err.message || 'Request could not be processed.';

  return res.status(statusCode).json({
    ok: false,
    code,
    message,
  });
});

module.exports = app;
