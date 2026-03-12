import express, { Request, Response } from 'express';
import cors from 'cors';
import { requestId } from './core/middleware/requestId';
import { routeName } from './core/middleware/routeName';
import { requestLogger } from './core/middleware/requestLogger';
import { db } from './db/postgres';
import { runQuery } from './db/query';
import { registerRoutes } from './routes';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use(requestId);
  app.use(routeName);
  app.use(requestLogger);

  registerRoutes(app);

  app.get('/health', async (_req: Request, res: Response) => {
    await runQuery('db-health', async () => {
      return db?.execute('SELECT 1');
    });

    res.json({
      status: 'ok',
    });
  });

  return app;
}
