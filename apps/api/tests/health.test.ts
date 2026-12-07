import { describe, expect, it } from "vitest";

import { buildApp } from "../src/app";

// smoke test do esqueleto — features em https://github.com/users/tamires-manhaes/projects/5
describe("app (fastify.inject) — smoke", () => {
  it("GET /health → 200 com status ok", async () => {
    const app = await buildApp({ logLevel: "silent" });

    const res = await app.inject({ method: "GET", url: "/health" });
    expect(res.statusCode).toBe(200);

    const body = res.json() as { status: string; service: string };
    expect(body.status).toBe("ok");
    expect(body.service).toBe("api");

    await app.close();
  });
});
