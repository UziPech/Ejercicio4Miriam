/**
 * Utilidades comunes para la aplicación
 */

import type { MatrixData } from '@/types';

/**
 * Combina clases CSS de manera condicional
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Formatea un número para mostrar
 */
export function formatNumber(num: number, decimals: number = 2): string {
  return num.toFixed(decimals).replace(/\.?0+$/, '');
}

/**
 * Valida si un valor es un número válido
 */
export function isValidNumber(value: any): value is number {
  return typeof value === 'number' && !isNaN(value) && isFinite(value);
}

/**
 * Valida si una matriz es cuadrada y válida
 */
export function isValidMatrix(matrix: any): matrix is MatrixData {
  if (!Array.isArray(matrix) || matrix.length === 0) {
    return false;
  }

  const size = matrix.length;
  return matrix.every(row => 
    Array.isArray(row) && 
    row.length === size && 
    row.every(cell => isValidNumber(cell))
  );
}

/**
 * Crea una matriz vacía del tamaño especificado
 */
export function createEmptyMatrix(size: number): MatrixData {
  return Array.from({ length: size }, () => 
    Array.from({ length: size }, () => 0)
  );
}

/**
 * Crea una matriz identidad del tamaño especificado
 */
export function createIdentityMatrix(size: number): MatrixData {
  const matrix = createEmptyMatrix(size);
  for (let i = 0; i < size; i++) {
    matrix[i]![i] = 1;
  }
  return matrix;
}

/**
 * Determina si una posición está en la diagonal principal
 */
export function isDiagonal(row: number, col: number): boolean {
  return row === col;
}

/**
 * Formatea una matriz para mostrar como string
 */
export function formatMatrix(matrix: MatrixData, options?: {
  padding?: number;
  separator?: string;
}): string {
  const { padding = 3, separator = ' ' } = options || {};
  
  return matrix
    .map(row => 
      row.map(cell => 
        cell.toString().padStart(padding)
      ).join(separator)
    )
    .join('\n');
}

/**
 * Calcula la suma de la diagonal principal
 */
export function calculateDiagonalSum(matrix: MatrixData): number {
  return matrix.reduce((sum, row, index) => sum + (row[index] || 0), 0);
}

/**
 * Obtiene los elementos de la diagonal principal
 */
export function getDiagonalElements(matrix: MatrixData): number[] {
  return matrix.map((row, index) => row[index] || 0);
}

/**
 * Cuenta elementos no diagonales
 */
export function countNonDiagonalElements(matrix: MatrixData): number {
  const size = matrix.length;
  return (size * size) - size;
}

/**
 * Debounce function para limitar la frecuencia de llamadas
 */
export function debounce<T extends (...args: any[]) => void>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: number | null = null;
  
  return (...args: Parameters<T>) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

/**
 * Throttle function para limitar la frecuencia de ejecución
 */
export function throttle<T extends (...args: any[]) => void>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * Convierte un timestamp a fecha legible
 */
export function formatDate(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  return new Intl.DateTimeFormat('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(dateObj);
}

/**
 * Genera un ID único
 */
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

/**
 * Copia texto al portapapeles
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    
    // Fallback para navegadores más antiguos
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    const result = document.execCommand('copy');
    document.body.removeChild(textArea);
    
    return result;
  } catch (err) {
    console.error('Error al copiar al portapapeles:', err);
    return false;
  }
}

/**
 * Descarga contenido como archivo
 */
export function downloadAsFile(content: string, filename: string, type: string = 'text/plain'): void {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  URL.revokeObjectURL(url);
}

/**
 * Valida un tamaño de matriz
 */
export function validateMatrixSize(size: any, maxSize: number = 1000): {
  isValid: boolean;
  error?: string;
} {
  if (typeof size !== 'number') {
    return { isValid: false, error: 'El tamaño debe ser un número' };
  }
  
  if (!Number.isInteger(size)) {
    return { isValid: false, error: 'El tamaño debe ser un número entero' };
  }
  
  if (size <= 0) {
    return { isValid: false, error: 'El tamaño debe ser mayor que cero' };
  }
  
  if (size > maxSize) {
    return { isValid: false, error: `El tamaño no puede exceder ${maxSize}` };
  }
  
  return { isValid: true };
}

/**
 * Constantes útiles
 */
export const CONSTANTS = {
  MAX_MATRIX_SIZE: 1000,
  DEFAULT_MATRIX_SIZE: 5,
  ANIMATION_DURATION: 300,
  DEBOUNCE_DELAY: 300,
  THROTTLE_LIMIT: 100,
  LOCAL_STORAGE_KEYS: {
    THEME: 'matrix-app-theme',
    PREFERENCES: 'matrix-app-preferences',
    MATRICES: 'matrix-app-saved-matrices'
  }
} as const;

export default {
  cn,
  formatNumber,
  isValidNumber,
  isValidMatrix,
  createEmptyMatrix,
  createIdentityMatrix,
  isDiagonal,
  formatMatrix,
  calculateDiagonalSum,
  getDiagonalElements,
  countNonDiagonalElements,
  debounce,
  throttle,
  formatDate,
  generateId,
  copyToClipboard,
  downloadAsFile,
  validateMatrixSize,
  CONSTANTS
};