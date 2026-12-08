// Prisma v7: URL da conexão e paths vivem aqui (não mais no schema.prisma).
// CLI já roda com `dotenv -e ../../.env` nos scripts de migrate/deploy/studio.
// `prisma generate` não conecta no DB — CLI ≥7.2 aceita URL ausente aqui e
// falha c/ erro claro apenas nos comandos que conectam. Sem fallback: sem
// DATABASE_URL o `migrate` tem q apontar a env faltante, não um erro criptico.
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
