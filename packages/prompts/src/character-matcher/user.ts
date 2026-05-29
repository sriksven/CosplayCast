import type { FaceProfile } from '@cosplaycast/shared-types';

export function buildCharacterMatcherUserPrompt(faceProfile: FaceProfile): string {
  return `Here is the face profile to match:\n\n${JSON.stringify(faceProfile, null, 2)}\n\nReturn the top 5 character matches as a JSON array.`;
}
