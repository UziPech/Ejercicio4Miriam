import { Request, Response, NextFunction } from 'express';
import { AppConfig } from '../types';
export declare class MatrixController {
    private readonly matrixService;
    constructor(config: AppConfig);
    createDiagonalMatrix: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    analyzeMatrix: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    createMatrixBatch: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    compareMatrices: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getSuggestedSizes: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    formatMatrix: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    validateSize: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    healthCheck: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
//# sourceMappingURL=MatrixController.d.ts.map