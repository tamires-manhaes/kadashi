import { buildRedactOptions } from "./redact";
import type { RedactOptions } from "./redact";
import type { Level } from "pino";
import pino from "pino";

export type Logger = pino.Logger;

export interface CreateLoggerOptions {
  /** nome do serviço — aparece como campo `name` */
  name: string;
  level?: Level | (string & {});
  /** pretty em dev; em produção sempre JSON */
  pretty?: boolean;
  base?: Record<string, unknown>;
}

/**
 * Fábrica de loggers pino p/ os serviços do monorepo.
 * - dev: pino-pretty (legível no terminal, `turbo run dev`)
 * - prod: JSON estruturado (Docker/Vercel/ELK)
 * - redação de campos sensíveis sempre ligada
 */
export function createLogger(options: CreateLoggerOptions): Logger {
  const { name, level = "info", pretty, base } = options;

  const transports: pino.TransportSingleOptions | undefined =
    pretty && process.env["NODE_ENV"] !== "production"
      ? {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "SYS:HH:MM:ss.l",
            ignore: "pid,hostname",
          },
        }
      : undefined;

  return pino({
    name,
    level,
    base: { service: name, ...base },
    redact: buildRedactOptions(),
    transport: transports,
  });
}

interface PinoLoggerOptions {
  name: string;
  level: Level;
  base: Record<string, unknown>;
  redact: RedactOptions;
  transport?: pino.TransportSingleOptions;
}

/**
 * Só as opções (sem instância) — p/ frameworks que criam o próprio pino
 * (ex.: fastify `{ logger: loggerOptions('api') }`).
 */
export function loggerOptions(options: CreateLoggerOptions): PinoLoggerOptions {
  const { name, level = "info", pretty, base } = options;

  const transport: pino.TransportSingleOptions | undefined =
    pretty && process.env["NODE_ENV"] !== "production"
      ? {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "SYS:HH:MM:ss.l",
            ignore: "pid,hostname",
          },
        }
      : undefined;

  return {
    name,
    level: level as Level,
    base: { service: name, ...base },
    redact: buildRedactOptions(),
    ...(transport ? { transport } : {}),
  };
}

export { buildRedactOptions } from "./redact";
