import { z } from 'zod';
import { characterMatchSchema } from './CharacterMatch';
import { costumeItemSchema } from './CostumeItem';
import { faceProfileSchema } from './FaceProfile';
import { failoverEventSchema } from './Session';

export const analyzeResponseSchema = z.object({
  sessionId: z.string().uuid(),
  photoUrl: z.string(),
  faceProfile: faceProfileSchema,
});

export const matchResponseSchema = z.object({
  matches: z.array(characterMatchSchema),
  llmProvider: z.string(),
  failoverLog: z.array(failoverEventSchema),
});

export const costumeResponseSchema = z.object({
  costumeItems: z.array(costumeItemSchema),
  totalEstimatedCostUsd: z.number().nonnegative(),
});

export const previewResponseSchema = z.object({
  arPreviewUrl: z.string(),
  expiresAt: z.string().datetime(),
});

export type AnalyzeResponse = z.infer<typeof analyzeResponseSchema>;
export type MatchResponse = z.infer<typeof matchResponseSchema>;
export type CostumeResponse = z.infer<typeof costumeResponseSchema>;
export type PreviewResponse = z.infer<typeof previewResponseSchema>;
