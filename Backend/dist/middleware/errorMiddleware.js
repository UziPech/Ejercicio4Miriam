"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jsonErrorHandler = exports.notFoundHandler = exports.errorHandler = void 0;
const errorHandler = (error, req, res, next) => {
    const timestamp = new Date().toISOString();
    const errorLog = `[ERROR] ${timestamp} - ${req.method} ${req.url} - ${error.message}`;
    if (process.env.NODE_ENV === 'development') {
        process.stderr.write(`${errorLog}\n${error.stack}\n`);
    }
    else {
        process.stderr.write(`${errorLog}\n`);
    }
    const response = {
        success: false,
        message: 'Error interno del servidor',
        timestamp: new Date(),
        errors: process.env.NODE_ENV === 'development'
            ? [error.message]
            : ['Ha ocurrido un error interno']
    };
    res.status(500).json(response);
};
exports.errorHandler = errorHandler;
const notFoundHandler = (req, res, next) => {
    const response = {
        success: false,
        message: `Ruta no encontrada: ${req.method} ${req.url}`,
        timestamp: new Date(),
        errors: [`El endpoint ${req.url} no existe`]
    };
    res.status(404).json(response);
};
exports.notFoundHandler = notFoundHandler;
const jsonErrorHandler = (error, req, res, next) => {
    if (error instanceof SyntaxError && 'body' in error) {
        const response = {
            success: false,
            message: 'JSON inválido en el cuerpo de la petición',
            timestamp: new Date(),
            errors: ['El formato JSON es incorrecto']
        };
        res.status(400).json(response);
        return;
    }
    next(error);
};
exports.jsonErrorHandler = jsonErrorHandler;
//# sourceMappingURL=errorMiddleware.js.map