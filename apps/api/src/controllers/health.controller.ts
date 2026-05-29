import type { RequestHandler } from 'express';
import { listProviders } from '../services/truefoundry/providerState';

export const healthController: RequestHandler = (_req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    services: {
      perfectCorp: 'mock',
      trueFoundry: listProviders().some((provider) => provider.enabled) ? 'ok' : 'degraded',
      storage: 'local',
      sessions: 'memory',
    },
  });
};
