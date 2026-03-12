import { Request, Response, NextFunction } from 'express';
import { getLogger } from '../getLogger';

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const log = getLogger('http');
  const start = performance.now();

  log.info(
    {
      method: req.method,
      url: req.originalUrl,
    },
    'Request started',
  );

  res.on('finish', () => {
    const duration = performance.now() - start;

    if (duration > 1000) {
      log.warn(
        { method: req.method, url: req.originalUrl, duration },
        'Slow request detected',
      );
    }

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
