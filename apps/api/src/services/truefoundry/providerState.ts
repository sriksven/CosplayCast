import { config } from '../../config';

export type ProviderState = {
  id: string;
  enabled: boolean;
};

const providers: ProviderState[] = [
  { id: config.TRUEFOUNDRY_PRIMARY_MODEL, enabled: true },
  { id: config.TRUEFOUNDRY_FALLBACK_MODEL_1, enabled: true },
  { id: config.TRUEFOUNDRY_FALLBACK_MODEL_2, enabled: true },
];

export function listProviders(): ProviderState[] {
  return providers.map((provider) => ({ ...provider }));
}

export function setProviderEnabled(providerId: string, enabled: boolean): ProviderState[] {
  const provider = providers.find((candidate) => candidate.id === providerId);
  if (provider) {
    provider.enabled = enabled;
  }
  return listProviders();
}

export function resetProviders(): ProviderState[] {
  for (const provider of providers) {
    provider.enabled = true;
  }
  return listProviders();
}

export function getEnabledProviders(): ProviderState[] {
  return listProviders().filter((provider) => provider.enabled);
}
