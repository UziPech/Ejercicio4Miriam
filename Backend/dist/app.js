"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.appConfig = void 0;
exports.createApp = createApp;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const compression_1 = __importDefault(require("compression"));
const dotenv_1 = require("dotenv");
const matrixRoutes_1 = require("./routes/matrixRoutes");
const errorMiddleware_1 = require("./middleware/errorMiddleware");
(0, dotenv_1.config)();
const appConfig = {
    maxMatrixSize: Number(process.env.MAX_MATRIX_SIZE) || 1000,
    defaultMatrixSize: Number(process.env.DEFAULT_MATRIX_SIZE) || 5,
    port: Number(process.env.PORT) || 3000,
    corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3001'
};
exports.appConfig = appConfig;
function createApp() {
    const app = (0, express_1.default)();
    app.use((0, helmet_1.default)());
    app.use((0, cors_1.default)({
        origin: appConfig.corsOrigin,
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
    }));
    app.use((0, morgan_1.default)('combined'));
    app.use((0, compression_1.default)());
    app.use(express_1.default.json({
        limit: '10mb',
        strict: true
    }));
    app.use(express_1.default.urlencoded({
        extended: true,
        limit: '10mb'
    }));
    app.use(errorMiddleware_1.jsonErrorHandler);
    app.use('/api/matrix', (0, matrixRoutes_1.createMatrixRoutes)(appConfig));
    app.get('/api/info', (req, res) => {
        res.json({
            success: true,
            data: {
                name: 'Matrix Diagonal API',
                version: '1.0.0',
                description: 'API para generación y manipulación de matrices diagonales',
                endpoints: {
                    'POST /api/matrix/diagonal': 'Crear matriz diagonal',
                    'POST /api/matrix/analyze': 'Analizar matriz existente',
                    'POST /api/matrix/batch': 'Crear múltiples matrices',
                    'POST /api/matrix/compare': 'Comparar dos matrices',
                    'POST /api/matrix/format': 'Formatear matriz para visualización',
                    'GET /api/matrix/suggested-sizes': 'Obtener tamaños sugeridos',
                    'GET /api/matrix/validate/:size': 'Validar tamaño de matriz',
                    'GET /api/matrix/health': 'Estado del servicio'
                },
                config: {
                    maxMatrixSize: appConfig.maxMatrixSize,
                    defaultMatrixSize: appConfig.defaultMatrixSize
                }
            },
            message: 'API funcionando correctamente',
            timestamp: new Date()
        });
    });
    app.get('/health', (req, res) => {
        res.json({
            success: true,
            data: {
                status: 'healthy',
                uptime: process.uptime(),
                timestamp: new Date(),
                memory: process.memoryUsage(),
                version: process.version
            },
            message: 'Servicio saludable',
            timestamp: new Date()
        });
    });
    app.use(errorMiddleware_1.notFoundHandler);
    app.use(errorMiddleware_1.errorHandler);
    return app;
}
//# sourceMappingURL=app.js.map