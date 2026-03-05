import { createApp } from './app';
import { configs } from './core/configs';
import { logger } from './core/logger';
import './db/postgres';
import { closeDatabase, connectDatabase } from './db/postgres';

export async function bootstrap() {
  logger.info({ appName: configs.app.name }, 'Started!');

  logger.info(
    configs.app.isDev
      ? {
          env: configs.app.env,
          port: configs.app.port,
          node: process.version,
        }
      : {},
    'Bootstrapping application',
  );

  // 1. connect to db
  await connectDatabase();

  // 2. connect to redis( future)

  // 3. create app
  const app = createApp();

  // 4. start server
  const port = configs.app.port || 4000;
  const server = app.listen(port, () => {
    logger.info({ port }, 'Server started');
  });

  const shutdown = async () => {
    logger.info('Shutting down server...');

    server.close(async () => {
      logger.info('HTTP server closed.');

      await closeDatabase();
      process.exit(0); // exit with success code
    });
  };
  process.on('SIGINT', shutdown); //  signal interrupt (Ctrl+C)
  process.on('SIGTERM', shutdown); // termination signal (e.g., from Docker or Kubernetes)

  return app;
}
