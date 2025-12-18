import { serializeError } from './serialize-error';

export const enum LogLevel {
    Error = 0,
    Warn = 1,
    Info = 2,
    Debug = 3
}

export type LogLevelName = keyof typeof LogLevel;

export interface LogMessage {
    level: LogLevel;
    message: string;
    timestamp: string;
    [key: string]: string | boolean | number;
}

export class Logger {
    public readonly level!: LogLevel;
    public readonly write!: (message: string) => void;

    public constructor() {

    }

    public error(message: string, ...args: any[]): void {
        this.log(LogLevel.Error, message, ...args);
    }

    public warn(message: string, ...args: any[]): void {
        this.log(LogLevel.Warn, message, ...args);
    }

    public info(message: string, ...args: any[]): void {
        this.log(LogLevel.Info, message, ...args);
    }

    public debug(message: string, ...args: any[]): void {
        this.log(LogLevel.Debug, message, ...args);
    }

    public log(level: LogLevel, message: string, ...args: any[]): void {
        // Do nothing if the log level is too low.
        if (level > this.level) return;

        
    }
}
