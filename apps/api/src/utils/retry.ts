export type RetryOptions = {
  attempts?: number;
  baseDelayMs?: number;
  retryableStatusCodes?: number[];
};

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function retry<T>(
  operation: () => Promise<T>,
  options: RetryOptions = {},
): Promise<T> {
  const attempts = options.attempts ?? 3;
  const baseDelayMs = options.baseDelayMs ?? 100;
  const retryableStatusCodes = options.retryableStatusCodes ?? [429, 500, 502, 503, 504];

  let lastError: unknown;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
      const statusCode =
        typeof error === 'object' && error ? Number((error as { status?: number }).status) : 0;
      const retryable = statusCode === 0 || retryableStatusCodes.includes(statusCode);
      if (attempt === attempts || !retryable) {
        throw error;
      }
      const jitter = 0.8 + Math.random() * 0.4;
      await sleep(baseDelayMs * 2 ** (attempt - 1) * jitter);
    }
  }

  throw lastError;
}
