import { createHash } from 'node:crypto';
import type { FaceProfile } from '@cosplaycast/shared-types';
import { config } from '../../config';
import { ApiError } from '../../models/ApiError';
import { buildMockFaceProfile } from './parsers';

export async function analyzeFace(buffer: Buffer): Promise<FaceProfile> {
  if (buffer.length === 0) {
    throw new ApiError(400, 'EMPTY_UPLOAD', 'The uploaded image was empty.');
  }

  if (config.PERFECT_CORP_MODE === 'live') {
    throw new ApiError(
      501,
      'PERFECT_CORP_LIVE_NOT_IMPLEMENTED',
      'Live Perfect Corp calls are intentionally isolated behind this service and need endpoint credentials wired in.',
    );
  }

  const hash = createHash('sha256').update(buffer).digest('hex');
  const seed = Number.parseInt(hash.slice(0, 8), 16);
  return buildMockFaceProfile(seed);
}
