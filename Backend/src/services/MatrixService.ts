/**
 * MatrixService - Servicio para operaciones de matrices
 * Implementa lógica de negocio y validaciones
 * Patrón: Service Layer
 */

import { Matrix } from '../models/Matrix';
import { MatrixConfig, MatrixCreationResult, ValidationResult, AppConfig } from '../types';

export class MatrixService {
  private readonly config: AppConfig;

  constructor(config: AppConfig) {
    this.config = config;
  }

  /**
   * Crea una matriz diagonal con validaciones completas
   */
  public async createDiagonalMatrix(size: number): Promise<MatrixCreationResult> {
    // Validar entrada
    const validation = this.validateMatrixSize(size);
    if (!validation.isValid) {
      throw new Error(`Validación fallida: ${validation.errors.join(', ')}`);
    }

    try {
      // Crear matriz usando el patrón Factory
      const matrix = Matrix.createDiagonalMatrix({ 
        size, 
        fillDiagonal: 1, 
        fillOthers: 0 
      });

      // Generar resultado con metadata
      const result: MatrixCreationResult = {
        matrix: matrix.getData(),
        size: matrix.getSize(),
        diagonalSum: matrix.getDiagonalSum(),
        totalElements: size * size,
        metadata: {
          diagonalElements: size,
          nonDiagonalElements: matrix.getNonDiagonalCount(),
          createdAt: new Date()
        }
      };

      return result;
    } catch (error) {
      throw new Error(`Error al crear matriz: ${error instanceof Error ? error.message : 'Error desconocido'}`);
    }
  }

  /**
   * Obtiene información sobre una matriz existente
   */
  public async getMatrixInfo(matrixData: number[][]): Promise<MatrixCreationResult> {
    try {
      const matrix = Matrix.fromArray(matrixData);
      
      return {
        matrix: matrix.getData(),
        size: matrix.getSize(),
        diagonalSum: matrix.getDiagonalSum(),
        totalElements: matrix.getSize() ** 2,
        metadata: {
          diagonalElements: matrix.getSize(),
          nonDiagonalElements: matrix.getNonDiagonalCount(),
          createdAt: new Date()
        }
      };
    } catch (error) {
      throw new Error(`Error al procesar matriz: ${error instanceof Error ? error.message : 'Error desconocido'}`);
    }
  }

  /**
   * Genera múltiples matrices de diferentes tamaños
   */
  public async generateMatrixSeries(sizes: number[]): Promise<MatrixCreationResult[]> {
    const results: MatrixCreationResult[] = [];
    
    for (const size of sizes) {
      try {
        const result = await this.createDiagonalMatrix(size);
        results.push(result);
      } catch (error) {
        // Log error pero continúa con otros tamaños
        // Error será manejado por el controlador
      }
    }

    return results;
  }

  /**
   * Compara dos matrices
   */
  public compareMatrices(matrix1Data: number[][], matrix2Data: number[][]): {
    areEqual: boolean;
    differences: Array<{row: number, col: number, value1: number, value2: number}>;
    similarity: number;
  } {
    try {
      const matrix1 = Matrix.fromArray(matrix1Data);
      const matrix2 = Matrix.fromArray(matrix2Data);

      if (matrix1.getSize() !== matrix2.getSize()) {
        return {
          areEqual: false,
          differences: [],
          similarity: 0
        };
      }

      const differences = [];
      let equalElements = 0;
      const size = matrix1.getSize();
      const totalElements = size * size;

      for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
          const value1 = matrix1.getElement(i, j);
          const value2 = matrix2.getElement(i, j);
          
          if (value1 === value2) {
            equalElements++;
          } else {
            differences.push({
              row: i,
              col: j,
              value1,
              value2
            });
          }
        }
      }

      return {
        areEqual: differences.length === 0,
        differences,
        similarity: (equalElements / totalElements) * 100
      };
    } catch (error) {
      throw new Error(`Error comparando matrices: ${error instanceof Error ? error.message : 'Error desconocido'}`);
    }
  }

  /**
   * Valida el tamaño de matriz
   */
  public validateMatrixSize(size: number): ValidationResult {
    const errors: string[] = [];

    if (typeof size !== 'number') {
      errors.push('El tamaño debe ser un número');
    }

    if (!Number.isInteger(size)) {
      errors.push('El tamaño debe ser un número entero');
    }

    if (size <= 0) {
      errors.push('El tamaño debe ser mayor que cero');
    }

    if (size > this.config.maxMatrixSize) {
      errors.push(`El tamaño no puede exceder ${this.config.maxMatrixSize}`);
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Obtiene estadísticas de una matriz
   */
  public getMatrixStatistics(matrixData: number[][]): {
    size: number;
    totalElements: number;
    diagonalSum: number;
    nonDiagonalSum: number;
    diagonalElements: number[];
    hasOnlyDiagonalOnes: boolean;
    hasOnlyNonDiagonalZeros: boolean;
    isIdentityMatrix: boolean;
  } {
    try {
      const matrix = Matrix.fromArray(matrixData);
      const size = matrix.getSize();
      
      let nonDiagonalSum = 0;
      let hasOnlyNonDiagonalZeros = true;
      
      for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
          if (!matrix.isDiagonal(i, j)) {
            const element = matrix.getElement(i, j);
            nonDiagonalSum += element;
            if (element !== 0) {
              hasOnlyNonDiagonalZeros = false;
            }
          }
        }
      }

      const diagonalElements = matrix.getDiagonalElements();
      const hasOnlyDiagonalOnes = diagonalElements.every(el => el === 1);
      const isIdentityMatrix = hasOnlyDiagonalOnes && hasOnlyNonDiagonalZeros;

      return {
        size,
        totalElements: size * size,
        diagonalSum: matrix.getDiagonalSum(),
        nonDiagonalSum,
        diagonalElements,
        hasOnlyDiagonalOnes,
        hasOnlyNonDiagonalZeros,
        isIdentityMatrix
      };
    } catch (error) {
      throw new Error(`Error calculando estadísticas: ${error instanceof Error ? error.message : 'Error desconocido'}`);
    }
  }

  /**
   * Genera tamaños de matriz sugeridos
   */
  public getSuggestedSizes(): number[] {
    const maxSize = Math.min(this.config.maxMatrixSize, 20);
    return [3, 4, 5, 8, 10, 15, 20].filter(size => size <= maxSize);
  }

  /**
   * Formatea matriz para visualización
   */
  public formatMatrixForDisplay(matrixData: number[][], options?: {
    padding?: number;
    separator?: string;
    highlightDiagonal?: boolean;
  }): string {
    const { padding = 3, separator = ' ', highlightDiagonal = false } = options || {};
    
    try {
      const matrix = Matrix.fromArray(matrixData);
      const size = matrix.getSize();
      
      return Array.from({ length: size }, (_, i) =>
        Array.from({ length: size }, (_, j) => {
          const element = matrix.getElement(i, j);
          const formatted = element.toString().padStart(padding);
          
          if (highlightDiagonal && matrix.isDiagonal(i, j)) {
            return `[${formatted}]`;
          }
          return formatted;
        }).join(separator)
      ).join('\n');
    } catch (error) {
      throw new Error(`Error formateando matriz: ${error instanceof Error ? error.message : 'Error desconocido'}`);
    }
  }
}