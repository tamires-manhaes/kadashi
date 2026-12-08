# Spec — Kagashi (kagashi.dev)

## 1. Visão geral

App de chat com LLM self-hosted (Ollama Cloud) que serve de fundação técnica para os demais projetos do portfólio. Diferencial vs. clone genérico de ChatGPT: controle total do streaming, gerenciamento de modelos, tool-calling visível na UI, autenticação própria (email + senha com OTP) e observabilidade (tokens, custo, latência, telemetria) sem gateway pago.

## 2. Objetivo de portfólio

Demonstra: streaming SSE end-to-end, client de LLM próprio (não SDK fechado), function-calling com renderização de tool calls na UI, monorepo com packages compartilháveis (auth/email/env/logger), migrações versionadas (Prisma). Aparece como "construí a stack de chat — auth, e-mail, telemetria — não só consumi".

## 3. Stack

Monorepo pnpm + Turborepo, Node 22, TypeScript. Repo layout:

```
apps/api   — API Fastify (auth, e-mail, telemetria, chat) + Prisma 7
apps/web   — Frontend Next.js 15 (App Router) — app de chat
apps/lp    — Landing page Next.js (site público)
packages/auth    — better-auth plugável (prisma adapter + emailOTP)
packages/email   — Resend + react-email (OTP, reset de senha, welcome)
packages/env     — validação de env por projeto (t3-oss/env-core + zod)
packages/logger  — pino (pretty em dev, JSON em prod) + redact
packages/posthog — analytics + error tracking server-side (posthog-node)
packages/config  — tsconfig/eslint compartilhados
```

- **DB**: Postgres (Neon) via Prisma 7 (client gerado, driver `@prisma/adapter-pg`; URL em `prisma.config.ts`), migrações versionadas em `apps/api/prisma/migrations`
- **Auth**: better-auth 1.7 (`better-auth/minimal` + prisma adapter), email+senha e email OTP
- **E-mail**: Resend + templates react-email
- **Logs/telemetria**: pino (api) + PostHog (analytics + exceptions, web via `@posthog/next`)
- **Web**: Next 15 + React 19 + Tailwind 4; Zustand e React Query entram com as features de chat
- **Testes**: Vitest (api, web; apps/lp roda lint/types apenas)

## 4. Funcionalidades

### Implementadas (base da fundação)
- Monorepo scaffold: turbo (dev/build/test/lint/check-types/db:*), `.env` único na raiz validado por projeto
- API Fastify: `/health`, CORS configurado p/ web (3000) + lp (3002) com credentials, logger pino
- Prisma 7 + Neon: client gerado em `apps/api/src/generated/prisma`, migração inicial (User/Session/Account/Verification)
- Landing page (`apps/lp`), em inglês, com ícone e brand colors
- Web app base (`apps/web`) com providers, PostHog plugin e testes de smoke

### Auth (board F1 — em progresso)
- better-auth plugável em `packages/auth`: `betterAuth` de `better-auth/minimal` + `prismaAdapter(prisma, { provider: "postgresql" })`
- Email + senha com verify email; plugin emailOTP (6 dígitos, expira 600s) p/ sign-in por código
- Reset de senha (`sendResetPassword` → `@kadashi/email`)
- Rotas catch-all `/api/auth/*` registradas no Fastify; `trustedOrigins` = web + lp
- Env: `BETTER_AUTH_SECRET` (≥32 chars); `RESEND_API_KEY`/`EMAIL_FROM` (dry-run quando sem key)
- `Account` guarda tokens OAuth por provider (estrutura pronta p/ social login pós-MVP)

### Chat — MVP (board F3)
- Múltiplas conversas (criar, renomear, arquivar, deletar), sidebar estilo Notion
- Streaming token-a-token via SSE, com indicador de estado (thinking / tool / gerando)
- Seleção de modelo por conversa: `qwen3`, `llama3.1`, `deepseek-r1` (pulldown c/ metadados: params, context window)
- System prompt editável por conversa + biblioteca de prompts salvos
- Parâmetros por request: temperature, top_p, num_ctx — UI avançada colapsável
- Modo **reasoning**: colapsável "thinking" quando modelo for `deepseek-r1`
- Histórico persistido, retry/regenerate, editar mensagem anterior e forcar (branching)
- Markdown + code highlighting + copy button + streaming de código renderizado
- `ollama` (JS SDK) apontando p/ Ollama Cloud via env `OLLAMA_HOST` / API compatível OpenAI

