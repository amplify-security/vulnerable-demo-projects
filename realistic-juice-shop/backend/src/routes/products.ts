import { Hono } from 'hono'
import { db } from '../lib/db.js'

export const products = new Hono()

products.get('/', async (c) => {
  const list = await db.product.findMany({ orderBy: { name: 'asc' } })
  return c.json(list)
})

products.get('/:slug', async (c) => {
  const slug = c.req.param('slug')
  const product = await db.product.findUnique({ where: { slug } })
  if (!product) return c.json({ error: 'Not found' }, 404)
  return c.json(product)
})
