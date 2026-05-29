import type { RequestHandler } from 'express';
import { z } from 'zod';
import { config } from '../config';
import { ApiError } from '../models/ApiError';
import {
  listProviders,
  resetProviders,
  setProviderEnabled,
} from '../services/truefoundry/providerState';

const patchSchema = z.object({
  providerId: z.string(),
  enabled: z.boolean(),
});

function assertDemoSecret(req: Parameters<RequestHandler>[0]) {
  if (req.header('X-Demo-Secret') !== config.DEMO_SECRET) {
    throw new ApiError(401, 'DEMO_SECRET_REQUIRED', 'A valid demo secret is required.');
  }
}

export const listProvidersController: RequestHandler = (_req, res) => {
  res.json({ providers: listProviders() });
};

export const patchProviderController: RequestHandler = (req, res, next) => {
  try {
    assertDemoSecret(req);
    const { providerId, enabled } = patchSchema.parse(req.body);
    res.json({ providers: setProviderEnabled(providerId, enabled) });
  } catch (error) {
    next(error);
  }
};

export const resetProvidersController: RequestHandler = (req, res, next) => {
  try {
    assertDemoSecret(req);
    res.json({ providers: resetProviders() });
  } catch (error) {
    next(error);
  }
};
