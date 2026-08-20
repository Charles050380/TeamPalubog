import crypto from 'node:crypto'

const JWT_SECRET = process.env.JWT_SECRET || 'liceo-ustms-secret-key-2026-sports-auth'

/**
 * Hash a password using scrypt with a random salt
 */
export const hashPassword = (password) => {
  const salt = crypto.randomBytes(16).toString('hex')
  const derivedKey = crypto.scryptSync(password, salt, 64)
  const passwordHash = derivedKey.toString('hex')
  return { passwordHash, salt }
}

/**
 * Verify a plain password against stored hash & salt
 */
export const verifyPassword = (password, storedHash, salt) => {
  try {
    const derivedKey = crypto.scryptSync(password, salt, 64)
    const keyBuffer = Buffer.from(derivedKey.toString('hex'), 'hex')
    const hashBuffer = Buffer.from(storedHash, 'hex')
    return crypto.timingSafeEqual(keyBuffer, hashBuffer)
  } catch {
    return false
  }
}

/**
 * Create a base64url signed token (HMAC-SHA256)
 */
export const generateToken = (payload) => {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url')
  const body = Buffer.from(
    JSON.stringify({
      ...payload,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days expiration
    })
  ).toString('base64url')

  const signature = crypto
    .createHmac('sha256', JWT_SECRET)
    .update(`${header}.${body}`)
    .digest('base64url')

  return `${header}.${body}.${signature}`
}

/**
 * Verify and decode an authentication token
 */
export const verifyToken = (token) => {
  if (!token || typeof token !== 'string') return null
  const parts = token.split('.')
  if (parts.length !== 3) return null

  const [header, body, signature] = parts
  const expectedSig = crypto
    .createHmac('sha256', JWT_SECRET)
    .update(`${header}.${body}`)
    .digest('base64url')

  if (signature !== expectedSig) return null

  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'))
    if (payload.exp && payload.exp < Date.now()) {
      return null // Expired
    }
    return payload
  } catch {
    return null
  }
}
