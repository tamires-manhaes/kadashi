# kadashi.dev — monorepo

Monorepo Turborepo + pnpm. App de chat com LLM self-hosted (Kagashi) e
landing page — fundação dos projetos do portfólio.

> **Estado: esqueleto.** As features são implementadas a partir do board:
> https://github.com/users/tamires-manhaes/projects/5/views/1
> Spec do produto: `docs/spec.md` · Protótipos: `docs/prototype/`

## Estrutura

```
apps/
  web      Next.js 15 (App Router) + Tailwind + @posthog/next wired
  api      Fastify 5 + Prisma 6 (Neon) + pino — só /health e TODOs
  lp       Next.js estático (output: export) com redirect p/ web
packages/
  config   tsconfigs (base/node/react/next) + preset eslint
  env      validação zod por projeto — exports ./api ./web ./client
  logger   pino (pretty dev / JSON prod, redact)           [pronto]
  posthog  stub → TODO F2 (posthog-node)
  auth     stub → TODO F1 (better-auth + prisma adapter + emailOTP)
  email    stub → TODO F1 (Resend + react-email)
```

O wiring dos packages acontece junto das features do board (F1/F2/F3).

## Env

Um único `.env` na raiz (veja `.env.example`), variáveis agrupadas por
projeto. Os scripts `dev`/`build` dos apps carregam a raiz com `dotenv-cli`,
`@kadashi/env` valida só o grupo de cada projeto.

```bash
cp .env.example .env   # preencha DATABASE_URL, BETTER_AUTH_SECRET etc.
```

## Scripts (raiz, via turbo)

```bash
pnpm dev           # web (3000) + api (3001) + lp (3002) em paralelo
pnpm build         # build de todos os apps
pnpm test          # vitest (api + web + lp)
pnpm lint          # eslint em todo o workspace
pnpm check-types   # tsc --noEmit
pnpm db:generate   # prisma generate
pnpm db:push       # schema direto pro Neon (dev)
pnpm db:migrate    # prisma migrate dev
```

## Docs

- `docs/spec.md` — spec do produto (fonte de verdade do escopo)
- `docs/prototype/` — protótipos HTML (design system, landing)
