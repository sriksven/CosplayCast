import { z } from 'zod';

export const faceShapeSchema = z.enum(['oval', 'round', 'square', 'heart', 'oblong', 'diamond']);
export const skinToneSchema = z.enum(['fair', 'light', 'medium', 'tan', 'deep']);
export const skinUndertoneSchema = z.enum(['warm', 'cool', 'neutral']);

export const faceProfileSchema = z.object({
  faceShape: faceShapeSchema,
  skinTone: skinToneSchema,
  skinUndertone: skinUndertoneSchema,
  eyeColor: z.string().min(1),
  eyeShape: z.string().min(1),
  notableFeatures: z.array(z.string().min(1)),
  symmetryScore: z.number().min(0).max(1),
  rawApiResponse: z.unknown().optional(),
});

export type FaceProfile = z.infer<typeof faceProfileSchema>;
