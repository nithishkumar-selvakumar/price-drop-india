import { NextFunction, Request, Response } from 'express';
import { v4 as uuid } from 'uuid';
import { asyncContext, getContext } from '../asyncContext';

export function requestId(req: Request, res: Response, next: NextFunction) {
  const id = uuid();

  asyncContext.run({ requestId: id }, () => {
    res.setHeader('x-request-id', id);
    next();
  });
}
