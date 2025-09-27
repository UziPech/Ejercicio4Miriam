/**
 * Tipos personalizados para el sistema de matrices
 */

export type MatrixElement = number;
export type MatrixRow = MatrixElement[];
export type MatrixData = MatrixRow[];

/**
 * Configuración para la creación de matrices
 */
export interface MatrixConfig {
  size: number;
  fillDiagonal?: MatrixElement;
  fillOthers?: MatrixElement;
}

/**
 * Interfaz para operaciones de matriz
 */
export interface IMatrixOperations {
  getData(): MatrixData;
  getSize(): number;
  getElement(row: number, col: number): MatrixElement;
  setElement(row: number, col: number, value: MatrixElement): void;
  isDiagonal(row: number, col: number): boolean;
  toString(): string;
  toArray(): MatrixData;
}

/**
 * Resultado de la creación de matriz
 */
export interface MatrixCreationResult {
  matrix: MatrixData;
  size: number;
  diagonalSum: number;
  totalElements: number;
  metadata: {
    diagonalElements: number;
    nonDiagonalElements: number;
    createdAt: Date;
  };
}

/**
 * Respuesta de la API
 */
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message: string;
  timestamp: Date;
  errors?: string[];
}

/**
 * Validación de entrada
 */
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Configuración de la aplicación
 */
export interface AppConfig {
  maxMatrixSize: number;
  defaultMatrixSize: number;
  port: number;
  corsOrigin: string;
}

// Exportaciones por defecto para facilitar imports
export * from './index';