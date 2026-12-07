import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

/**
 * env client-side (browser). `skipValidation` no SSR/browser p/ não quebrar
 * em ambientes onde as vars ainda não foram inlinadas.
 */
export const clientEnv = createEnv({
  clientPrefix: "NEXT_PUBLIC_",
  client: {
    NEXT_PUBLIC_APP_URL: z.url().default("http://localhost:3000"),
    NEXT_PUBLIC_POSTHOG_KEY: z.string().default(""),
    NEXT_PUBLIC_POSTHOG_HOST: z
      .url()
      .default("https://us.i.posthog.com"),
  },
  runtimeEnvStrict: {
    NEXT_PUBLIC_APP_URL: process.env["NEXT_PUBLIC_APP_URL"],
    NEXT_PUBLIC_POSTHOG_KEY: process.env["NEXT_PUBLIC_POSTHOG_KEY"],
    NEXT_PUBLIC_POSTHOG_HOST: process.env["NEXT_PUBLIC_POSTHOG_HOST"],
  },
  skipValidation:
    typeof process === "undefined" ||
    process.env.SKIP_ENV_VALIDATION === "1",
});

/** app url client-side (fallback p/ localhost em dev) */
export const APP_URL =
  clientEnv["NEXT_PUBLIC_APP_URL"] ?? "http://localhost:3000";
