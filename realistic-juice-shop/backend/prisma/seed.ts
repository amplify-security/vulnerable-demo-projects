import 'dotenv/config'
import bcrypt from 'bcryptjs'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import prismaPkg from '@prisma/client'
const { PrismaClient } = prismaPkg

const url = process.env.DATABASE_URL ?? 'file:./dev.db'
const adapter = new PrismaBetterSqlite3({ url })
const prisma = new PrismaClient({ adapter })

const products = [
  {
    slug: 'orange-zest',
    name: 'Orange Zest',
    description: 'Cold-pressed Valencia orange juice with a hint of zest.',
    priceCents: 599,
    imageUrl: '/img/orange-zest.jpg',
  },
  {
    slug: 'green-machine',
    name: 'Green Machine',
    description: 'Kale, spinach, cucumber, green apple. Tastes like virtue.',
    priceCents: 749,
    imageUrl: '/img/green-machine.jpg',
  },
  {
    slug: 'beet-it',
    name: 'Beet It',
    description: 'Roasted beet, ginger, lemon. Earthy and bright.',
    priceCents: 699,
    imageUrl: '/img/beet-it.jpg',
  },
  {
    slug: 'pineapple-punch',
    name: 'Pineapple Punch',
    description: 'Pineapple, mint, lime. Tropical and tart.',
    priceCents: 649,
    imageUrl: '/img/pineapple-punch.jpg',
  },
  {
    slug: 'berry-blast',
    name: 'Berry Blast',
    description: 'Strawberry, blueberry, raspberry, pomegranate.',
    priceCents: 799,
    imageUrl: '/img/berry-blast.jpg',
  },
  {
    slug: 'carrot-glow',
    name: 'Carrot Glow',
    description: 'Carrot, turmeric, orange, black pepper.',
    priceCents: 649,
    imageUrl: '/img/carrot-glow.jpg',
  },
  {
    slug: 'apple-cinnamon',
    name: 'Apple Cinnamon',
    description: 'Honeycrisp apple, cinnamon, vanilla.',
    priceCents: 549,
    imageUrl: '/img/apple-cinnamon.jpg',
  },
  {
    slug: 'mango-tango',
    name: 'Mango Tango',
    description: 'Mango, passion fruit, coconut water.',
    priceCents: 749,
    imageUrl: '/img/mango-tango.jpg',
  },
]

const users = [
  {
    email: 'admin@juice.demo',
    password: 'admin1234',
    displayName: 'Demo Admin',
    role: 'admin',
  },
  {
    email: 'customer@juice.demo',
    password: 'customer1234',
    displayName: 'Demo Customer',
    role: 'customer',
  },
]

async function main() {
  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    })
  }

  for (const u of users) {
    const passwordHash = await bcrypt.hash(u.password, 10)
    await prisma.user.upsert({
      where: { email: u.email },
      update: { passwordHash, displayName: u.displayName, role: u.role },
      create: {
        email: u.email,
        passwordHash,
        displayName: u.displayName,
        role: u.role,
      },
    })
  }

  console.log(`Seeded ${products.length} products and ${users.length} users.`)
  console.log('Demo credentials:')
  for (const u of users) {
    console.log(`  ${u.email} / ${u.password}  (${u.role})`)
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
