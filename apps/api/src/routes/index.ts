import { Router } from 'express';
import { analyzeController } from '../controllers/analyze.controller';
import { costumeController } from '../controllers/costume.controller';
import {
  listProvidersController,
  patchProviderController,
  resetProvidersController,
} from '../controllers/demo.controller';
import { healthController } from '../controllers/health.controller';
import { matchController } from '../controllers/match.controller';
import { previewController } from '../controllers/preview.controller';
import { getSessionController } from '../controllers/session.controller';
import { upload } from '../middleware/upload';

export const routes = Router();

routes.get('/health', healthController);
routes.post('/analyze', upload.single('photo'), analyzeController);
routes.post('/match', matchController);
routes.post('/costume', costumeController);
routes.post('/preview', previewController);
routes.get('/session/:sessionId', getSessionController);
routes.get('/demo/providers', listProvidersController);
routes.patch('/demo/providers', patchProviderController);
routes.post('/demo/providers/reset', resetProvidersController);