### Tool-calling (diferencial)
- Tools definidas em TS no servidor (módulo `tools/` da api): `fetch_url`, `calculator`, `current_time`, fake `weather`
- UI mostra o ciclo: request → tool call card (nome + args JSON) → resultado → continuação
- Loop agéntico no servidor (max 5 iterações) implementado sem framework

### Pós-MVP
- Comparação lado-a-lado (A/B de modelos na mesma pergunta)
- Export de conversa (MD/JSON)
- Social login (Google/GitHub) via provider no better-auth (`Account` já modelado)
- RAG plugável (reusada pelo projeto 02) — interface `Retriever`

## 5. Arquitetura

```
apps/web ──SSE──> apps/api (Fastify)
                    /api/chat: monta prompt, gerencia loop de tools (controller puro)
                    ├──> Ollama Cloud (stream)
                    └──> Postgres/Neon (persist ao final do stream)
apps/web ──REST──> /api/conversations (CRUD), /api/models
apps/*  ────────> /api/auth/* (better-auth; sessão via cookie, credentials: true)
packages/logger (pino)   → logs estruturados, redaction de PII
packages/posthog         → analytics + captureException no error handler
Redis: rate limit por IP (20 msg/min) — entra junto do MVP do chat
```

- Controller de chat é TS puro (sem dependência de Fastify/Next) → testável
- Evento de streaming tipado: `token | tool_call | tool_result | usage | error | done`
- WS não necessário — polling/streaming basta
- Auth separada em `packages/auth`: api consome a instância; web consome helpers de client

## 6. Modelo de dados

Migração inicial (auth, board F1) já aplicada; modelos de chat entram no F3.

```prisma
// board F1 (aplicada)
User         { id, name, email (unique), emailVerified, image, createdAt, updatedAt }
Session      { id, token (unique), expiresAt, ipAddress, userAgent, userId → User }
Account      { id, providerId, accountId, userId → User, accessToken?, refreshToken?,
               idToken?, scope?, password? }          // better-auth credentials/OAuth
Verification { id, identifier, value, expiresAt }      // OTP e tokens de verificação

// board F3
Conversation { id, title, model, systemPrompt, params Json, archived, createdAt, updatedAt }
Message      { id, conversationId, role, content, reasoning, toolCalls Json?, toolCallId?,
               model, tokensIn, tokensOut, latencyMs, createdAt }  // index (conversationId, createdAt)
PromptLibrary{ id, name, body, tags String[] }
```

## 7. API

- `POST /health`-style healthcheck: `GET /health` (implementado)
- `/api/auth/*` — better-auth (email/senha, emailOTP, reset password) (F1)
- `GET/POST/PATCH/DELETE /api/conversations[/:id]` (F3)
- `POST /api/chat` (body: conversationId, content) → `text/event-stream` (F3)
- `GET /api/models` — modelos disponíveis + metadata (F3)
- `POST /api/conversations/:id/regenerate` — da mensagem N (F3)

## 8. Requisitos não-funcionais

- Time-to-first-token < 1.5s (exibir métrica na UI)
- Rate limit 20 msg/min/IP (Redis)
- Custo/token acumulado por conversa, exibido no header
- Abortable: cancelar stream pelo cliente encerra request no serviço (AbortController propagado)
- Env validada por projeto (`@kadashi/env`); `.env` na raiz; nunca em código
- Logs pino com redaction (`@kadashi/logger/redact`); PostHog captura exceptions server-side
- Suite Vitest p/ controller de chat + contract test mockando stream; smoke p/ auth/email

## 9. Critérios de aceite

- [ ] Streaming renderiza token a token em 100% dos navegadores-alvo
- [ ] Fluxo auth completo: cadastro → OTP por e-mail → sessão; reset de senha funcional (dry-run Resend em dev)
- [ ] Tool call aparece na UI com args e resposta colapsáveis
- [ ] Branching: editar msg antiga cria fork e permite alternar
- [ ] PostHog mostra analytics/exceptions por request; logs pino estruturados
- [ ] Testes do controller cobrem loop de tools incl. tool que falha
