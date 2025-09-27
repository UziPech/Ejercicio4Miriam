import { MatrixData, MatrixElement, IMatrixOperations, MatrixConfig } from '../types';
export declare class Matrix implements IMatrixOperations {
    private readonly data;
    private readonly size;
    private constructor();
    static createDiagonalMatrix(config: MatrixConfig): Matrix;
    static fromArray(data: MatrixData): Matrix;
    private initializeMatrix;
    private fillDiagonal;
    isDiagonal(row: number, col: number): boolean;
    getElement(row: number, col: number): MatrixElement;
    setElement(row: number, col: number, value: MatrixElement): void;
    getSize(): number;
    getData(): MatrixData;
    toArray(): MatrixData;
    toString(): string;
    getDiagonalSum(): number;
    getDiagonalElements(): MatrixElement[];
    getNonDiagonalCount(): number;
    private validatePosition;
    private static isValidSize;
    private static isValidMatrixData;
    clone(): Matrix;
    equals(other: Matrix): boolean;
}
//# sourceMappingURL=Matrix.d.ts.map