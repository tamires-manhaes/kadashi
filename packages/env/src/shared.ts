import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

/**
 * variáveis compartilhadas entre projetos (api + web + lp).
 * O `.env` único fica na raiz do monorepo — cada app carrega o arquivo
 * da raiz via `dotenv-cli` (script `dev`/`build` de cada app).
 */
export function createSharedEnv() {
  return createEnv({
    server: {
      APP_URL: z.url().default("http://localhost:3000"),
    },
    runtimeEnv: process.env,
  });
}
