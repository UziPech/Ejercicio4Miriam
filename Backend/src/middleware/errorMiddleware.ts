/**
 * Middleware para manejo de errores
 */

import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../types';

/**
 * Middleware de manejo de errores global
 */
export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Log del error
  const timestamp = new Date().toISOString();
  const errorLog = `[ERROR] ${timestamp} - ${req.method} ${req.url} - ${error.message}`;
  
  // En desarrollo, mostrar stack trace
  if (process.env.NODE_ENV === 'development') {
    process.stderr.write(`${errorLog}\n${error.stack}\n`);
  } else {
    process.stderr.write(`${errorLog}\n`);
  }

  // Respuesta estructurada
  const response: ApiResponse = {
    success: false,
    message: 'Error interno del servidor',
    timestamp: new Date(),
    errors: process.env.NODE_ENV === 'development' 
      ? [error.message] 
      : ['Ha ocurrido un error interno']
  };

  res.status(500).json(response);
};

/**
 * Middleware para rutas no encontradas
 */
export const notFoundHandler = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const response: ApiResponse = {
    success: false,
    message: `Ruta no encontrada: ${req.method} ${req.url}`,
    timestamp: new Date(),
    errors: [`El endpoint ${req.url} no existe`]
  };

  res.status(404).json(response);
};

/**
 * Middleware de validación de JSON
 */
export const jsonErrorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (error instanceof SyntaxError && 'body' in error) {
    const response: ApiResponse = {
      success: false,
      message: 'JSON inválido en el cuerpo de la petición',
      timestamp: new Date(),
      errors: ['El formato JSON es incorrecto']
    };

    res.status(400).json(response);
    return;
  }

  next(error);
};