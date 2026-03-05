import { Request, Response, NextFunction } from 'express';
import { getLogger } from '../getLogger';

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const log = getLogger('http');
  const start = performance.now();

  res.on('finish', () => {
    const duration = performance.now() - start;

    log.info(
      {
        method: req.method,
        url: req.originalUrl,
        status: res.statusCode,
        duration,
      },
      'Request completed',
    );
  });
  next();
}
