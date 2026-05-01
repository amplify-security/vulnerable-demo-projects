import { Hono } from 'hono'
import { db } from '../lib/db.js'
import { requireAuth } from '../middleware/auth.js'
import { AddCartItemSchema } from '../lib/validation.js'

export const cart = new Hono()

cart.use('*', requireAuth)

async function getOrCreateCart(userId: string) {
  const existing = await db.cart.findFirst({ where: { userId } })
  if (existing) return existing
  return db.cart.create({ data: { userId } })
}

cart.get('/', async (c) => {
  const user = c.get('user')
  const myCart = await getOrCreateCart(user.sub)
  const items = await db.cartItem.findMany({
    where: { cartId: myCart.id },
    include: { product: true },
  })
  return c.json({ id: myCart.id, items })
})

cart.post('/items', async (c) => {
  const user = c.get('user')
  const body = await c.req.json().catch(() => null)
  const parsed = AddCartItemSchema.safeParse(body)
  if (!parsed.success) return c.json({ error: 'Invalid request' }, 400)
  const { productId, quantity } = parsed.data
  const product = await db.product.findUnique({ where: { id: productId } })
  if (!product) return c.json({ error: 'Product not found' }, 404)
  const myCart = await getOrCreateCart(user.sub)
  const item = await db.cartItem.upsert({
    where: { cartId_productId: { cartId: myCart.id, productId } },
    create: { cartId: myCart.id, productId, quantity },
    update: { quantity: { increment: quantity } },
    include: { product: true },
  })
  return c.json(item, 201)
})

cart.delete('/items/:itemId', async (c) => {
  const user = c.get('user')
  const itemId = c.req.param('itemId')
  const myCart = await getOrCreateCart(user.sub)
  const item = await db.cartItem.findUnique({ where: { id: itemId } })
  if (!item || item.cartId !== myCart.id) return c.json({ error: 'Not found' }, 404)
  await db.cartItem.delete({ where: { id: itemId } })
  return c.body(null, 204)
})
