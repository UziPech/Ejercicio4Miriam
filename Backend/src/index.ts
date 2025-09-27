/**
 * Punto de entrada de la aplicación
 */

import { createApp, appConfig } from './app';

/**
 * Inicia el servidor
 */
function startServer(): void {
  const app = createApp();
  
  const server = app.listen(appConfig.port, () => {
    console.log(`
🚀 Servidor Matrix API iniciado exitosamente!
📍 Puerto: ${appConfig.port}
🌐 URL: http://localhost:${appConfig.port}
📊 API Info: http://localhost:${appConfig.port}/api/info
❤️  Health: http://localhost:${appConfig.port}/health
🔧 Configuración:
   - Tamaño máximo de matriz: ${appConfig.maxMatrixSize}
   - Tamaño por defecto: ${appConfig.defaultMatrixSize}
   - CORS origen: ${appConfig.corsOrigin}
   
📚 Endpoints principales:
   POST /api/matrix/diagonal - Crear matriz diagonal
   POST /api/matrix/analyze - Analizar matriz
   GET  /api/matrix/health - Estado del servicio
   
🎯 ¡Listo para generar matrices diagonales!
    `);
  });

  // Manejo de señales para cierre graceful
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

  // Manejo de errores no capturados
  process.on('uncaughtException', (error) => {
    console.error('Error no capturado:', error);
    process.exit(1);
  });

  process.on('unhandledRejection', (reason, promise) => {
    console.error('Promesa rechazada no manejada en:', promise, 'razón:', reason);
    process.exit(1);
  });
}

// Solo iniciar si este archivo es ejecutado directamente
if (require.main === module) {
  startServer();
}

export { startServer, createApp };