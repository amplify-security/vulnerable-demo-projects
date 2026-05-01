import 'dotenv/config'
import path from 'node:path'
import { defineConfig } from 'prisma/config'

const url = process.env.DATABASE_URL ?? 'file:./dev.db'

export default defineConfig({
  schema: path.join('prisma', 'schema.prisma'),
  migrations: {
    path: path.join('prisma', 'migrations'),
  },
  datasource: {
    url,
  },
  async adapter() {
    const { PrismaBetterSqlite3 } = await import('@prisma/adapter-better-sqlite3')
    return new PrismaBetterSqlite3({ url })
  },
})
