/**
 * Rutas para operaciones de matrices
 */

import { Router } from 'express';
import { MatrixController } from '../controllers/MatrixController';
import { AppConfig } from '../types';

export function createMatrixRoutes(config: AppConfig): Router {
  const router = Router();
  const matrixController = new MatrixController(config);

  // Rutas principales
  router.post('/diagonal', matrixController.createDiagonalMatrix);
  router.post('/analyze', matrixController.analyzeMatrix);
  router.post('/batch', matrixController.createMatrixBatch);
  router.post('/compare', matrixController.compareMatrices);
  router.post('/format', matrixController.formatMatrix);
  
  // Rutas de información
  router.get('/suggested-sizes', matrixController.getSuggestedSizes);
  router.get('/validate/:size', matrixController.validateSize);
  router.get('/health', matrixController.healthCheck);

  return router;
}

export default createMatrixRoutes;