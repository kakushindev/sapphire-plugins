/* eslint-disable @typescript-eslint/consistent-type-imports, class-methods-use-this */
import type { ILogger } from "@sapphire/framework";
import type { Logger, LoggerOptions } from "pino";
// eslint-disable-next-line no-duplicate-imports
import pino from "pino";
import { format } from "node:util";

export class PinoLogger implements ILogger {
    protected pino: Logger;
    /**
     * @link https://getpino.io/#/docs/api?id=options
     */
    public constructor(options: LoggerOptions) {
        this.pino = pino(options);
    }

    public trace(object: any, ...values: readonly unknown[]): void {
        this.logAt("trace", object, values);
    }

    public debug(object: any, ...values: readonly unknown[]): void {
        this.logAt("debug", object, values);
    }

    public info(object: any, ...values: readonly unknown[]): void {
        this.logAt("info", object, values);
    }

    public warn(object: any, ...values: readonly unknown[]): void {
        this.logAt("warn", object, values);
    }

    public error(object: any, ...values: readonly unknown[]): void {
        this.logAt("error", object, values);
    }

    public fatal(object: any, ...values: readonly unknown[]): void {
        this.logAt("fatal", object, values);
    }

    public has(): boolean {
        return true;
    }

    public write(): void {
        throw new Error("Method is not implemented.");
    }

    private logAt(level: "debug" | "error" | "fatal" | "info" | "trace" | "warn", object: any, values: readonly unknown[]): void {
        if (!this.pino.isLevelEnabled(level)) return;
        if (typeof object !== "string") {
            this.pino[level](object, ...(values as [string]));
            return;
        }

        // pino takes the object to merge first, everything else belongs to the message.
        const [first, ...rest] = values;
        if (typeof first === "object" && first !== null) {
            this.pino[level](first, format(object, ...rest));
            return;
        }
        this.pino[level](format(object, ...values));
    }
}
