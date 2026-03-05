import postgres, { Sql } from 'postgres';
import { drizzle, PostgresJsDatabase } from 'drizzle-orm/postgres-js';

import { configs } from '../core/configs';
import { getLogger } from '../core/getLogger';

const log = getLogger('database');

let client: Sql | undefined;
export let db: PostgresJsDatabase | undefined;

export async function connectDatabase() {
  if (db) {
    log.warn('Database already initialized');
    return;
  }

  if (!configs.database.url) {
    throw new Error('DATABASE_URL not configured');
  }

  try {
    client = postgres(configs.database.url, {
      max: configs.database.poolSize,
      ssl: {
        rejectUnauthorized: false,
      },
      idle_timeout: configs.database.idleTimeout,
      connect_timeout: configs.database.connectTimeout,
      prepare: false,
    });

    db = drizzle(client);

    // health check
    await client`SELECT 1`;

    log.info('Database connected');
  } catch (error) {
    log.error({ error }, 'Database connection failed');
    throw error;
  }
}

export async function closeDatabase() {
  if (!client) return;

  await client.end();

  log.info('Database connection closed');
}
