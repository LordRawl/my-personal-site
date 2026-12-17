import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'

const MIN_AGE = 3000
const MAX_AGE = 30 * 60 * 1000

const sign = (issuedAt: string, nonce: string, secret: string) =>
  createHmac('sha256', secret).update(`${issuedAt}.${nonce}`).digest('hex')

export const createContactToken = (secret: string) => {
  const issuedAt = Date.now().toString()
  const nonce = randomBytes(12).toString('hex')
  return `${issuedAt}.${nonce}.${sign(issuedAt, nonce, secret)}`
}

export const isValidContactToken = (value: unknown, secret: string) => {
  if (typeof value !== 'string') return false
  const parts = value.split('.')
  if (parts.length !== 3) return false

  const [issuedAt, nonce, signature] = parts
  if (!issuedAt || !nonce || !signature) return false

  const createdAt = Number(issuedAt)
  if (!Number.isSafeInteger(createdAt)) return false

  const age = Date.now() - createdAt
  if (age < MIN_AGE || age > MAX_AGE) return false

  const expected = Buffer.from(sign(issuedAt, nonce, secret), 'hex')
  const actual = Buffer.from(signature, 'hex')
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}
