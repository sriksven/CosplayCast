import type { CharacterMatch, CostumeItem, FaceProfile } from '@cosplaycast/shared-types';

const reference = (name: string) =>
  `https://placehold.co/640x900/25213d/fafafa/png?text=${encodeURIComponent(name)}&font=montserrat`;

export function buildMockMatches(faceProfile: FaceProfile): CharacterMatch[] {
  const warm = faceProfile.skinUndertone === 'warm';
  const round = faceProfile.faceShape === 'round' || faceProfile.faceShape === 'heart';
  const base: CharacterMatch[] = [
    {
      rank: 1,
      characterName: warm ? 'Mulan' : 'Sailor Mercury',
      franchise: warm ? 'Disney' : 'Sailor Moon',
      mediaType: warm ? 'film' : 'anime',
      matchReason: `${faceProfile.faceShape} face structure and ${faceProfile.eyeShape} eyes align well with this character's clean, expressive design.`,
      confidenceScore: 92,
      referenceImageUrl: reference(warm ? 'Mulan' : 'Sailor Mercury'),
      costumeItems: [],
    },
    {
      rank: 2,
      characterName: round ? 'Ochaco Uraraka' : 'Lara Croft',
      franchise: round ? 'My Hero Academia' : 'Tomb Raider',
      mediaType: round ? 'anime' : 'game',
      matchReason: `The ${faceProfile.skinTone} skin tone and ${faceProfile.eyeColor} eyes create a strong visual fit, with enough flexibility for makeup styling.`,
      confidenceScore: 88,
      referenceImageUrl: reference(round ? 'Ochaco Uraraka' : 'Lara Croft'),
      costumeItems: [],
    },
    {
      rank: 3,
      characterName: 'Princess Zelda',
      franchise: 'The Legend of Zelda',
      mediaType: 'game',
      matchReason: `Balanced proportions and ${faceProfile.notableFeatures[1] ?? 'expressive features'} suit Zelda's polished fantasy silhouette.`,
      confidenceScore: 84,
      referenceImageUrl: reference('Princess Zelda'),
      costumeItems: [],
    },
    {
      rank: 4,
      characterName: 'Raven',
      franchise: 'Teen Titans',
      mediaType: 'comic',
      matchReason: `The profile can carry Raven's sharper styling, especially with contrast makeup emphasizing the eyes and cheekbones.`,
      confidenceScore: 80,
      referenceImageUrl: reference('Raven'),
      costumeItems: [],
    },
    {
      rank: 5,
      characterName: 'Katara',
      franchise: 'Avatar: The Last Airbender',
      mediaType: 'tv',
      matchReason: `Warm, natural styling works well with the face profile, and the costume is recognizable without heavy prosthetics.`,
      confidenceScore: 77,
      referenceImageUrl: reference('Katara'),
      costumeItems: [],
    },
  ];

  return base;
}

export function buildMockCostumeItems(characterName: string): CostumeItem[] {
  return [
    {
      name: `${characterName} styled wig`,
      category: 'wig',
      description: 'Budget synthetic wig in the closest character color and length.',
      estimatedCostUsd: 28,
      difficulty: 'beginner',
      notes: 'Heat-resistant fibers make trimming and shaping easier.',
      buyLink: null,
    },
    {
      name: 'Base outfit pieces',
      category: 'clothing',
      description: 'Core top, bottoms, and layering pieces matched to the character palette.',
      estimatedCostUsd: 65,
      difficulty: 'beginner',
      notes: 'Start with thrifted basics before buying a full costume set.',
      buyLink: null,
    },
    {
      name: 'Character makeup kit',
      category: 'makeup',
      description: 'Eyeshadow, liner, and contour products to emphasize the character silhouette.',
      estimatedCostUsd: 22,
      difficulty: 'intermediate',
      notes: 'Use reference images to keep the look readable in photos.',
      buyLink: null,
    },
    {
      name: 'Signature accessory',
      category: 'accessories',
      description: 'Recognizable jewelry, belt, headpiece, or accent that anchors the cosplay.',
      estimatedCostUsd: 18,
      difficulty: 'beginner',
      notes: null,
      buyLink: null,
    },
    {
      name: 'Footwear match',
      category: 'footwear',
      description: 'Comfortable shoes or boots close to the character design for convention wear.',
      estimatedCostUsd: 42,
      difficulty: 'beginner',
      notes: 'Prioritize walkability over exact screen accuracy.',
      buyLink: null,
    },
  ];
}
