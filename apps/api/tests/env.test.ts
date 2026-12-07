import { describe, expect, it } from "vitest";

import { apiEnv } from "@kadashi/env/api";

describe("env (@kadashi/env/api)", () => {
  it("carrega e faz parse das variáveis do processo", () => {
    expect(apiEnv.PORT).toBeTypeOf("number"); // coerção string → number
    expect(apiEnv.DATABASE_URL).toContain("postgresql://");
    expect(apiEnv.BETTER_AUTH_SECRET.length).toBeGreaterThanOrEqual(32);
  });

  it("usa defaults onde não há env", () => {
    expect(apiEnv.POSTHOG_HOST).toContain("posthog.com");
    expect(apiEnv.EMAIL_FROM).toContain("Kagashi");
  });
});
