import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

/**
 * env p/ apps/web e apps/lp (Next.js) — usado em código server-side
 * (layout, middleware, route handlers, funções lib).
 *
 * Componentes client usam `process.env.NEXT_PUBLIC_*` direto (inline no
 * build pelo Next) ou o `@kadashi/env/client`.
 */
export const webEnv = createEnv({
  server: {
    APP_URL: z.url().default("http://localhost:3000"),
    NEXT_PUBLIC_APP_URL: z.url().default("http://localhost:3000"),
    NEXT_PUBLIC_POSTHOG_KEY: z.string().default(""),
    NEXT_PUBLIC_POSTHOG_HOST: z
      .url()
      .default("https://us.i.posthog.com"),
  },
  runtimeEnv: process.env,
  skipValidation: process.env.SKIP_ENV_VALIDATION === "1",
});
