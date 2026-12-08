# Auth server — `@kadashi/auth` + catch-all `/api/auth/*`

Issue [#14](https://github.com/tamires-manhaes/kadashi/issues/14) (T2) · parent [#1](https://github.com/tamires-manhaes/kadashi/issues/1) (F01) · branch `task/auth-server` · size M

## Scope

**In**
- better-auth instance wired with `prismaAdapter` (postgresql), per the TODO list in `packages/auth/src/index.ts`
- `emailAndPassword` enabled + `sendResetPassword` hook → `@kadashi/email`
- `emailOTP` plugin (6 digits, 600 s expiry) → `@kadashi/email`
- catch-all `/api/auth/*` registered on Fastify (`apps/api/src/app.ts` TODO [F1]); `trustedOrigins` for web + lp
- Prisma models/migration required by better-auth's Postgres adapter

**Out** (and where each goes)
- Web auth screens (`v-signin`, `v-signup`, `v-recover`, `v-reset`) — web tasks T4–T8 under parent #1
- Email template design (react-email) — parent #1 (`@kadashi/email`)
- Social/OAuth login (drawn in the prototype) — follow-up under #1
- Redis-backed session cache — follow-up; sessions Prisma/Postgres-only (see the issue's Assumptions)

## References

- Prototype auth views (immutable SHA): [`docs/prototype/prototype.html` @ `7892e27`](https://github.com/tamires-manhaes/kadashi/blob/7892e2796d68f7fb4b0a6b203d0c7f225d5e1124/docs/prototype/prototype.html) — relevant only to the downstream web tasks, not this API task ([current](https://github.com/tamires-manhaes/kadashi/blob/develop/docs/prototype/prototype.html))
- [`docs/spec.md`](../../spec.md) §3 (stack), §5 (architecture), §8 (NFRs) — owns values; not copied here
- [`packages/auth/src/index.ts`](../../../packages/auth/src/index.ts) — stub with the intended better-auth setup
- [`apps/api/src/app.ts`](../../../apps/api/src/app.ts) — TODO [F1] registration point
