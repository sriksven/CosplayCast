import { z } from 'zod';
import { characterMatchSchema } from './CharacterMatch';
import { faceProfileSchema } from './FaceProfile';

export const failoverEventSchema = z.object({
  timestamp: z.string().datetime(),
  attemptedProvider: z.string(),
  errorCode: z.string(),
  errorMessage: z.string(),
  fallbackProvider: z.string(),
  latencyMs: z.number().nonnegative(),
});

export const sessionSchema = z.object({
  sessionId: z.string().uuid(),
  photoUrl: z.string(),
  faceProfile: faceProfileSchema.nullable(),
  matches: z.array(characterMatchSchema),
  arPreviewUrls: z.record(z.string()),
  llmProvider: z.string(),
  failoverLog: z.array(failoverEventSchema),
  createdAt: z.string().datetime(),
  expiresAt: z.string().datetime(),
});

export type FailoverEvent = z.infer<typeof failoverEventSchema>;
export type Session = z.infer<typeof sessionSchema>;
