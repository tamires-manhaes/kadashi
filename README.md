# Kagashi — kadashi.dev

> **Talk to your models. See what they think.**

Self-hosted LLM chat playground — a chat stack, not just API consumption.
Monorepo (Turborepo + pnpm): Next.js app, Fastify API, static landing page.
Foundation for the projects in this portfolio.

> **Status: skeleton.** Features are tracked on the board:
> https://github.com/users/tamires-manhaes/projects/5/views/1
> Product spec: `docs/spec.md` · Prototypes: `docs/prototype/`

**Why Kagashi?** It blends _Kagami_ (鏡, "mirror") and _Tadashi_ (忠, "fidelity/precision"): mirror what happens inside the model with full transparency — token-by-token streaming, collapsible reasoning, live tool-calling and exact token costs. Zero black boxes, no paid gateways.

## Structure

```
apps/
  web      Next.js 15 (App Router) + Tailwind + @posthog/next wired
  api      Fastify 5 + Prisma 6 (Neon) + pino — /health only + TODOs
  lp       Static Next.js (output: "export") with redirect to web
packages/
  config   tsconfigs (base/node/react/next) + eslint preset
  env      zod validation per app — exports ./api ./web ./client
  logger   pino (pretty dev / JSON prod, redact)            [done]
  posthog  stub → F2 (posthog-node)
  auth     stub → F1 (better-auth + prisma adapter + emailOTP)
  email    stub → F1 (Resend + react-email)
```

Package wiring happens with the board features (F1/F2/F3).

## Env

Single `.env` at the repo root (see `.env.example`), variables grouped per
project. App scripts load the root file via `dotenv-cli`; `@kadashi/env`
validates only its project's group.

```bash
cp .env.example .env   # fill DATABASE_URL, BETTER_AUTH_SECRET, etc.
```

## Scripts (root, via turbo)

```bash
pnpm dev           # web (:3000) + api (:3001) + lp (:3002) in parallel
pnpm build         # all apps
pnpm test          # vitest (web + api + lp)
pnpm lint          # eslint across the workspace
pnpm check-types   # tsc --noEmit
pnpm db:generate   # prisma generate
pnpm db:push       # dev schema straight to Neon
pnpm db:migrate    # prisma migrate dev
```

Branch flow (per board): task branch → merge into feature branch
(`feat/<slug>`) → PR feature → `main` once all child tasks are done.
