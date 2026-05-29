import { config } from '../../config';
import { ApiError } from '../../models/ApiError';
import { slugify } from '../../utils/slugs';

export async function createArPreview(photoUrl: string, characterName: string): Promise<string> {
  if (config.PERFECT_CORP_MODE === 'live') {
    throw new ApiError(
      501,
      'PERFECT_CORP_AR_LIVE_NOT_IMPLEMENTED',
      'Live Perfect Corp AR overlay calls need to be wired with the approved endpoint contract.',
    );
  }

  const text = encodeURIComponent(`${characterName} AR preview`);
  return `https://placehold.co/900x1200/171717/f7f0ff/png?text=${text}&font=montserrat&source=${encodeURIComponent(photoUrl)}`;
}
