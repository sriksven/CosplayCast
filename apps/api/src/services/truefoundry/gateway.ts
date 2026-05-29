import type { FaceProfile, FailoverEvent } from '@cosplaycast/shared-types';
import { ApiError } from '../../models/ApiError';
import { getEnabledProviders, listProviders } from './providerState';
import { buildMockCostumeItems, buildMockMatches } from './mockData';

export type GatewayResult<T> = {
  data: T;
  provider: string;
  failoverLog: FailoverEvent[];
};

async function runWithFallback<T>(
  operation: (providerId: string) => Promise<T>,
): Promise<GatewayResult<T>> {
  const allProviders = listProviders();
  const enabledProviders = getEnabledProviders();
  const failoverLog: FailoverEvent[] = [];

  if (enabledProviders.length === 0) {
    throw new ApiError(503, 'LLM_UNAVAILABLE', 'All LLM providers are disabled in the demo panel.');
  }

  for (const provider of allProviders) {
    const startedAt = Date.now();
    if (!provider.enabled) {
      const fallbackProvider =
        enabledProviders.find((candidate) => candidate.id !== provider.id)?.id ?? 'none';
      failoverLog.push({
        timestamp: new Date().toISOString(),
        attemptedProvider: provider.id,
        errorCode: 'PROVIDER_DISABLED',
        errorMessage: `${provider.id} is disabled by the chaos panel.`,
        fallbackProvider,
        latencyMs: Date.now() - startedAt,
      });
      continue;
    }

    try {
      return {
        data: await operation(provider.id),
        provider: provider.id,
        failoverLog,
      };
    } catch (error) {
      const fallbackProvider =
        enabledProviders.find((candidate) => candidate.id !== provider.id)?.id ?? 'none';
      failoverLog.push({
        timestamp: new Date().toISOString(),
        attemptedProvider: provider.id,
        errorCode: 'PROVIDER_ERROR',
        errorMessage: error instanceof Error ? error.message : 'Unknown provider failure',
        fallbackProvider,
        latencyMs: Date.now() - startedAt,
      });
    }
  }

  throw new ApiError(503, 'LLM_UNAVAILABLE', 'No LLM provider could complete the request.');
}

export function matchCharacters(faceProfile: FaceProfile) {
  return runWithFallback(async () => buildMockMatches(faceProfile));
}

export function generateCostume(characterName: string) {
  return runWithFallback(async () => buildMockCostumeItems(characterName));
}
