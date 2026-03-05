import { logger } from './logger';
import { getContext } from './asyncContext';

export function getLogger(module: string) {
  const ctx = getContext();
  return logger.child({
    module,
    requestId: ctx?.requestId,
    route: ctx?.routeName,
  });
}
