import type { Context, Next } from 'hono'
import { verifyToken, type TokenPayload } from '../lib/jwt.js'

declare module 'hono' {
  interface ContextVariableMap {
    user: TokenPayload
  }
}

export async function requireAuth(c: Context, next: Next) {
  const header = c.req.header('Authorization')
  if (!header?.startsWith('Bearer ')) {
    return c.json({ error: 'Missing bearer token' }, 401)
  }
  try {
    const payload = verifyToken(header.slice(7))
    c.set('user', payload)
    await next()
  } catch {
    return c.json({ error: 'Invalid token' }, 401)
  }
}
