/**
 * Aplicación principal Express
 */

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import { config } from 'dotenv';

import { createMatrixRoutes } from './routes/matrixRoutes';
import { errorHandler, notFoundHandler, jsonErrorHandler } from './middleware/errorMiddleware';
import { AppConfig } from './types';

// Cargar variables de entorno
config();

// Configuración de la aplicación
const appConfig: AppConfig = {
  maxMatrixSize: Number(process.env.MAX_MATRIX_SIZE) || 1000,
  defaultMatrixSize: Number(process.env.DEFAULT_MATRIX_SIZE) || 5,
  port: Number(process.env.PORT) || 3000,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3001'
};

/**
 * Crea y configura la aplicación Express
 */
export function createApp(): express.Application {
  const app = express();

  // Middleware de seguridad
  app.use(helmet());
  
  // CORS configurado
  app.use(cors({
    origin: appConfig.corsOrigin,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
  }));

  // Logging de peticiones
  app.use(morgan('combined'));

  // Compresión de respuestas
  app.use(compression());

  // Parsing de JSON con límite de tamaño
  app.use(express.json({ 
    limit: '10mb',
    strict: true 
  }));
  
  // Parsing de URL encoded
  app.use(express.urlencoded({ 
    extended: true, 
    limit: '10mb' 
  }));

  // Middleware para errores de JSON
  app.use(jsonErrorHandler);

  // Rutas de la API
  app.use('/api/matrix', createMatrixRoutes(appConfig));

  // Ruta de información de la API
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

  // Ruta de salud general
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

  // Middleware de rutas no encontradas
  app.use(notFoundHandler);

  // Middleware de manejo de errores (debe ir al final)
  app.use(errorHandler);

  return app;
}

export { appConfig };