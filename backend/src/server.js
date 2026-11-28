const http = require('node:http');
const { env } = require('./config/env');
const app = require('./app');

function startServer() {
  const server = http.createServer(app);

  server.listen(env.port, () => {
    console.log(
      `[SmartTask Backend] Listening on port ${env.port} (${env.nodeEnv}) | Allowed CORS origin(s): ${env.frontendOrigins.join(', ')}`,
    );
  });

  server.on('error', (err) => {
    console.error('[SmartTask Backend] Server startup error:', err.message);
    process.exit(1);
  });

  const shutdown = (signal) => {
    console.log(`[SmartTask Backend] Received ${signal}. Closing HTTP server...`);
    server.close((closeErr) => {
      if (closeErr) {
        console.error('[SmartTask Backend] Error during server shutdown:', closeErr);
        process.exit(1);
      }
      process.exit(0);
    });

    const forceTimer = setTimeout(() => {
      console.error('[SmartTask Backend] Forced shutdown after timeout.');
      process.exit(1);
    }, 5000);
    forceTimer.unref();
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));

  return server;
}

if (require.main === module) {
  startServer();
}

module.exports = { startServer };
