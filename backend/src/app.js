import express from 'express';
import cors from 'cors';
import { config } from './config/environment.js';
import { requestLogger } from './middleware/requestLogger.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';
import apiRouter from './routes/index.js';

const app = express();

// Middlewares
app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

// Base route
app.get('/', (req, res) => {
  res.json({
    name: 'Colosseum Audio Tour Backend API',
    version: '1.0.0',
    documentation: `${config.apiPrefix}/health`,
    status: 'running',
  });
});

// Mount API routes
app.use(config.apiPrefix, apiRouter);

// 404 & Error handlers
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
