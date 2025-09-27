/**
 * Hook personalizado para manejo de matrices
 */

import { useState, useCallback } from 'react';
import { matrixApi } from '@/services/matrixApi';
import type { 
  MatrixCreationResult, 
  MatrixData, 
  MatrixComparison,
  UseMatrixState 
} from '@/types';

export const useMatrix = (): UseMatrixState => {
  const [matrices, setMatrices] = useState<MatrixCreationResult[]>([]);
  const [selectedMatrix, setSelectedMatrix] = useState<MatrixCreationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createMatrix = useCallback(async (size: number): Promise<void> => {
    try {
      setIsLoading(true);
      setError(null);
      
      const result = await matrixApi.createDiagonalMatrix(size);
      
      setMatrices(prev => [...prev, result]);
      setSelectedMatrix(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al crear matriz';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const analyzeMatrix = useCallback(async (matrix: MatrixData): Promise<void> => {
    try {
      setIsLoading(true);
      setError(null);
      
      const result = await matrixApi.analyzeMatrix(matrix);
      
      // Convertir a MatrixCreationResult para compatibilidad
      const matrixResult: MatrixCreationResult = {
        matrix: result.matrix,
        size: result.size,
        diagonalSum: result.diagonalSum,
        totalElements: result.totalElements,
        metadata: result.metadata
      };
      
      setMatrices(prev => [...prev, matrixResult]);
      setSelectedMatrix(matrixResult);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al analizar matriz';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const compareMatrices = useCallback(async (
    matrix1: MatrixData, 
    matrix2: MatrixData
  ): Promise<MatrixComparison> => {
    try {
      setIsLoading(true);
      setError(null);
      
      const result = await matrixApi.compareMatrices(matrix1, matrix2);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al comparar matrices';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback((): void => {
    setError(null);
  }, []);

  const selectMatrix = useCallback((matrix: MatrixCreationResult): void => {
    setSelectedMatrix(matrix);
  }, []);

  return {
    matrices,
    selectedMatrix,
    isLoading,
    error,
    createMatrix,
    analyzeMatrix,
    compareMatrices,
    clearError,
    selectMatrix
  };
};

export default useMatrix;