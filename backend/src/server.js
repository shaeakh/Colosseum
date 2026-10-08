import app from './app.js';
import { config } from './config/environment.js';

const server = app.listen(config.port, () => {
  console.log(`===============================================`);
  console.log(`🚀 Colosseum Backend running on port ${config.port}`);
  console.log(`📡 Environment: ${config.nodeEnv}`);
  console.log(`🔗 Base URL: http://localhost:${config.port}`);
  console.log(`🩺 Health check: http://localhost:${config.port}${config.apiPrefix}/health`);
  console.log(`===============================================`);
});

const handleShutdown = (signal) => {
  console.log(`\nReceived ${signal}. Shutting down gracefully...`);
  server.close(() => {
    console.log('Server closed. Process terminated.');
    process.exit(0);
  });
};

process.on('SIGINT', () => handleShutdown('SIGINT'));
process.on('SIGTERM', () => handleShutdown('SIGTERM'));

export default server;
