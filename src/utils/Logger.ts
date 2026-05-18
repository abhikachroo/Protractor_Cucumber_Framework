type LogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR';

export class Logger {
  constructor(private context: string) {}

  private log(level: LogLevel, message: string, data?: unknown): void {
    const ts = new Date().toISOString();
    const entry = `[${ts}] [${level}] [${this.context}] ${message}`;
    console.log(data ? `${entry} ${JSON.stringify(data, null, 2)}` : entry);
  }

  debug(message: string, data?: unknown): void {
    this.log('DEBUG', message, data);
  }

  info(message: string, data?: unknown): void {
    this.log('INFO', message, data);
  }

  warn(message: string, data?: unknown): void {
    this.log('WARN', message, data);
  }

  error(message: string, data?: unknown): void {
    this.log('ERROR', message, data);
  }
}
