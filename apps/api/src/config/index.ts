import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  PORT: z.coerce.number().default(3001),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  CORS_ORIGIN: z.string().default('http://localhost:5173'),
  SESSION_TTL_SECONDS: z.coerce.number().default(3600),
  PERFECT_CORP_MODE: z.enum(['mock', 'live']).default('mock'),
  PERFECT_CORP_API_KEY: z.string().optional(),
  PERFECT_CORP_BASE_URL: z.string().optional(),
  TRUEFOUNDRY_MODE: z.enum(['mock', 'live']).default('mock'),
  TRUEFOUNDRY_API_KEY: z.string().optional(),
  TRUEFOUNDRY_GATEWAY_URL: z.string().optional(),
  TRUEFOUNDRY_PRIMARY_MODEL: z.string().default('claude-sonnet-4-20250514'),
  TRUEFOUNDRY_FALLBACK_MODEL_1: z.string().default('gpt-4o'),
  TRUEFOUNDRY_FALLBACK_MODEL_2: z.string().default('gemini-1.5-pro'),
  DEMO_SECRET: z.string().default('dev-demo-secret'),
});

export const config = envSchema.parse(process.env);
