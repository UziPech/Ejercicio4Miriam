/**
 * Tipos TypeScript para el Frontend
 */

// Tipos base de matriz
export type MatrixElement = number;
export type MatrixRow = MatrixElement[];
export type MatrixData = MatrixRow[];

// Configuración de matriz
export interface MatrixConfig {
  size: number;
  fillDiagonal?: MatrixElement;
  fillOthers?: MatrixElement;
}

// Resultado de creación de matriz
export interface MatrixCreationResult {
  matrix: MatrixData;
  size: number;
  diagonalSum: number;
  totalElements: number;
  metadata: {
    diagonalElements: number;
    nonDiagonalElements: number;
    createdAt: string;
  };
}

// Estadísticas de matriz
export interface MatrixStatistics {
  size: number;
  totalElements: number;
  diagonalSum: number;
  nonDiagonalSum: number;
  diagonalElements: number[];
  hasOnlyDiagonalOnes: boolean;
  hasOnlyNonDiagonalZeros: boolean;
  isIdentityMatrix: boolean;
}

// Comparación de matrices
export interface MatrixComparison {
  areEqual: boolean;
  differences: Array<{
    row: number;
    col: number;
    value1: number;
    value2: number;
  }>;
  similarity: number;
}

// Respuesta de la API
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message: string;
  timestamp: string;
  errors?: string[];
}

// Estado de validación
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

// Configuración de formato
export interface FormatOptions {
  padding?: number;
  separator?: string;
  highlightDiagonal?: boolean;
}

// Estado de la aplicación
export interface AppState {
  matrices: MatrixCreationResult[];
  selectedMatrix: MatrixCreationResult | null;
  isLoading: boolean;
  error: string | null;
}

// Tema de la aplicación
export type Theme = 'light' | 'dark' | 'system';

// Configuración de usuario
export interface UserPreferences {
  theme: Theme;
  defaultMatrixSize: number;
  animationsEnabled: boolean;
  soundEnabled: boolean;
}

// Props de componentes comunes
export interface BaseComponentProps {
  className?: string;
  children?: any;
}

// Props de botón
export interface ButtonProps extends BaseComponentProps {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

// Props de input
export interface InputProps {
  label?: string;
  placeholder?: string;
  value?: string | number;
  onChange?: (value: string) => void;
  error?: string;
  disabled?: boolean;
  type?: 'text' | 'number' | 'email' | 'password';
  min?: number;
  max?: number;
  step?: number;
}

// Props de matriz visual
export interface MatrixDisplayProps extends BaseComponentProps {
  matrix: MatrixData;
  highlightDiagonal?: boolean;
  showIndices?: boolean;
  cellSize?: 'sm' | 'md' | 'lg';
  animate?: boolean;
}

// Props de formulario de matriz
export interface MatrixFormProps {
  onSubmit: (size: number) => void;
  isLoading?: boolean;
  maxSize?: number;
  defaultSize?: number;
}

// Estado de notificación
export interface NotificationState {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  actions?: Array<{
    label: string;
    action: () => void;
  }>;
}

// Rutas de la aplicación
export enum Routes {
  HOME = '/',
  GENERATOR = '/generator',
  ANALYZER = '/analyzer',
  COMPARISON = '/comparison',
  BATCH = '/batch',
  DOCUMENTATION = '/docs',
  SETTINGS = '/settings'
}

// Estado de los hooks personalizados
export interface UseMatrixState {
  matrices: MatrixCreationResult[];
  selectedMatrix: MatrixCreationResult | null;
  isLoading: boolean;
  error: string | null;
  createMatrix: (size: number) => Promise<void>;
  analyzeMatrix: (matrix: MatrixData) => Promise<void>;
  compareMatrices: (matrix1: MatrixData, matrix2: MatrixData) => Promise<MatrixComparison>;
  clearError: () => void;
  selectMatrix: (matrix: MatrixCreationResult) => void;
}

// Configuración del cliente API
export interface ApiClientConfig {
  baseURL: string;
  timeout: number;
  headers?: Record<string, string>;
}

// Exportaciones agregadas para facilitar imports
export * from './index';