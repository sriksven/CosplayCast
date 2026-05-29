import { z } from 'zod';

export const costumeCategorySchema = z.enum([
  'wig',
  'makeup',
  'clothing',
  'footwear',
  'prop',
  'accessories',
]);

export const difficultySchema = z.enum(['beginner', 'intermediate', 'advanced']);

export const costumeItemSchema = z.object({
  name: z.string().min(1),
  category: costumeCategorySchema,
  description: z.string().min(1),
  estimatedCostUsd: z.number().nonnegative(),
  difficulty: difficultySchema,
  notes: z.string().nullable(),
  buyLink: z.string().url().nullable().optional().default(null),
});

export const costumeItemsSchema = z.array(costumeItemSchema).min(1);

export type CostumeItem = z.infer<typeof costumeItemSchema>;
export type CostumeCategory = z.infer<typeof costumeCategorySchema>;
