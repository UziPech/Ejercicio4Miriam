/**
 * MatrixController - Controlador REST para operaciones de matrices
 * Implementa patrón MVC y manejo de errores
 */

import { Request, Response, NextFunction } from 'express';
import { MatrixService } from '../services/MatrixService';
import { ApiResponse, AppConfig } from '../types';

export class MatrixController {
  private readonly matrixService: MatrixService;

  constructor(config: AppConfig) {
    this.matrixService = new MatrixService(config);
  }

  /**
   * Crea una matriz diagonal
   * POST /api/matrix/diagonal
   */
  public createDiagonalMatrix = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { size } = req.body;

      if (!size) {
        const response: ApiResponse = {
          success: false,
          message: 'El campo "size" es requerido',
          timestamp: new Date(),
          errors: ['Debe proporcionar un tamaño para la matriz']
        };
        res.status(400).json(response);
        return;
      }

      const result = await this.matrixService.createDiagonalMatrix(Number(size));

      const response: ApiResponse = {
        success: true,
        data: result,
        message: `Matriz diagonal ${result.size}x${result.size} creada exitosamente`,
        timestamp: new Date()
      };

      res.status(201).json(response);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Obtiene información de una matriz
   * POST /api/matrix/analyze
   */
  public analyzeMatrix = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { matrix } = req.body;

      if (!matrix || !Array.isArray(matrix)) {
        const response: ApiResponse = {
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

      const response: ApiResponse = {
        success: true,
        data: {
          ...result,
          statistics
        },
        message: 'Matriz analizada exitosamente',
        timestamp: new Date()
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Genera múltiples matrices
   * POST /api/matrix/batch
   */
  public createMatrixBatch = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { sizes } = req.body;

      if (!sizes || !Array.isArray(sizes) || sizes.length === 0) {
        const response: ApiResponse = {
          success: false,
          message: 'Debe proporcionar un array de tamaños',
          timestamp: new Date(),
          errors: ['El campo "sizes" debe ser un array no vacío de números']
        };
        res.status(400).json(response);
        return;
      }

      const results = await this.matrixService.generateMatrixSeries(
        sizes.map(Number)
      );

      const response: ApiResponse = {
        success: true,
        data: results,
        message: `${results.length} matrices creadas exitosamente`,
        timestamp: new Date()
      };

      res.status(201).json(response);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Compara dos matrices
   * POST /api/matrix/compare
   */
  public compareMatrices = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { matrix1, matrix2 } = req.body;

      if (!matrix1 || !matrix2 || !Array.isArray(matrix1) || !Array.isArray(matrix2)) {
        const response: ApiResponse = {
          success: false,
          message: 'Debe proporcionar dos matrices válidas',
          timestamp: new Date(),
          errors: ['Los campos "matrix1" y "matrix2" deben ser arrays bidimensionales']
        };
        res.status(400).json(response);
        return;
      }

      const comparison = this.matrixService.compareMatrices(matrix1, matrix2);

      const response: ApiResponse = {
        success: true,
        data: comparison,
        message: 'Matrices comparadas exitosamente',
        timestamp: new Date()
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Obtiene tamaños sugeridos
   * GET /api/matrix/suggested-sizes
   */
  public getSuggestedSizes = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const sizes = this.matrixService.getSuggestedSizes();

      const response: ApiResponse = {
        success: true,
        data: { sizes },
        message: 'Tamaños sugeridos obtenidos exitosamente',
        timestamp: new Date()
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Formatea matriz para visualización
   * POST /api/matrix/format
   */
  public formatMatrix = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { matrix, options = {} } = req.body;

      if (!matrix || !Array.isArray(matrix)) {
        const response: ApiResponse = {
          success: false,
          message: 'Debe proporcionar una matriz válida',
          timestamp: new Date(),
          errors: ['El campo "matrix" debe ser un array bidimensional']
        };
        res.status(400).json(response);
        return;
      }

      const formatted = this.matrixService.formatMatrixForDisplay(matrix, options);

      const response: ApiResponse = {
        success: true,
        data: { 
          formatted,
          original: matrix 
        },
        message: 'Matriz formateada exitosamente',
        timestamp: new Date()
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Valida tamaño de matriz
   * GET /api/matrix/validate/:size
   */
  public validateSize = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const size = Number(req.params.size);
      const validation = this.matrixService.validateMatrixSize(size);

      const response: ApiResponse = {
        success: validation.isValid,
        data: validation,
        message: validation.isValid 
          ? `Tamaño ${size} es válido`
          : `Tamaño ${size} no es válido`,
        timestamp: new Date()
      };

      res.status(validation.isValid ? 200 : 400).json(response);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Endpoint de salud del servicio
   * GET /api/matrix/health
   */
  public healthCheck = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const response: ApiResponse = {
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
    } catch (error) {
      next(error);
    }
  };
}