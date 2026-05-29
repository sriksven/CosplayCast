import type { RequestHandler } from 'express';
import { z } from 'zod';
import { generateCostume } from '../services/truefoundry/gateway';
import { addFailoverEvents, attachCostumes, updateSession } from '../services/session/store';

const costumeRequestSchema = z.object({
  sessionId: z.string().uuid(),
  characterName: z.string().min(1),
  franchise: z.string().min(1).optional(),
});

export const costumeController: RequestHandler = async (req, res, next) => {
  try {
    const { sessionId, characterName } = costumeRequestSchema.parse(req.body);
    const result = await generateCostume(characterName);
    addFailoverEvents(sessionId, result.failoverLog);
    attachCostumes(sessionId, characterName, result.data);
    updateSession(sessionId, { llmProvider: result.provider });

    res.json({
      costumeItems: result.data,
      totalEstimatedCostUsd: result.data.reduce((sum, item) => sum + item.estimatedCostUsd, 0),
    });
  } catch (error) {
    next(error);
  }
};
