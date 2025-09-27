"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = void 0;
exports.startServer = startServer;
const app_1 = require("./app");
Object.defineProperty(exports, "createApp", { enumerable: true, get: function () { return app_1.createApp; } });
function startServer() {
    const app = (0, app_1.createApp)();
    const server = app.listen(app_1.appConfig.port, () => {
        console.log(`
🚀 Servidor Matrix API iniciado exitosamente!
📍 Puerto: ${app_1.appConfig.port}
🌐 URL: http://localhost:${app_1.appConfig.port}
📊 API Info: http://localhost:${app_1.appConfig.port}/api/info
❤️  Health: http://localhost:${app_1.appConfig.port}/health
🔧 Configuración:
   - Tamaño máximo de matriz: ${app_1.appConfig.maxMatrixSize}
   - Tamaño por defecto: ${app_1.appConfig.defaultMatrixSize}
   - CORS origen: ${app_1.appConfig.corsOrigin}
   
📚 Endpoints principales:
   POST /api/matrix/diagonal - Crear matriz diagonal
   POST /api/matrix/analyze - Analizar matriz
   GET  /api/matrix/health - Estado del servicio
   
🎯 ¡Listo para generar matrices diagonales!
    `);
    });
    process.on('SIGTERM', () => {
        console.log('SIGTERM recibido. Cerrando servidor...');
        server.close(() => {
            console.log('Servidor cerrado exitosamente');
            process.exit(0);
        });
    });
    process.on('SIGINT', () => {
        console.log('SIGINT recibido. Cerrando servidor...');
        server.close(() => {
            console.log('Servidor cerrado exitosamente');
            process.exit(0);
        });
    });
    process.on('uncaughtException', (error) => {
        console.error('Error no capturado:', error);
        process.exit(1);
    });
    process.on('unhandledRejection', (reason, promise) => {
        console.error('Promesa rechazada no manejada en:', promise, 'razón:', reason);
        process.exit(1);
    });
}
if (require.main === module) {
    startServer();
}
//# sourceMappingURL=index.js.map