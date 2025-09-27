export type MatrixElement = number;
export type MatrixRow = MatrixElement[];
export type MatrixData = MatrixRow[];
export interface MatrixConfig {
    size: number;
    fillDiagonal?: MatrixElement;
    fillOthers?: MatrixElement;
}
export interface IMatrixOperations {
    getData(): MatrixData;
    getSize(): number;
    getElement(row: number, col: number): MatrixElement;
    setElement(row: number, col: number, value: MatrixElement): void;
    isDiagonal(row: number, col: number): boolean;
    toString(): string;
    toArray(): MatrixData;
}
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
export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    message: string;
    timestamp: Date;
    errors?: string[];
}
export interface ValidationResult {
    isValid: boolean;
    errors: string[];
}
export interface AppConfig {
    maxMatrixSize: number;
    defaultMatrixSize: number;
    port: number;
    corsOrigin: string;
}
export * from './index';
//# sourceMappingURL=index.d.ts.map