"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Matrix_1 = require("../models/Matrix");
describe('Matrix', () => {
    describe('Factory Methods', () => {
        test('createDiagonalMatrix debería crear una matriz 3x3 con diagonal de 1s', () => {
            const matrix = Matrix_1.Matrix.createDiagonalMatrix({ size: 3 });
            expect(matrix.getSize()).toBe(3);
            expect(matrix.getElement(0, 0)).toBe(1);
            expect(matrix.getElement(1, 1)).toBe(1);
            expect(matrix.getElement(2, 2)).toBe(1);
            expect(matrix.getElement(0, 1)).toBe(0);
            expect(matrix.getElement(1, 0)).toBe(0);
            expect(matrix.getElement(2, 0)).toBe(0);
        });
        test('createDiagonalMatrix debería permitir personalizar valores', () => {
            const matrix = Matrix_1.Matrix.createDiagonalMatrix({
                size: 2,
                fillDiagonal: 5,
                fillOthers: -1
            });
            expect(matrix.getElement(0, 0)).toBe(5);
            expect(matrix.getElement(1, 1)).toBe(5);
            expect(matrix.getElement(0, 1)).toBe(-1);
            expect(matrix.getElement(1, 0)).toBe(-1);
        });
        test('createDiagonalMatrix debería lanzar error para tamaño inválido', () => {
            expect(() => {
                Matrix_1.Matrix.createDiagonalMatrix({ size: 0 });
            }).toThrow('Tamaño de matriz inválido');
            expect(() => {
                Matrix_1.Matrix.createDiagonalMatrix({ size: -1 });
            }).toThrow('Tamaño de matriz inválido');
            expect(() => {
                Matrix_1.Matrix.createDiagonalMatrix({ size: 1001 });
            }).toThrow('Tamaño de matriz inválido');
        });
        test('fromArray debería crear matriz desde datos existentes', () => {
            const data = [[1, 0], [0, 1]];
            const matrix = Matrix_1.Matrix.fromArray(data);
            expect(matrix.getSize()).toBe(2);
            expect(matrix.getElement(0, 0)).toBe(1);
            expect(matrix.getElement(1, 1)).toBe(1);
            expect(matrix.getElement(0, 1)).toBe(0);
            expect(matrix.getElement(1, 0)).toBe(0);
        });
        test('fromArray debería lanzar error para datos inválidos', () => {
            expect(() => {
                Matrix_1.Matrix.fromArray([]);
            }).toThrow('Datos de matriz inválidos');
            expect(() => {
                Matrix_1.Matrix.fromArray([[1, 2], [3]]);
            }).toThrow('Datos de matriz inválidos');
            expect(() => {
                Matrix_1.Matrix.fromArray([[1, 2, 3], [4, 5]]);
            }).toThrow('Datos de matriz inválidos');
        });
    });
    describe('Operaciones básicas', () => {
        let matrix;
        beforeEach(() => {
            matrix = Matrix_1.Matrix.createDiagonalMatrix({ size: 4 });
        });
        test('getSize debería retornar el tamaño correcto', () => {
            expect(matrix.getSize()).toBe(4);
        });
        test('isDiagonal debería identificar correctamente posiciones diagonales', () => {
            expect(matrix.isDiagonal(0, 0)).toBe(true);
            expect(matrix.isDiagonal(1, 1)).toBe(true);
            expect(matrix.isDiagonal(3, 3)).toBe(true);
            expect(matrix.isDiagonal(0, 1)).toBe(false);
            expect(matrix.isDiagonal(1, 0)).toBe(false);
            expect(matrix.isDiagonal(2, 3)).toBe(false);
        });
        test('getElement y setElement deberían funcionar correctamente', () => {
            expect(matrix.getElement(0, 0)).toBe(1);
            matrix.setElement(0, 1, 5);
            expect(matrix.getElement(0, 1)).toBe(5);
            matrix.setElement(2, 2, 10);
            expect(matrix.getElement(2, 2)).toBe(10);
        });
        test('deberían lanzar error para posiciones inválidas', () => {
            expect(() => {
                matrix.getElement(-1, 0);
            }).toThrow('Posición fuera de límites');
            expect(() => {
                matrix.getElement(0, 4);
            }).toThrow('Posición fuera de límites');
            expect(() => {
                matrix.setElement(4, 0, 1);
            }).toThrow('Posición fuera de límites');
            expect(() => {
                matrix.getElement(1.5, 2);
            }).toThrow('Las posiciones deben ser números enteros');
        });
        test('getData debería retornar una copia de los datos', () => {
            const data = matrix.getData();
            expect(data).toEqual([
                [1, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 1]
            ]);
            data[0][0] = 999;
            expect(matrix.getElement(0, 0)).toBe(1);
        });
        test('toArray debería ser alias de getData', () => {
            expect(matrix.toArray()).toEqual(matrix.getData());
        });
    });
    describe('Operaciones avanzadas', () => {
        test('getDiagonalSum debería calcular la suma correctamente', () => {
            const matrix = Matrix_1.Matrix.createDiagonalMatrix({ size: 3, fillDiagonal: 2 });
            expect(matrix.getDiagonalSum()).toBe(6);
            const matrix2 = Matrix_1.Matrix.createDiagonalMatrix({ size: 5, fillDiagonal: 1 });
            expect(matrix2.getDiagonalSum()).toBe(5);
        });
        test('getDiagonalElements debería retornar elementos de la diagonal', () => {
            const matrix = Matrix_1.Matrix.createDiagonalMatrix({ size: 3, fillDiagonal: 7 });
            expect(matrix.getDiagonalElements()).toEqual([7, 7, 7]);
        });
        test('getNonDiagonalCount debería contar elementos no diagonales', () => {
            const matrix3x3 = Matrix_1.Matrix.createDiagonalMatrix({ size: 3 });
            expect(matrix3x3.getNonDiagonalCount()).toBe(6);
            const matrix5x5 = Matrix_1.Matrix.createDiagonalMatrix({ size: 5 });
            expect(matrix5x5.getNonDiagonalCount()).toBe(20);
        });
        test('toString debería formatear la matriz correctamente', () => {
            const matrix = Matrix_1.Matrix.createDiagonalMatrix({ size: 2 });
            const str = matrix.toString();
            expect(str).toContain('1');
            expect(str).toContain('0');
            expect(str.split('\n')).toHaveLength(2);
        });
        test('clone debería crear una copia independiente', () => {
            const original = Matrix_1.Matrix.createDiagonalMatrix({ size: 2 });
            const clone = original.clone();
            expect(clone.equals(original)).toBe(true);
            clone.setElement(0, 1, 999);
            expect(clone.equals(original)).toBe(false);
            expect(original.getElement(0, 1)).toBe(0);
        });
        test('equals debería comparar matrices correctamente', () => {
            const matrix1 = Matrix_1.Matrix.createDiagonalMatrix({ size: 2 });
            const matrix2 = Matrix_1.Matrix.createDiagonalMatrix({ size: 2 });
            const matrix3 = Matrix_1.Matrix.createDiagonalMatrix({ size: 3 });
            expect(matrix1.equals(matrix2)).toBe(true);
            expect(matrix1.equals(matrix3)).toBe(false);
            matrix2.setElement(0, 1, 5);
            expect(matrix1.equals(matrix2)).toBe(false);
        });
    });
    describe('Casos extremos', () => {
        test('debería manejar matriz 1x1', () => {
            const matrix = Matrix_1.Matrix.createDiagonalMatrix({ size: 1 });
            expect(matrix.getSize()).toBe(1);
            expect(matrix.getElement(0, 0)).toBe(1);
            expect(matrix.getDiagonalSum()).toBe(1);
            expect(matrix.getNonDiagonalCount()).toBe(0);
        });
        test('debería manejar matrices grandes', () => {
            const matrix = Matrix_1.Matrix.createDiagonalMatrix({ size: 100 });
            expect(matrix.getSize()).toBe(100);
            expect(matrix.getDiagonalSum()).toBe(100);
            expect(matrix.getElement(50, 50)).toBe(1);
            expect(matrix.getElement(25, 75)).toBe(0);
        });
    });
});
//# sourceMappingURL=Matrix.test.js.map