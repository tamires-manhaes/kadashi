import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    env: {
      NODE_ENV: "test",
      PORT: "4010",
      DATABASE_URL: "postgresql://user:pass@localhost:5432/kadashi_test",
      BETTER_AUTH_SECRET: "test-secret-0123456789abcdef0123456789abcdef",
      RESEND_API_KEY: "",
      POSTHOG_API_KEY: "",
      EMAIL_FROM: "Kagashi <test@kagashi.dev>",
    },
  },
});
