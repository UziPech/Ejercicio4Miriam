"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Matrix = void 0;
class Matrix {
    data;
    size;
    constructor(size, data) {
        this.size = size;
        this.data = data || this.initializeMatrix();
    }
    static createDiagonalMatrix(config) {
        const { size, fillDiagonal = 1, fillOthers = 0 } = config;
        if (!Matrix.isValidSize(size)) {
            throw new Error(`Tamaño de matriz inválido: ${size}. Debe ser un entero positivo.`);
        }
        const matrix = new Matrix(size);
        matrix.fillDiagonal(fillDiagonal, fillOthers);
        return matrix;
    }
    static fromArray(data) {
        if (!Matrix.isValidMatrixData(data)) {
            throw new Error('Datos de matriz inválidos. Debe ser una matriz cuadrada.');
        }
        return new Matrix(data.length, data);
    }
    initializeMatrix() {
        return Array.from({ length: this.size }, () => Array.from({ length: this.size }, () => 0));
    }
    fillDiagonal(diagonalValue, otherValue) {
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                this.data[i][j] = this.isDiagonal(i, j) ? diagonalValue : otherValue;
            }
        }
    }
    isDiagonal(row, col) {
        this.validatePosition(row, col);
        return row === col;
    }
    getElement(row, col) {
        this.validatePosition(row, col);
        return this.data[row][col];
    }
    setElement(row, col, value) {
        this.validatePosition(row, col);
        this.data[row][col] = value;
    }
    getSize() {
        return this.size;
    }
    getData() {
        return this.data.map(row => [...row]);
    }
    toArray() {
        return this.getData();
    }
    toString() {
        return this.data
            .map(row => row.map(element => element.toString().padStart(3)).join(' '))
            .join('\n');
    }
    getDiagonalSum() {
        return Array.from({ length: this.size }, (_, i) => this.getElement(i, i))
            .reduce((sum, element) => sum + element, 0);
    }
    getDiagonalElements() {
        return Array.from({ length: this.size }, (_, i) => this.getElement(i, i));
    }
    getNonDiagonalCount() {
        return (this.size * this.size) - this.size;
    }
    validatePosition(row, col) {
        if (!Number.isInteger(row) || !Number.isInteger(col)) {
            throw new Error('Las posiciones deben ser números enteros');
        }
        if (row < 0 || row >= this.size || col < 0 || col >= this.size) {
            throw new Error(`Posición fuera de límites: (${row}, ${col}). Tamaño: ${this.size}x${this.size}`);
        }
    }
    static isValidSize(size) {
        return Number.isInteger(size) && size > 0 && size <= 1000;
    }
    static isValidMatrixData(data) {
        if (!Array.isArray(data) || data.length === 0) {
            return false;
        }
        const size = data.length;
        return data.every(row => Array.isArray(row) &&
            row.length === size &&
            row.every(element => typeof element === 'number'));
    }
    clone() {
        return Matrix.fromArray(this.getData());
    }
    equals(other) {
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
exports.Matrix = Matrix;
//# sourceMappingURL=Matrix.js.map