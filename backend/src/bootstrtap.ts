import { createApp } from './app';
import { logger } from './core/logger';

export async function bootstrap() {
  logger.info('Starting analytics backend...');

  // 1. connect to db

  // 2. connect to redis( future)

  // 3. create app
  const app = createApp();

  // 4. start server
  const port = process.env.PORT || 4000;
  const server = app.listen(port, () => {
    logger.info(`Server is running on port ${port}`);
  });

  const shutdown = async () => {
    logger.info('Shutting down server...');
    //  await pool.end();
    server.close(() => {
      logger.info('HTTP server closed.');
      process.exit(0); // exit with success code
    });
  };
  process.on('SIGINT', shutdown); //  signal interrupt (Ctrl+C)
  process.on('SIGTERM', shutdown); // termination signal (e.g., from Docker or Kubernetes)

  return app;
}
