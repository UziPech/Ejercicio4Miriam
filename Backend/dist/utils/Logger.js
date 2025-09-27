"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Logger = void 0;
class Logger {
    static logLevel = 'info';
    static setLogLevel(level) {
        this.logLevel = level;
    }
    static debug(message, ...args) {
        if (this.shouldLog('debug')) {
            process.stdout.write(`[DEBUG] ${new Date().toISOString()} - ${message}\n`);
            if (args.length > 0) {
                process.stdout.write(`${JSON.stringify(args, null, 2)}\n`);
            }
        }
    }
    static info(message, ...args) {
        if (this.shouldLog('info')) {
            process.stdout.write(`[INFO] ${new Date().toISOString()} - ${message}\n`);
            if (args.length > 0) {
                process.stdout.write(`${JSON.stringify(args, null, 2)}\n`);
            }
        }
    }
    static warn(message, ...args) {
        if (this.shouldLog('warn')) {
            process.stderr.write(`[WARN] ${new Date().toISOString()} - ${message}\n`);
            if (args.length > 0) {
                process.stderr.write(`${JSON.stringify(args, null, 2)}\n`);
            }
        }
    }
    static error(message, error, ...args) {
        if (this.shouldLog('error')) {
            process.stderr.write(`[ERROR] ${new Date().toISOString()} - ${message}\n`);
            if (error) {
                if (error instanceof Error) {
                    process.stderr.write(`${error.stack}\n`);
                }
                else {
                    process.stderr.write(`${JSON.stringify(error, null, 2)}\n`);
                }
            }
            if (args.length > 0) {
                process.stderr.write(`${JSON.stringify(args, null, 2)}\n`);
            }
        }
    }
    static shouldLog(level) {
        const levels = { debug: 0, info: 1, warn: 2, error: 3 };
        return levels[level] >= levels[this.logLevel];
    }
}
exports.Logger = Logger;
//# sourceMappingURL=Logger.js.map