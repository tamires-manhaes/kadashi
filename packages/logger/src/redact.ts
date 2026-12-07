import type { Level } from "pino";

/**
 * Campos sensíveis que NUNCA devem aparecer em logs.
 * Patches caminho-completo do objeto de log (req/res, user, etc).
 */
export const REDACT_PATHS = [
  "req.headers.authorization",
  "req.headers.cookie",
  "req.headers.set-cookie",
  "req.headers['x-api-key']",
  "req.body.password",
  "req.body.token",
  "req.body.secret",
  "req.body.otp",
  "res.headers['set-cookie']",
  "*.password",
  "*.token",
  "*.secret",
] as const;

export type RedactOptions = {
  paths: string[];
  censor: string;
};

export function buildRedactOptions(): RedactOptions {
  return {
    paths: [...REDACT_PATHS],
    censor: "[REDACTED]",
  };
}

export type { Level };
