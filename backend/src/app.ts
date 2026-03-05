import express, { Request, Response } from 'express';
import cors from 'cors';
import { requestId } from './core/middleware/requestId';
import { routeName } from './core/middleware/routeName';
import { requestLogger } from './core/middleware/requestLogger';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use(requestId);
  app.use(routeName);
  app.use(requestLogger);

  app.get('/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
    });
  });

  return app;
}
