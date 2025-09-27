"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatrixService = void 0;
const Matrix_1 = require("../models/Matrix");
class MatrixService {
    config;
    constructor(config) {
        this.config = config;
    }
    async createDiagonalMatrix(size) {
        const validation = this.validateMatrixSize(size);
        if (!validation.isValid) {
            throw new Error(`Validación fallida: ${validation.errors.join(', ')}`);
        }
        try {
            const matrix = Matrix_1.Matrix.createDiagonalMatrix({
                size,
                fillDiagonal: 1,
                fillOthers: 0
            });
            const result = {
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
        }
        catch (error) {
            throw new Error(`Error al crear matriz: ${error instanceof Error ? error.message : 'Error desconocido'}`);
        }
    }
    async getMatrixInfo(matrixData) {
        try {
            const matrix = Matrix_1.Matrix.fromArray(matrixData);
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
        }
        catch (error) {
            throw new Error(`Error al procesar matriz: ${error instanceof Error ? error.message : 'Error desconocido'}`);
        }
    }
    async generateMatrixSeries(sizes) {
        const results = [];
        for (const size of sizes) {
            try {
                const result = await this.createDiagonalMatrix(size);
                results.push(result);
            }
            catch (error) {
            }
        }
        return results;
    }
    compareMatrices(matrix1Data, matrix2Data) {
        try {
            const matrix1 = Matrix_1.Matrix.fromArray(matrix1Data);
            const matrix2 = Matrix_1.Matrix.fromArray(matrix2Data);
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
                    }
                    else {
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
        }
        catch (error) {
            throw new Error(`Error comparando matrices: ${error instanceof Error ? error.message : 'Error desconocido'}`);
        }
    }
    validateMatrixSize(size) {
        const errors = [];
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
    getMatrixStatistics(matrixData) {
        try {
            const matrix = Matrix_1.Matrix.fromArray(matrixData);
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
        }
        catch (error) {
            throw new Error(`Error calculando estadísticas: ${error instanceof Error ? error.message : 'Error desconocido'}`);
        }
    }
    getSuggestedSizes() {
        const maxSize = Math.min(this.config.maxMatrixSize, 20);
        return [3, 4, 5, 8, 10, 15, 20].filter(size => size <= maxSize);
    }
    formatMatrixForDisplay(matrixData, options) {
        const { padding = 3, separator = ' ', highlightDiagonal = false } = options || {};
        try {
            const matrix = Matrix_1.Matrix.fromArray(matrixData);
            const size = matrix.getSize();
            return Array.from({ length: size }, (_, i) => Array.from({ length: size }, (_, j) => {
                const element = matrix.getElement(i, j);
                const formatted = element.toString().padStart(padding);
                if (highlightDiagonal && matrix.isDiagonal(i, j)) {
                    return `[${formatted}]`;
                }
                return formatted;
            }).join(separator)).join('\n');
        }
        catch (error) {
            throw new Error(`Error formateando matriz: ${error instanceof Error ? error.message : 'Error desconocido'}`);
        }
    }
}
exports.MatrixService = MatrixService;
//# sourceMappingURL=MatrixService.js.map