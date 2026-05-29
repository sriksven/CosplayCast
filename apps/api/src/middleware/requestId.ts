import { nanoid } from 'nanoid';
import type { RequestHandler } from 'express';

declare global {
  namespace Express {
    interface Request {
      id: string;
    }
  }
}

export const requestId: RequestHandler = (req, res, next) => {
  req.id = nanoid();
  res.setHeader('X-Request-Id', req.id);
  next();
};
