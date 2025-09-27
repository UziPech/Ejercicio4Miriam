export declare class Logger {
    private static logLevel;
    static setLogLevel(level: 'debug' | 'info' | 'warn' | 'error'): void;
    static debug(message: string, ...args: any[]): void;
    static info(message: string, ...args: any[]): void;
    static warn(message: string, ...args: any[]): void;
    static error(message: string, error?: Error | any, ...args: any[]): void;
    private static shouldLog;
}
//# sourceMappingURL=Logger.d.ts.map