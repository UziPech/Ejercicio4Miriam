/**
 * Logger utilitario para la aplicación
 */

export class Logger {
  private static logLevel: 'debug' | 'info' | 'warn' | 'error' = 'info';

  public static setLogLevel(level: 'debug' | 'info' | 'warn' | 'error'): void {
    this.logLevel = level;
  }

  public static debug(message: string, ...args: any[]): void {
    if (this.shouldLog('debug')) {
      process.stdout.write(`[DEBUG] ${new Date().toISOString()} - ${message}\n`);
      if (args.length > 0) {
        process.stdout.write(`${JSON.stringify(args, null, 2)}\n`);
      }
    }
  }

  public static info(message: string, ...args: any[]): void {
    if (this.shouldLog('info')) {
      process.stdout.write(`[INFO] ${new Date().toISOString()} - ${message}\n`);
      if (args.length > 0) {
        process.stdout.write(`${JSON.stringify(args, null, 2)}\n`);
      }
    }
  }

  public static warn(message: string, ...args: any[]): void {
    if (this.shouldLog('warn')) {
      process.stderr.write(`[WARN] ${new Date().toISOString()} - ${message}\n`);
      if (args.length > 0) {
        process.stderr.write(`${JSON.stringify(args, null, 2)}\n`);
      }
    }
  }

  public static error(message: string, error?: Error | any, ...args: any[]): void {
    if (this.shouldLog('error')) {
      process.stderr.write(`[ERROR] ${new Date().toISOString()} - ${message}\n`);
      if (error) {
        if (error instanceof Error) {
          process.stderr.write(`${error.stack}\n`);
        } else {
          process.stderr.write(`${JSON.stringify(error, null, 2)}\n`);
        }
      }
      if (args.length > 0) {
        process.stderr.write(`${JSON.stringify(args, null, 2)}\n`);
      }
    }
  }

  private static shouldLog(level: 'debug' | 'info' | 'warn' | 'error'): boolean {
    const levels = { debug: 0, info: 1, warn: 2, error: 3 };
    return levels[level] >= levels[this.logLevel];
  }
}