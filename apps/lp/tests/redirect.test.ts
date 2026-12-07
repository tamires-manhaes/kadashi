import { describe, expect, it } from "vitest";
import { DEFAULT_REDIRECT_URL, getRedirectTarget } from "@/lib/redirect";

describe("getRedirectTarget", () => {
  it("retorna a URL configurada", () => {
    expect(getRedirectTarget("https://app.kagashi.dev")).toBe(
      "https://app.kagashi.dev",
    );
  });

  it("retorna o default quando não há env", () => {
    expect(getRedirectTarget(undefined)).toBe(DEFAULT_REDIRECT_URL);
    expect(DEFAULT_REDIRECT_URL).toContain("localhost:3000");
  });
});
