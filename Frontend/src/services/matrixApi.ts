/**
 * Cliente API para comunicación con el backend
 */

import axios, { AxiosInstance, AxiosResponse } from 'axios';
import type { 
  ApiResponse, 
  MatrixCreationResult, 
  MatrixData, 
  MatrixComparison,
  ValidationResult,
  ApiClientConfig 
} from '@/types';

export class MatrixApiClient {
  private client: AxiosInstance;

  constructor(config: ApiClientConfig = {
    baseURL: 'http://localhost:3000/api',
    timeout: 10000
  }) {
    this.client = axios.create({
      baseURL: config.baseURL,
      timeout: config.timeout,
      headers: {
        'Content-Type': 'application/json',
        ...config.headers
      }
    });

    this.setupInterceptors();
  }

  /**
   * Configura interceptores para manejo de respuestas y errores
   */
  private setupInterceptors(): void {
    // Interceptor de respuestas
    this.client.interceptors.response.use(
      (response: AxiosResponse<ApiResponse>) => {
        return response;
      },
      (error) => {
        const errorMessage = error.response?.data?.message || 
                           error.message || 
                           'Error de conexión con el servidor';
        
        throw new Error(errorMessage);
      }
    );
  }

  /**
   * Crea una matriz diagonal
   */
  async createDiagonalMatrix(size: number): Promise<MatrixCreationResult> {
    try {
      const response = await this.client.post<ApiResponse<MatrixCreationResult>>(
        '/matrix/diagonal',
        { size }
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      return response.data.data!;
    } catch (error) {
      throw this.handleError(error, 'Error al crear matriz diagonal');
    }
  }

  /**
   * Analiza una matriz existente
   */
  async analyzeMatrix(matrix: MatrixData): Promise<MatrixCreationResult & { statistics: any }> {
    try {
      const response = await this.client.post<ApiResponse<MatrixCreationResult & { statistics: any }>>(
        '/matrix/analyze',
        { matrix }
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      return response.data.data!;
    } catch (error) {
      throw this.handleError(error, 'Error al analizar matriz');
    }
  }

  /**
   * Crea múltiples matrices
   */
  async createMatrixBatch(sizes: number[]): Promise<MatrixCreationResult[]> {
    try {
      const response = await this.client.post<ApiResponse<MatrixCreationResult[]>>(
        '/matrix/batch',
        { sizes }
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      return response.data.data!;
    } catch (error) {
      throw this.handleError(error, 'Error al crear lote de matrices');
    }
  }

  /**
   * Compara dos matrices
   */
  async compareMatrices(matrix1: MatrixData, matrix2: MatrixData): Promise<MatrixComparison> {
    try {
      const response = await this.client.post<ApiResponse<MatrixComparison>>(
        '/matrix/compare',
        { matrix1, matrix2 }
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      return response.data.data!;
    } catch (error) {
      throw this.handleError(error, 'Error al comparar matrices');
    }
  }

  /**
   * Obtiene tamaños sugeridos
   */
  async getSuggestedSizes(): Promise<number[]> {
    try {
      const response = await this.client.get<ApiResponse<{ sizes: number[] }>>(
        '/matrix/suggested-sizes'
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      return response.data.data!.sizes;
    } catch (error) {
      throw this.handleError(error, 'Error al obtener tamaños sugeridos');
    }
  }

  /**
   * Valida un tamaño de matriz
   */
  async validateMatrixSize(size: number): Promise<ValidationResult> {
    try {
      const response = await this.client.get<ApiResponse<ValidationResult>>(
        `/matrix/validate/${size}`
      );

      return response.data.data!;
    } catch (error) {
      throw this.handleError(error, 'Error al validar tamaño de matriz');
    }
  }

  /**
   * Formatea matriz para visualización
   */
  async formatMatrix(matrix: MatrixData, options?: any): Promise<{ formatted: string; original: MatrixData }> {
    try {
      const response = await this.client.post<ApiResponse<{ formatted: string; original: MatrixData }>>(
        '/matrix/format',
        { matrix, options }
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      return response.data.data!;
    } catch (error) {
      throw this.handleError(error, 'Error al formatear matriz');
    }
  }

  /**
   * Verifica el estado de salud de la API
   */
  async checkHealth(): Promise<{ status: string; service: string }> {
    try {
      const response = await this.client.get<ApiResponse<{ status: string; service: string }>>(
        '/matrix/health'
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      return response.data.data!;
    } catch (error) {
      throw this.handleError(error, 'Error al verificar estado de la API');
    }
  }

  /**
   * Obtiene información general de la API
   */
  async getApiInfo(): Promise<any> {
    try {
      const response = await this.client.get<ApiResponse<any>>('/../info');

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      return response.data.data!;
    } catch (error) {
      throw this.handleError(error, 'Error al obtener información de la API');
    }
  }

  /**
   * Maneja errores de la API
   */
  private handleError(error: any, defaultMessage: string): Error {
    if (error instanceof Error) {
      return error;
    }

    if (typeof error === 'string') {
      return new Error(error);
    }

    return new Error(defaultMessage);
  }

  /**
   * Actualiza la configuración del cliente
   */
  updateConfig(config: Partial<ApiClientConfig>): void {
    if (config.baseURL) {
      this.client.defaults.baseURL = config.baseURL;
    }
    if (config.timeout) {
      this.client.defaults.timeout = config.timeout;
    }
    if (config.headers) {
      this.client.defaults.headers.common = {
        ...this.client.defaults.headers.common,
        ...config.headers
      };
    }
  }

  /**
   * Obtiene la configuración actual
   */
  getConfig(): { baseURL?: string; timeout?: number } {
    return {
      baseURL: this.client.defaults.baseURL,
      timeout: this.client.defaults.timeout
    };
  }
}

// Instancia por defecto del cliente
export const matrixApi = new MatrixApiClient();

export default matrixApi;