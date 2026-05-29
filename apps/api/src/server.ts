import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import pinoHttp from 'pino-http';
import { createServer } from 'node:http';
import { config } from './config';
import { errorHandler } from './middleware/errorHandler';
import { requestId } from './middleware/requestId';
import { routes } from './routes';
import { cleanupExpiredSessions } from './services/session/store';
import { logger } from './utils/logger';

export function createApp() {
  const app = express();

  app.use(helmet({ crossOriginResourcePolicy: false }));
  app.use(
    cors({
      origin: config.CORS_ORIGIN,
    }),
  );
  app.use(requestId);
  app.use(pinoHttp({ logger }));
  app.use(express.json({ limit: '1mb' }));
  app.use('/uploads', express.static('/tmp/cosplaycast'));
  app.use(
    rateLimit({
      windowMs: 60_000,
      limit: 30,
      standardHeaders: true,
      legacyHeaders: false,
    }),
  );

  app.use(routes);
  app.use((_req, res) => {
    res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Endpoint not found.' } });
  });
  app.use(errorHandler);

  return app;
}

if (process.env.NODE_ENV !== 'test') {
  const server = createServer(createApp());
  server.listen(config.PORT, () => {
    logger.info({ port: config.PORT }, 'CosplayCast API listening');
  });

  setInterval(cleanupExpiredSessions, 30 * 60 * 1000).unref();
}
