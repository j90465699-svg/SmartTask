const path = require('node:path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

function parsePort(rawPort) {
  if (rawPort === undefined || rawPort === '') {
    return 5000;
  }

  const parsed = Number(rawPort);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error(`Invalid PORT environment variable: "${rawPort}". Expected an integer between 1 and 65535.`);
  }

  return parsed;
}

function parseFrontendOrigins(rawOrigins) {
  const source =
    rawOrigins && rawOrigins.trim() !== ''
      ? rawOrigins
      : 'http://localhost:5173';

  const entries = source
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean);

  if (entries.length === 0) {
    throw new Error('FRONTEND_URL must specify at least one valid origin.');
  }

  const normalizedOrigins = [];

  for (const entry of entries) {
    if (entry === '*' || entry.includes('*')) {
      throw new Error(
        `FRONTEND_URL cannot contain wildcard origin "${entry}" when credentials are enabled.`,
      );
    }

    let parsed;
    try {
      parsed = new URL(entry);
    } catch {
      throw new Error(`Invalid origin in FRONTEND_URL: "${entry}".`);
    }

    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      throw new Error(
        `Unsupported protocol in FRONTEND_URL origin: "${entry}". Expected http or https.`,
      );
    }

    if (parsed.username !== '' || parsed.password !== '' || entry.includes('@')) {
      throw new Error(
        `FRONTEND_URL origin must not contain credentials: "${entry}".`,
      );
    }

    if (parsed.pathname !== '/') {
      throw new Error(
        `FRONTEND_URL origin must not contain a path other than "/": "${entry}".`,
      );
    }

    if (parsed.search !== '' || entry.includes('?')) {
      throw new Error(
        `FRONTEND_URL origin must not contain a query string: "${entry}".`,
      );
    }

    if (parsed.hash !== '' || entry.includes('#')) {
      throw new Error(
        `FRONTEND_URL origin must not contain a fragment: "${entry}".`,
      );
    }

    if (!normalizedOrigins.includes(parsed.origin)) {
      normalizedOrigins.push(parsed.origin);
    }
  }

  return normalizedOrigins;
}

const nodeEnv = (process.env.NODE_ENV || 'development').trim().toLowerCase();

const env = Object.freeze({
  nodeEnv,
  isProduction: nodeEnv === 'production',
  port: parsePort(process.env.PORT),
  frontendOrigins: Object.freeze(parseFrontendOrigins(process.env.FRONTEND_URL)),
});

module.exports = {
  env,
  parsePort,
  parseFrontendOrigins,
};
