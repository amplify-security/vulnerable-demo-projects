import 'dotenv/config'
import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { products } from './routes/products.js'
import { auth } from './routes/auth.js'
import { cart } from './routes/cart.js'
import { orders } from './routes/orders.js'

const app = new Hono()

app.use('*', logger())
app.use('*', cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'], credentials: true }))

app.get('/health', (c) => c.json({ status: 'ok' }))
app.route('/products', products)
app.route('/auth', auth)
app.route('/cart', cart)
app.route('/orders', orders)

const port = Number(process.env.PORT ?? 3000)
serve({ fetch: app.fetch, port }, (info) => {
  console.log(`backend listening on http://localhost:${info.port}`)
})
