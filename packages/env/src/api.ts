import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

/**
 * env p/ apps/api (fastify). Toda variável de backend vive aqui.
 * Importe apenas em código server-side.
 */
export const apiEnv = createEnv({
  server: {
    APP_URL: z.url().default("http://localhost:3000"),

    PORT: z.coerce.number().int().default(3001),
    LOG_LEVEL: z
      .enum(["trace", "debug", "info", "warn", "error", "fatal"])
      .default("info"),

    // neon postgres
    DATABASE_URL: z.url(),

    // auth (better-auth)
    BETTER_AUTH_SECRET: z.string().min(32),

    // email (resend)
    RESEND_API_KEY: z.string().default(""),
    EMAIL_FROM: z.string().default("Kagashi <onboarding@resend.dev>"),

    // posthog (analytics + error tracking server-side)
    POSTHOG_API_KEY: z.string().default(""),
    POSTHOG_HOST: z.url().default("https://us.i.posthog.com"),
  },
  runtimeEnv: process.env,
  skipValidation: process.env.SKIP_ENV_VALIDATION === "1",
});
