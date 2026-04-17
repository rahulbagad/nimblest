import jwt from 'jsonwebtoken'
import { cookies } from 'next/headers'
import { NextRequest } from 'next/server'

export const TOKEN_COOKIE = 'nimantran_token'
const TOKEN_EXPIRY = '30d'

/**
 * Generate a 6-digit OTP string
 */
export function generateOTP(): string {
  const otp = Math.floor(100000 + Math.random() * 900000).toString()
  return otp
}

export interface TokenPayload {
  userId: string
  iat?: number
  exp?: number
}

/**
 * Create a JWT token for the given user ID with 30-day expiry
 */
export function createToken(userId: string): string {
  const secret = process.env.JWT_SECRET ?? 'fallback-secret-change-me'
  return jwt.sign({ userId }, secret, { expiresIn: TOKEN_EXPIRY })
}

/**
 * Verify a JWT token and return the payload
 */
export function verifyToken(token: string): TokenPayload | null {
  try {
    const secret = process.env.JWT_SECRET ?? 'fallback-secret-change-me'
    const payload = jwt.verify(token, secret) as TokenPayload
    return payload
  } catch {
    return null
  }
}

export interface SessionUser {
  id: string
}

/**
 * Read the nimantran_token cookie, verify it, and return the user or null
 */
export async function getServerSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(TOKEN_COOKIE)?.value

  if (!token) {
    return null
  }

  const payload = verifyToken(token)
  if (!payload?.userId) {
    return null
  }

  return { id: payload.userId }
}

/**
 * Extract authenticated userId from a NextRequest's cookie.
 * Returns userId string or null if unauthenticated.
 */
export function getAuthUserId(req: NextRequest): string | null {
  const token = req.cookies.get(TOKEN_COOKIE)?.value
  if (!token) return null
  const payload = verifyToken(token)
  return payload?.userId ?? null
}
