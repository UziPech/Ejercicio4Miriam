"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatrixController = void 0;
const MatrixService_1 = require("../services/MatrixService");
class MatrixController {
    matrixService;
    constructor(config) {
        this.matrixService = new MatrixService_1.MatrixService(config);
    }
    createDiagonalMatrix = async (req, res, next) => {
        try {
            const { size } = req.body;
            if (!size) {
                const response = {
                    success: false,
                    message: 'El campo "size" es requerido',
                    timestamp: new Date(),
                    errors: ['Debe proporcionar un tamaño para la matriz']
                };
                res.status(400).json(response);
                return;
            }
            const result = await this.matrixService.createDiagonalMatrix(Number(size));
            const response = {
                success: true,
                data: result,
                message: `Matriz diagonal ${result.size}x${result.size} creada exitosamente`,
                timestamp: new Date()
            };
            res.status(201).json(response);
        }
        catch (error) {
            next(error);
        }
    };
    analyzeMatrix = async (req, res, next) => {
        try {
            const { matrix } = req.body;
            if (!matrix || !Array.isArray(matrix)) {
                const response = {
                    success: false,
                    message: 'Debe proporcionar una matriz válida',
                    timestamp: new Date(),
                    errors: ['El campo "matrix" debe ser un array bidimensional']
                };
                res.status(400).json(response);
                return;
            }
            const result = await this.matrixService.getMatrixInfo(matrix);
            const statistics = this.matrixService.getMatrixStatistics(matrix);
            const response = {
                success: true,
                data: {
                    ...result,
                    statistics
                },
                message: 'Matriz analizada exitosamente',
                timestamp: new Date()
            };
            res.status(200).json(response);
        }
        catch (error) {
            next(error);
        }
    };
    createMatrixBatch = async (req, res, next) => {
        try {
            const { sizes } = req.body;
            if (!sizes || !Array.isArray(sizes) || sizes.length === 0) {
                const response = {
                    success: false,
                    message: 'Debe proporcionar un array de tamaños',
                    timestamp: new Date(),
                    errors: ['El campo "sizes" debe ser un array no vacío de números']
                };
                res.status(400).json(response);
                return;
            }
            const results = await this.matrixService.generateMatrixSeries(sizes.map(Number));
            const response = {
                success: true,
                data: results,
                message: `${results.length} matrices creadas exitosamente`,
                timestamp: new Date()
            };
            res.status(201).json(response);
        }
        catch (error) {
            next(error);
        }
    };
    compareMatrices = async (req, res, next) => {
        try {
            const { matrix1, matrix2 } = req.body;
            if (!matrix1 || !matrix2 || !Array.isArray(matrix1) || !Array.isArray(matrix2)) {
                const response = {
                    success: false,
                    message: 'Debe proporcionar dos matrices válidas',
                    timestamp: new Date(),
                    errors: ['Los campos "matrix1" y "matrix2" deben ser arrays bidimensionales']
                };
                res.status(400).json(response);
                return;
            }
            const comparison = this.matrixService.compareMatrices(matrix1, matrix2);
            const response = {
                success: true,
                data: comparison,
                message: 'Matrices comparadas exitosamente',
                timestamp: new Date()
            };
            res.status(200).json(response);
        }
        catch (error) {
            next(error);
        }
    };
    getSuggestedSizes = async (req, res, next) => {
        try {
            const sizes = this.matrixService.getSuggestedSizes();
            const response = {
                success: true,
                data: { sizes },
                message: 'Tamaños sugeridos obtenidos exitosamente',
                timestamp: new Date()
            };
            res.status(200).json(response);
        }
        catch (error) {
            next(error);
        }
    };
    formatMatrix = async (req, res, next) => {
        try {
            const { matrix, options = {} } = req.body;
            if (!matrix || !Array.isArray(matrix)) {
                const response = {
                    success: false,
                    message: 'Debe proporcionar una matriz válida',
                    timestamp: new Date(),
                    errors: ['El campo "matrix" debe ser un array bidimensional']
                };
                res.status(400).json(response);
                return;
            }
            const formatted = this.matrixService.formatMatrixForDisplay(matrix, options);
            const response = {
                success: true,
                data: {
                    formatted,
                    original: matrix
                },
                message: 'Matriz formateada exitosamente',
                timestamp: new Date()
            };
            res.status(200).json(response);
        }
        catch (error) {
            next(error);
        }
    };
    validateSize = async (req, res, next) => {
        try {
            const size = Number(req.params.size);
            const validation = this.matrixService.validateMatrixSize(size);
            const response = {
                success: validation.isValid,
                data: validation,
                message: validation.isValid
                    ? `Tamaño ${size} es válido`
                    : `Tamaño ${size} no es válido`,
                timestamp: new Date()
            };
            res.status(validation.isValid ? 200 : 400).json(response);
        }
        catch (error) {
            next(error);
        }
    };
    healthCheck = async (req, res, next) => {
        try {
            const response = {
                success: true,
                data: {
                    service: 'MatrixService',
                    status: 'healthy',
                    timestamp: new Date(),
                    version: '1.0.0',
                    uptime: process.uptime()
                },
                message: 'Servicio funcionando correctamente',
                timestamp: new Date()
            };
            res.status(200).json(response);
        }
        catch (error) {
            next(error);
        }
    };
}
exports.MatrixController = MatrixController;
//# sourceMappingURL=MatrixController.js.map