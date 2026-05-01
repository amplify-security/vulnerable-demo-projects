import { Hono } from 'hono'
import bcrypt from 'bcryptjs'
import { db } from '../lib/db.js'
import { signToken } from '../lib/jwt.js'
import { LoginSchema } from '../lib/validation.js'

export const auth = new Hono()

auth.post('/login', async (c) => {
  const body = await c.req.json().catch(() => null)
  const parsed = LoginSchema.safeParse(body)
  if (!parsed.success) {
    return c.json({ error: 'Invalid request' }, 400)
  }
  const { email, password } = parsed.data
  const user = await db.user.findUnique({ where: { email } })
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return c.json({ error: 'Invalid credentials' }, 401)
  }
  const token = signToken({ sub: user.id, email: user.email, role: user.role })
  return c.json({
    token,
    user: { id: user.id, email: user.email, displayName: user.displayName, role: user.role },
  })
})
