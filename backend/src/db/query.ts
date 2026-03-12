import { configs } from '../core/configs';
import { getLogger } from '../core/getLogger';

export async function runQuery<T>(
  queryName: string,
  fn: () => Promise<T>,
): Promise<T> {
  const log = getLogger('db-query');
  const start = performance.now();

  try {
    const result = await fn();

    const duration = performance.now() - start;

    if (duration > configs.database.slowQueryThreshold) {
      log.warn({ queryName, duration }, 'Slow query detected');
    } else {
      log.debug({ queryName, duration }, 'Query executed');
    }

    return result;
  } catch (error) {
    log.error({ queryName, error }, 'Query execution failed');

    throw error;
  }
}
