import jwt from 'jsonwebtoken'

const SECRET = process.env.JWT_SECRET ?? 'dev-only-not-for-production'
const EXPIRES_IN = '24h'

export type TokenPayload = {
  sub: string
  email: string
  role: string
}

export function signToken(payload: TokenPayload): string {
  return jwt.sign(payload, SECRET, { expiresIn: EXPIRES_IN })
}

export function verifyToken(token: string): TokenPayload {
  return jwt.verify(token, SECRET) as TokenPayload
}
