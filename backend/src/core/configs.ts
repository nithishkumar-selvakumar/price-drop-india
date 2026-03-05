import { env } from './env';

export const configs = {
  app: {
    name: 'price-drop-india',
    env: env.NODE_ENV,
    port: env?.PORT,
    isDev: env?.NODE_ENV === 'development',
    isProd: env?.NODE_ENV === 'production',
  },
  db: {
    url: env?.DATABASE_URL,
    poolSize: 10, // because of neon  the poolsize will be 10 by default, you can adjust it based on your needs
    statementTimeout: 5000, // ms (server-side timeout)
    slowQueryThreshold: 200, // ms (log if slower)
    longQueryThreshold: 10000, // ms (log as error if slower)
  },
  logger: {
    level: env?.LOG_LEVEL,
  },
} as const;
