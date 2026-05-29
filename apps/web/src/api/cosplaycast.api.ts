import type {
  AnalyzeResponse,
  CostumeResponse,
  MatchResponse,
  PreviewResponse,
  Session,
} from '@cosplaycast/shared-types';
import type { Provider } from '../types/domain';
import { apiClient } from './client';

export async function analyzePhoto(file: File): Promise<AnalyzeResponse> {
  const body = new FormData();
  body.append('photo', file);
  const response = await apiClient.post<AnalyzeResponse>('/analyze', body);
  return response.data;
}

export async function matchCharacters(sessionId: string): Promise<MatchResponse> {
  const response = await apiClient.post<MatchResponse>('/match', { sessionId });
  return response.data;
}

export async function getCostume(
  sessionId: string,
  characterName: string,
  franchise: string,
): Promise<CostumeResponse> {
  const response = await apiClient.post<CostumeResponse>('/costume', {
    sessionId,
    characterName,
    franchise,
  });
  return response.data;
}

export async function getPreview(
  sessionId: string,
  characterName: string,
): Promise<PreviewResponse> {
  const response = await apiClient.post<PreviewResponse>('/preview', { sessionId, characterName });
  return response.data;
}

export async function getSession(sessionId: string): Promise<Session> {
  const response = await apiClient.get<Session>(`/session/${sessionId}`);
  return response.data;
}

export async function listProviders(): Promise<Provider[]> {
  const response = await apiClient.get<{ providers: Provider[] }>('/demo/providers');
  return response.data.providers;
}

export async function setProvider(providerId: string, enabled: boolean): Promise<Provider[]> {
  const response = await apiClient.patch<{ providers: Provider[] }>(
    '/demo/providers',
    { providerId, enabled },
    { headers: { 'X-Demo-Secret': import.meta.env.VITE_DEMO_SECRET ?? 'dev-demo-secret' } },
  );
  return response.data.providers;
}

export async function resetProviders(): Promise<Provider[]> {
  const response = await apiClient.post<{ providers: Provider[] }>(
    '/demo/providers/reset',
    {},
    { headers: { 'X-Demo-Secret': import.meta.env.VITE_DEMO_SECRET ?? 'dev-demo-secret' } },
  );
  return response.data.providers;
}
