import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

/**
 * Singleton do PrismaClient p/ evitar abrir conexões novas em hot-reload
 * e em múltiplos imports. Prisma v7: client Rust-free gerado em
 * `src/generated/prisma` + driver adapter (@prisma/adapter-pg — Neon aceita
 * connection string Postgres c/ sslmode=require).
 */
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createClient(): PrismaClient {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL não definida — rode via scripts pnpm (dotenv-cli).");
  }
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
  return new PrismaClient({
    adapter,
    log: ["warn", "error"],
  });
}

export const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
