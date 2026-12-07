import Fastify, {
  type FastifyInstance,
  type FastifyServerOptions,
} from "fastify";
import cors from "@fastify/cors";
import { loggerOptions } from "@kadashi/logger";
import { apiEnv } from "@kadashi/env/api";

export interface BuildAppOptions {
  logLevel?: string;
}

/**
 * Esqueleto do app fastify. Implementação de features vai aqui —
 * backlog: https://github.com/users/tamires-manhaes/projects/5/views/1
 *
 * TODO [F1]: registrar catch-all `/api/auth/*` (better-auth @kadashi/auth)
 * TODO [F2]: analytics (decorate @kadashi/posthog) + captureException no error handler
 * TODO [F3]: rotas /api/conversations[/:id], /api/chat (SSE), /api/models
 */
export async function buildApp(
  options: BuildAppOptions = {},
): Promise<FastifyInstance> {
  const app = Fastify({
    logger: loggerOptions({
      name: "api",
      level: options.logLevel ?? apiEnv.LOG_LEVEL,
      pretty: true,
    }) as unknown as FastifyServerOptions["logger"],
  });

  await app.register(cors, {
    origin: [apiEnv.APP_URL, "http://localhost:3000", "http://localhost:3002"],
    credentials: true,
  });

  app.get("/health", async () => {
    return {
      status: "ok",
      service: "api",
      environment: process.env["NODE_ENV"] ?? "development",
      uptime: Math.round(process.uptime()),
    };
  });

  return app;
}
