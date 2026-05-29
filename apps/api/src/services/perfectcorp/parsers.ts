import { faceProfileSchema, type FaceProfile } from '@cosplaycast/shared-types';

const faceShapes = ['oval', 'round', 'square', 'heart', 'oblong', 'diamond'] as const;
const skinTones = ['fair', 'light', 'medium', 'tan', 'deep'] as const;
const undertones = ['warm', 'cool', 'neutral'] as const;
const eyeShapes = ['almond', 'round', 'hooded', 'upturned', 'monolid'];

export function buildMockFaceProfile(seed: number): FaceProfile {
  return faceProfileSchema.parse({
    faceShape: faceShapes[seed % faceShapes.length],
    skinTone: skinTones[(seed + 2) % skinTones.length],
    skinUndertone: undertones[(seed + 1) % undertones.length],
    eyeColor: ['brown', 'hazel', 'blue', 'green', 'gray'][seed % 5],
    eyeShape: eyeShapes[(seed + 3) % eyeShapes.length],
    notableFeatures: ['balanced proportions', 'expressive eyes', 'defined cheekbones'],
    symmetryScore: Number((0.78 + (seed % 15) / 100).toFixed(2)),
    rawApiResponse: {
      provider: 'mock-perfect-corp',
      seed,
    },
  });
}
