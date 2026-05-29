import { z } from 'zod';
import { costumeItemSchema } from './CostumeItem';

export const mediaTypeSchema = z.enum(['anime', 'game', 'film', 'tv', 'comic', 'other']);

export const characterMatchSchema = z.object({
  rank: z.number().int().min(1).max(5),
  characterName: z.string().min(1),
  franchise: z.string().min(1),
  mediaType: mediaTypeSchema,
  matchReason: z.string().min(1),
  confidenceScore: z.number().int().min(0).max(100),
  referenceImageUrl: z.string().url(),
  costumeItems: z.array(costumeItemSchema).default([]),
});

export const characterMatchesSchema = z.array(characterMatchSchema).length(5);

export type CharacterMatch = z.infer<typeof characterMatchSchema>;
export type MediaType = z.infer<typeof mediaTypeSchema>;
