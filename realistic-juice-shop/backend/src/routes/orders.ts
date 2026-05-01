import { Hono } from 'hono'
import { db } from '../lib/db.js'
import { requireAuth } from '../middleware/auth.js'

export const orders = new Hono()

orders.use('*', requireAuth)

orders.get('/', async (c) => {
  const user = c.get('user')
  const list = await db.order.findMany({
    where: { userId: user.sub },
    orderBy: { createdAt: 'desc' },
    include: { items: { include: { product: true } } },
  })
  return c.json(list)
})

orders.post('/checkout', async (c) => {
  const user = c.get('user')
  const myCart = await db.cart.findFirst({
    where: { userId: user.sub },
    include: { items: { include: { product: true } } },
  })
  if (!myCart || myCart.items.length === 0) {
    return c.json({ error: 'Cart is empty' }, 400)
  }
  const totalCents = myCart.items.reduce(
    (sum, i) => sum + i.product.priceCents * i.quantity,
    0
  )
  const order = await db.order.create({
    data: {
      userId: user.sub,
      totalCents,
      items: {
        create: myCart.items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
          unitPriceCents: i.product.priceCents,
        })),
      },
    },
    include: { items: { include: { product: true } } },
  })
  await db.cartItem.deleteMany({ where: { cartId: myCart.id } })
  return c.json(order, 201)
})
