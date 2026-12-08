import { PrismaPg } from "@prisma/adapter-pg";
import { apiEnv } from "@kadashi/env/api";
import { PrismaClient } from "../generated/prisma/client";

/**
 * Singleton do PrismaClient p/ evitar abrir conexões novas em hot-reload
 * e em múltiplos imports. Prisma v7: client Rust-free gerado em
 * `src/generated/prisma` + driver adapter (@prisma/adapter-pg — Neon aceita
 * connection string Postgres c/ sslmode=require).
 *
 * Client é construído lazy (Proxy) no 1º acesso — importar o módulo não
 * crasha; erro de env/conexão aparece onde a query acontece. A URL vem
 * sempre de @kadashi/env (validação zod), nunca de process.env direto.
 */
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createClient(): PrismaClient {
  const adapter = new PrismaPg({ connectionString: apiEnv.DATABASE_URL });
  return new PrismaClient({
    adapter,
    log: ["warn", "error"],
  });
}

function getClient(): PrismaClient {
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = createClient();
  }
  return globalForPrisma.prisma;
}

export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    return Reflect.get(getClient(), prop);
  },
});
