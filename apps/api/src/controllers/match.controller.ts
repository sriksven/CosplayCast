import type { RequestHandler } from 'express';
import { z } from 'zod';
import { matchCharacters } from '../services/truefoundry/gateway';
import { addFailoverEvents, getSession, updateSession } from '../services/session/store';
import { ApiError } from '../models/ApiError';

const matchRequestSchema = z.object({
  sessionId: z.string().uuid(),
});

export const matchController: RequestHandler = async (req, res, next) => {
  try {
    const { sessionId } = matchRequestSchema.parse(req.body);
    const session = getSession(sessionId);

    if (!session.faceProfile) {
      throw new ApiError(409, 'FACE_PROFILE_MISSING', 'Analyze a photo before requesting matches.');
    }

    const result = await matchCharacters(session.faceProfile);
    addFailoverEvents(sessionId, result.failoverLog);
    const updated = updateSession(sessionId, {
      matches: result.data,
      llmProvider: result.provider,
    });

    res.json({
      matches: updated.matches,
      llmProvider: updated.llmProvider,
      failoverLog: updated.failoverLog,
    });
  } catch (error) {
    next(error);
  }
};
