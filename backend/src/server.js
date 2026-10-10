import app from './app.js';
import { config } from './config/environment.js';
import { connectDB, disconnectDB } from './config/database.js';
import { autoSeedIfEmpty } from './scripts/seedDatabase.js';

let server;

const startServer = async () => {
  try {
    await connectDB();
    await autoSeedIfEmpty();

    server = app.listen(config.port, () => {
      console.log(`===============================================`);
      console.log(`🚀 Colosseum Backend running on port ${config.port}`);
      console.log(`📡 Environment: ${config.nodeEnv}`);
      console.log(`🔗 Base URL: http://localhost:${config.port}`);
      console.log(`🩺 Health check: http://localhost:${config.port}${config.apiPrefix}/health`);
      console.log(
        `📦 Tour Bundle: http://localhost:${config.port}${config.apiPrefix}/tours/bundle`
      );
      console.log(`===============================================`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

const handleShutdown = async (signal) => {
  console.log(`\nReceived ${signal}. Shutting down gracefully...`);
  if (server) {
    server.close(async () => {
      await disconnectDB();
      console.log('Server closed. Process terminated.');
      process.exit(0);
    });
  } else {
    await disconnectDB();
    process.exit(0);
  }
};

process.on('SIGINT', () => handleShutdown('SIGINT'));
process.on('SIGTERM', () => handleShutdown('SIGTERM'));

startServer();

export default app;
