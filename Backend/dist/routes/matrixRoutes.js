"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMatrixRoutes = createMatrixRoutes;
const express_1 = require("express");
const MatrixController_1 = require("../controllers/MatrixController");
function createMatrixRoutes(config) {
    const router = (0, express_1.Router)();
    const matrixController = new MatrixController_1.MatrixController(config);
    router.post('/diagonal', matrixController.createDiagonalMatrix);
    router.post('/analyze', matrixController.analyzeMatrix);
    router.post('/batch', matrixController.createMatrixBatch);
    router.post('/compare', matrixController.compareMatrices);
    router.post('/format', matrixController.formatMatrix);
    router.get('/suggested-sizes', matrixController.getSuggestedSizes);
    router.get('/validate/:size', matrixController.validateSize);
    router.get('/health', matrixController.healthCheck);
    return router;
}
exports.default = createMatrixRoutes;
//# sourceMappingURL=matrixRoutes.js.map