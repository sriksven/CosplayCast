import type { RequestHandler } from 'express';
import { analyzeFace } from '../services/perfectcorp/face-analysis';
import { createSession } from '../services/session/store';
import { storeLocalFile } from '../services/storage/local';
import { ApiError } from '../models/ApiError';

export const analyzeController: RequestHandler = async (req, res, next) => {
  try {
    const file = req.file;
    if (!file) {
      throw new ApiError(
        400,
        'PHOTO_REQUIRED',
        'Upload a photo using the multipart field named photo.',
      );
    }

    const photoUrl = await storeLocalFile(file.buffer, file.originalname);
    const faceProfile = await analyzeFace(file.buffer);
    const session = createSession(photoUrl, faceProfile);

    res.status(201).json({
      sessionId: session.sessionId,
      photoUrl,
      faceProfile,
    });
  } catch (error) {
    next(error);
  }
};
