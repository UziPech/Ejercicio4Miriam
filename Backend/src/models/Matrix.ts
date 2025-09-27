/**
 * Clase Matrix - Representa una matriz cuadrada con capacidades especializadas
 * Implementa principios SOLID y patrones de diseño
 */

import { MatrixData, MatrixElement, IMatrixOperations, MatrixConfig } from '../types';

export class Matrix implements IMatrixOperations {
  private readonly data: MatrixData;
  private readonly size: number;
  
  /**
   * Constructor privado para forzar el uso del Factory Method
   */
  private constructor(size: number, data?: MatrixData) {
    this.size = size;
    this.data = data || this.initializeMatrix();
  }

  /**
   * Factory Method para crear una matriz con diagonal
   * Patrón: Factory Method
   */
  public static createDiagonalMatrix(config: MatrixConfig): Matrix {
    const { size, fillDiagonal = 1, fillOthers = 0 } = config;
    
    if (!Matrix.isValidSize(size)) {
      throw new Error(`Tamaño de matriz inválido: ${size}. Debe ser un entero positivo.`);
    }

    const matrix = new Matrix(size);
    matrix.fillDiagonal(fillDiagonal, fillOthers);
    return matrix;
  }

  /**
   * Factory Method para crear matriz desde datos existentes
   */
  public static fromArray(data: MatrixData): Matrix {
    if (!Matrix.isValidMatrixData(data)) {
      throw new Error('Datos de matriz inválidos. Debe ser una matriz cuadrada.');
    }
    
    return new Matrix(data.length, data);
  }

  /**
   * Inicializa la matriz con valores cero
   */
  private initializeMatrix(): MatrixData {
    return Array.from({ length: this.size }, () => 
      Array.from({ length: this.size }, () => 0)
    );
  }

  /**
   * Llena la diagonal principal y las demás posiciones
   */
  private fillDiagonal(diagonalValue: MatrixElement, otherValue: MatrixElement): void {
    for (let i = 0; i < this.size; i++) {
      for (let j = 0; j < this.size; j++) {
        this.data[i]![j] = this.isDiagonal(i, j) ? diagonalValue : otherValue;
      }
    }
  }

  /**
   * Determina si una posición está en la diagonal principal
   */
  public isDiagonal(row: number, col: number): boolean {
    this.validatePosition(row, col);
    return row === col;
  }

  /**
   * Obtiene un elemento específico de la matriz
   */
  public getElement(row: number, col: number): MatrixElement {
    this.validatePosition(row, col);
    return this.data[row]![col]!;
  }

  /**
   * Establece un elemento específico de la matriz
   */
  public setElement(row: number, col: number, value: MatrixElement): void {
    this.validatePosition(row, col);
    this.data[row]![col] = value;
  }

  /**
   * Obtiene el tamaño de la matriz
   */
  public getSize(): number {
    return this.size;
  }

  /**
   * Obtiene una copia de los datos de la matriz
   */
  public getData(): MatrixData {
    return this.data.map(row => [...row]);
  }

  /**
   * Convierte la matriz a array (alias para getData)
   */
  public toArray(): MatrixData {
    return this.getData();
  }

  /**
   * Convierte la matriz a string para visualización
   */
  public toString(): string {
    return this.data
      .map(row => row.map(element => element.toString().padStart(3)).join(' '))
      .join('\n');
  }

  /**
   * Calcula la suma de la diagonal principal
   */
  public getDiagonalSum(): number {
    return Array.from({ length: this.size }, (_, i) => this.getElement(i, i))
      .reduce((sum, element) => sum + element, 0);
  }

  /**
   * Obtiene elementos de la diagonal principal
   */
  public getDiagonalElements(): MatrixElement[] {
    return Array.from({ length: this.size }, (_, i) => this.getElement(i, i));
  }

  /**
   * Cuenta elementos no diagonales
   */
  public getNonDiagonalCount(): number {
    return (this.size * this.size) - this.size;
  }

  /**
   * Valida posición dentro de la matriz
   */
  private validatePosition(row: number, col: number): void {
    if (!Number.isInteger(row) || !Number.isInteger(col)) {
      throw new Error('Las posiciones deben ser números enteros');
    }
    
    if (row < 0 || row >= this.size || col < 0 || col >= this.size) {
      throw new Error(`Posición fuera de límites: (${row}, ${col}). Tamaño: ${this.size}x${this.size}`);
    }
  }

  /**
   * Valida si un tamaño es válido para crear matriz
   */
  private static isValidSize(size: number): boolean {
    return Number.isInteger(size) && size > 0 && size <= 1000;
  }

  /**
   * Valida datos de matriz
   */
  private static isValidMatrixData(data: MatrixData): boolean {
    if (!Array.isArray(data) || data.length === 0) {
      return false;
    }

    const size = data.length;
    return data.every(row => 
      Array.isArray(row) && 
      row.length === size && 
      row.every(element => typeof element === 'number')
    );
  }

  /**
   * Crea una copia de la matriz
   */
  public clone(): Matrix {
    return Matrix.fromArray(this.getData());
  }

  /**
   * Compara dos matrices
   */
  public equals(other: Matrix): boolean {
    if (this.size !== other.size) {
      return false;
    }

    for (let i = 0; i < this.size; i++) {
      for (let j = 0; j < this.size; j++) {
        if (this.getElement(i, j) !== other.getElement(i, j)) {
          return false;
        }
      }
    }

    return true;
  }
}