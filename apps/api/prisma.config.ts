// Prisma v7: URL da conexão e paths vivem aqui (não mais no schema.prisma).
// CLI já roda com `dotenv -e ../../.env` nos scripts do package.json.
// `prisma generate` não precisa de URL — por isso o fallback vazio.
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env.DATABASE_URL ?? "",
  },
});
