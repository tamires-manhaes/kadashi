import { buildApp } from "./app";
import { apiEnv } from "@kadashi/env/api";

/**
 * Bootstrap mínimo da api. O wiring real (auth, email, posthog, prisma,
 * graceful shutdown) entra junto das features — ver board.
 *
 * TODO [F2]: analytics/posthog: init + shutdown no graceful stop
 * TODO [F1]: createAuth (@kadashi/auth) + registrar rotas /api/auth/*
 */
async function main(): Promise<void> {
  const app = await buildApp();

  try {
    await app.listen({ port: apiEnv.PORT, host: "0.0.0.0" });
    app.log.info(`api em http://localhost:${apiEnv.PORT} (/health)`);
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
