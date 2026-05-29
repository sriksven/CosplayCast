import {
  characterMatchesSchema,
  costumeItemsSchema,
  type CharacterMatch,
  type CostumeItem,
} from '@cosplaycast/shared-types';

function stripCodeFence(raw: string): string {
  return raw
    .trim()
    .replace(/^```(?:json)?/i, '')
    .replace(/```$/i, '')
    .trim();
}

export function parseCharacterMatches(raw: string): CharacterMatch[] {
  return characterMatchesSchema.parse(JSON.parse(stripCodeFence(raw)));
}

export function parseCostumeItems(raw: string): CostumeItem[] {
  return costumeItemsSchema.parse(JSON.parse(stripCodeFence(raw)));
}
