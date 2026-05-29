import type { RequestHandler } from 'express';
import { z } from 'zod';
import { createArPreview } from '../services/perfectcorp/ar-overlay';
import { getSession, updateSession } from '../services/session/store';
import { config } from '../config';

const previewRequestSchema = z.object({
  sessionId: z.string().uuid(),
  characterName: z.string().min(1),
});

export const previewController: RequestHandler = async (req, res, next) => {
  try {
    const { sessionId, characterName } = previewRequestSchema.parse(req.body);
    const session = getSession(sessionId);
    const arPreviewUrl = await createArPreview(session.photoUrl, characterName);
    updateSession(sessionId, {
      arPreviewUrls: {
        ...session.arPreviewUrls,
        [characterName]: arPreviewUrl,
      },
    });

    res.json({
      arPreviewUrl,
      expiresAt: new Date(Date.now() + config.SESSION_TTL_SECONDS * 1000).toISOString(),
    });
  } catch (error) {
    next(error);
  }
};
