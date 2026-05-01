import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import prismaPkg from '@prisma/client'

const { PrismaClient } = prismaPkg

const url = process.env.DATABASE_URL ?? 'file:./dev.db'
const adapter = new PrismaBetterSqlite3({ url })

export const db = new PrismaClient({ adapter })
