"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const MatrixService_1 = require("../services/MatrixService");
describe('MatrixService', () => {
    let service;
    let config;
    beforeEach(() => {
        config = {
            maxMatrixSize: 1000,
            defaultMatrixSize: 5,
            port: 3000,
            corsOrigin: 'http://localhost:3001'
        };
        service = new MatrixService_1.MatrixService(config);
    });
    describe('createDiagonalMatrix', () => {
        test('debería crear matriz diagonal correctamente', async () => {
            const result = await service.createDiagonalMatrix(3);
            expect(result.size).toBe(3);
            expect(result.matrix).toEqual([
                [1, 0, 0],
                [0, 1, 0],
                [0, 0, 1]
            ]);
            expect(result.diagonalSum).toBe(3);
            expect(result.totalElements).toBe(9);
            expect(result.metadata.diagonalElements).toBe(3);
            expect(result.metadata.nonDiagonalElements).toBe(6);
        });
        test('debería lanzar error para tamaño inválido', async () => {
            await expect(service.createDiagonalMatrix(0)).rejects.toThrow();
            await expect(service.createDiagonalMatrix(-1)).rejects.toThrow();
            await expect(service.createDiagonalMatrix(1001)).rejects.toThrow();
        });
        test('debería incluir metadata correcta', async () => {
            const result = await service.createDiagonalMatrix(4);
            expect(result.metadata).toHaveProperty('createdAt');
            expect(result.metadata.createdAt).toBeInstanceOf(Date);
            expect(result.metadata.diagonalElements).toBe(4);
            expect(result.metadata.nonDiagonalElements).toBe(12);
        });
    });
    describe('getMatrixInfo', () => {
        test('debería analizar matriz existente', async () => {
            const matrix = [[1, 0], [0, 1]];
            const result = await service.getMatrixInfo(matrix);
            expect(result.size).toBe(2);
            expect(result.diagonalSum).toBe(2);
            expect(result.totalElements).toBe(4);
        });
        test('debería lanzar error para matriz inválida', async () => {
            await expect(service.getMatrixInfo([])).rejects.toThrow();
            await expect(service.getMatrixInfo([[1, 2], [3]])).rejects.toThrow();
        });
    });
    describe('generateMatrixSeries', () => {
        test('debería generar múltiples matrices', async () => {
            const results = await service.generateMatrixSeries([2, 3, 4]);
            expect(results).toHaveLength(3);
            expect(results[0].size).toBe(2);
            expect(results[1].size).toBe(3);
            expect(results[2].size).toBe(4);
        });
        test('debería manejar tamaños inválidos sin fallar completamente', async () => {
            const results = await service.generateMatrixSeries([2, -1, 3]);
            expect(results.length).toBeLessThanOrEqual(2);
            results.forEach(result => {
                expect(result.size).toBeGreaterThan(0);
            });
        });
    });
    describe('compareMatrices', () => {
        test('debería comparar matrices iguales', () => {
            const matrix1 = [[1, 0], [0, 1]];
            const matrix2 = [[1, 0], [0, 1]];
            const result = service.compareMatrices(matrix1, matrix2);
            expect(result.areEqual).toBe(true);
            expect(result.differences).toHaveLength(0);
            expect(result.similarity).toBe(100);
        });
        test('debería detectar diferencias entre matrices', () => {
            const matrix1 = [[1, 0], [0, 1]];
            const matrix2 = [[1, 1], [0, 1]];
            const result = service.compareMatrices(matrix1, matrix2);
            expect(result.areEqual).toBe(false);
            expect(result.differences).toHaveLength(1);
            expect(result.differences[0]).toEqual({
                row: 0,
                col: 1,
                value1: 0,
                value2: 1
            });
            expect(result.similarity).toBe(75);
        });
        test('debería manejar matrices de diferente tamaño', () => {
            const matrix1 = [[1, 0], [0, 1]];
            const matrix2 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
            const result = service.compareMatrices(matrix1, matrix2);
            expect(result.areEqual).toBe(false);
            expect(result.similarity).toBe(0);
        });
    });
    describe('validateMatrixSize', () => {
        test('debería validar tamaños correctos', () => {
            const result = service.validateMatrixSize(5);
            expect(result.isValid).toBe(true);
            expect(result.errors).toHaveLength(0);
        });
        test('debería rechazar tamaños inválidos', () => {
            let result = service.validateMatrixSize(0);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('El tamaño debe ser mayor que cero');
            result = service.validateMatrixSize(-5);
            expect(result.isValid).toBe(false);
            result = service.validateMatrixSize(1001);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('El tamaño no puede exceder 1000');
            result = service.validateMatrixSize(3.5);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('El tamaño debe ser un número entero');
        });
    });
    describe('getMatrixStatistics', () => {
        test('debería calcular estadísticas correctas para matriz identidad', () => {
            const matrix = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
            const stats = service.getMatrixStatistics(matrix);
            expect(stats.size).toBe(3);
            expect(stats.totalElements).toBe(9);
            expect(stats.diagonalSum).toBe(3);
            expect(stats.nonDiagonalSum).toBe(0);
            expect(stats.diagonalElements).toEqual([1, 1, 1]);
            expect(stats.hasOnlyDiagonalOnes).toBe(true);
            expect(stats.hasOnlyNonDiagonalZeros).toBe(true);
            expect(stats.isIdentityMatrix).toBe(true);
        });
        test('debería calcular estadísticas correctas para matriz no identidad', () => {
            const matrix = [[2, 1], [0, 3]];
            const stats = service.getMatrixStatistics(matrix);
            expect(stats.diagonalSum).toBe(5);
            expect(stats.nonDiagonalSum).toBe(1);
            expect(stats.hasOnlyDiagonalOnes).toBe(false);
            expect(stats.hasOnlyNonDiagonalZeros).toBe(false);
            expect(stats.isIdentityMatrix).toBe(false);
        });
    });
    describe('getSuggestedSizes', () => {
        test('debería retornar tamaños sugeridos válidos', () => {
            const sizes = service.getSuggestedSizes();
            expect(Array.isArray(sizes)).toBe(true);
            expect(sizes.length).toBeGreaterThan(0);
            sizes.forEach(size => {
                expect(size).toBeGreaterThan(0);
                expect(size).toBeLessThanOrEqual(config.maxMatrixSize);
            });
        });
    });
    describe('formatMatrixForDisplay', () => {
        test('debería formatear matriz básicamente', () => {
            const matrix = [[1, 0], [0, 1]];
            const formatted = service.formatMatrixForDisplay(matrix);
            expect(typeof formatted).toBe('string');
            expect(formatted).toContain('1');
            expect(formatted).toContain('0');
        });
        test('debería aplicar opciones de formato', () => {
            const matrix = [[1, 0], [0, 1]];
            const formatted = service.formatMatrixForDisplay(matrix, {
                padding: 5,
                separator: ' | ',
                highlightDiagonal: true
            });
            expect(formatted).toContain('[');
            expect(formatted).toContain(']');
            expect(formatted).toContain(' | ');
        });
    });
});
//# sourceMappingURL=MatrixService.test.js.map