import axios from 'axios';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3001',
  timeout: 30_000,
});

export function apiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.error?.message;
    return typeof message === 'string' ? message : error.message;
  }
  return error instanceof Error ? error.message : 'Unexpected error';
}
