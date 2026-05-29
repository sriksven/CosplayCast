import type { RequestHandler } from 'express';
import { getSession } from '../services/session/store';

export const getSessionController: RequestHandler = (req, res, next) => {
  try {
    res.json(getSession(req.params.sessionId ?? ''));
  } catch (error) {
    next(error);
  }
};
