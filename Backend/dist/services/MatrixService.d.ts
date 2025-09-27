import { MatrixCreationResult, ValidationResult, AppConfig } from '../types';
export declare class MatrixService {
    private readonly config;
    constructor(config: AppConfig);
    createDiagonalMatrix(size: number): Promise<MatrixCreationResult>;
    getMatrixInfo(matrixData: number[][]): Promise<MatrixCreationResult>;
    generateMatrixSeries(sizes: number[]): Promise<MatrixCreationResult[]>;
    compareMatrices(matrix1Data: number[][], matrix2Data: number[][]): {
        areEqual: boolean;
        differences: Array<{
            row: number;
            col: number;
            value1: number;
            value2: number;
        }>;
        similarity: number;
    };
    validateMatrixSize(size: number): ValidationResult;
    getMatrixStatistics(matrixData: number[][]): {
        size: number;
        totalElements: number;
        diagonalSum: number;
        nonDiagonalSum: number;
        diagonalElements: number[];
        hasOnlyDiagonalOnes: boolean;
        hasOnlyNonDiagonalZeros: boolean;
        isIdentityMatrix: boolean;
    };
    getSuggestedSizes(): number[];
    formatMatrixForDisplay(matrixData: number[][], options?: {
        padding?: number;
        separator?: string;
        highlightDiagonal?: boolean;
    }): string;
}
//# sourceMappingURL=MatrixService.d.ts.map