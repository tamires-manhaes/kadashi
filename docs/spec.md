# Spec — Kagashi (kagashi.dev)

## 1. Visão geral

App de chat com LLM self-hosted (Ollama Cloud) que serve de fundação técnica para os demais projetos do portfólio. Diferencial vs. clone genérico de ChatGPT: controle total do streaming, gerenciamento de modelos, tool-calling visível na UI e observabilidade de LLM (tokens, custo, latência) sem gateway pago.

## 2. Objetivo de portfólio

Demonstra: streaming SSE end-to-end, client de LLM próprio (não SDK fechado), function-calling com renderização de tool calls na UI, arquitetura de mensagens versionada, testes de contract. Aparece como "construí a stack de chat, não só consumi".

## 3. Stack

- TypeScript + Node 22, Next.js 15 (App Router)
- Postgres + Prisma; Redis (cache de sessão/rate limit)
- `ollama` (JS SDK) apontando para Ollama Cloud via env `OLLAMA_HOST` / API compatível OpenAI
- Tailwind + shadcn/ui + Zustand (estado de conversa) + React Query
- Langfuse para traces de LLM; pino para logs

## 4. Funcionalidades

### MVP
- Múltiplas conversas (criar, renomear, arquivar, deletar), sidebar estilo Notion
- Streaming token-a-token via SSE, com indicador de estado (thinking / tool / gerando)
- Seleção de modelo por conversa: `qwen3`, `llama3.1`, `deepseek-r1` (pulldown c/ metadados: params, context window)
- System prompt editável por conversa + biblioteca de prompts salvos
- Parâmetros por request: temperature, top_p, num_ctx — UI avançada colapsável
- Modo **reasoning**: exibe colapsável "thinking" quando modelo for `deepseek-r1`
- Histórico persistido, retry/regenerate, editar mensagem anterior e forcar (branching)
- Markdown + code highlighting + copy button + streaming de código renderizado

### Tool-calling (diferencial)
- Definir tools em TS no servidor (módulo `tools/`): `fetch_url`, `calculator`, `current_time`, fake `weather`
- UI mostra o ciclo: request → tool call card (nome + args JSON) → resultado → continuação
- Loop agéntico no servidor (max 5 iterações) implementado sem framework

### Pós-MVP
- RAG plugável (reusado depois pelo projeto 02) — interface `Retriever`
- Comparação lado-a-lado (A/B de modelos na mesma pergunta)
- Export de conversa (MD/JSON)
- Autenticação (Auth.js) multi-usuário

## 5. Arquitetura

```
Browser ──SSE──> /api/chat (Next Route Handler)
                   │ monta prompt, gerencia loop de tools (controller)
                   ├──> Ollama Cloud (stream)
                   └──> Postgres (persist ao final do stream)
Browser ──REST──> /api/conversations (CRUD)
       ────WS não necessário — polling/streaming basta
Redis: rate limit por IP + cache de metadados de modelos
```

- Controller de chat é puro TS (sem dependência de Next) → testável
- Evento de streaming tipado: `token | tool_call | tool_result | usage | error | done`

## 6. Modelo de dados

```prisma
Conversation { id, title, model, systemPrompt, params Json, archived, createdAt, updatedAt }
Message      { id, conversationId, role, content, reasoning, toolCalls Json?, toolCallId?,
               model, tokensIn, tokensOut, latencyMs, createdAt }  // index (conversationId, createdAt)
PromptLibrary{ id, name, body, tags String[] }
```

## 7. API

- `GET/POST/PATCH/DELETE /api/conversations[/:id]`
- `POST /api/chat` (body: conversationId, content) → `text/event-stream`
- `GET /api/models` — modelos disponíveis + metadata
- `POST /api/conversations/:id/regenerate` — da mensagem N

## 8. Requisitos não-funcionais

- Time-to-first-token < 1.5s (exibir métrica na UI)
- Rate limit 20 msg/min/IP
- Custo/token acumulado por conversa, exibido no header
- Abortable: cancelar stream pelo cliente encerra request no serviço (AbortController propagado)
- Suite Vitest para controller + contract test mockando stream

## 9. Critérios de aceite

- [ ] Streaming renderiza token a token em 100% dos navegadores-alvo
- [ ] Tool call aparece na UI com args e resposta colapsáveis
- [ ] Branching: editar msg antiga cria fork e permite alternar
- [ ] Logs no Langfuse mostram trace completo por request
- [ ] Testes do controller cobrem loop de tools incl. tool que falha
