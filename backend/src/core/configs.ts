import { env } from './env';

export const configs = {
  app: {
    name: 'price-drop-india',
    env: env.NODE_ENV,
    port: env?.PORT,
    isDev: env?.NODE_ENV === 'development',
    isProd: env?.NODE_ENV === 'production',
  },
  database: {
    url: env?.DATABASE_URL,
    poolSize: 10,
    idleTimeout: 20,
    connectTimeout: 10,
    slowQueryThreshold: 200, // ms
    longQueryThreshold: 10000, // ms
  },
  logger: {
    level: env?.LOG_LEVEL,
  },
  ai: {
    geminiKey: env?.GEMINI_API_KEY,
    openAIKey: env?.OPENAI_API_KEY,
  },
} as const;
