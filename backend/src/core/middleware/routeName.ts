import { Request, Response, NextFunction } from 'express';
import { getContext } from '../asyncContext';

export function routeName(req: Request, _res: Response, next: NextFunction) {
  const ctx = getContext();

  if (ctx) {
    ctx.routeName = `${req.method} ${req.baseUrl}${req.route?.path ?? ''}`;
  }

  next();
}
