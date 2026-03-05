import pino from 'pino';
import { configs } from './configs';

export const logger = pino({
  level: configs.logger.level || 'info',
  base: undefined,
  timestamp: pino.stdTimeFunctions.isoTime,
});
