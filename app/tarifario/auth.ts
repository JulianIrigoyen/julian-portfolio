// The gate for /tarifario. Server only.
//
// The password lives in PRESU_PASSWORD on the Vercel project (and in
// .env.local on a dev machine), never in the repo. Unset means closed: a
// missing env var must not open the door.
//
// The cookie holds a hash of the password, not the password. Changing the
// password therefore closes every open session.

import { createHash, timingSafeEqual } from "node:crypto"
import { cookies } from "next/headers"

export const PRESU_COOKIE = "presu"

function tokenFor(password: string): string {
  return createHash("sha256").update(`presu:${password}`).digest("hex")
}

function same(a: string, b: string): boolean {
  const x = Buffer.from(a)
  const y = Buffer.from(b)
  return x.length === y.length && timingSafeEqual(x, y)
}

/** The cookie value for a correct password, or null for a wrong one. */
export function tokenIfCorrect(given: string): string | null {
  const expected = process.env.PRESU_PASSWORD
  if (!expected) return null
  return same(tokenFor(given), tokenFor(expected)) ? tokenFor(expected) : null
}

export async function isOpen(): Promise<boolean> {
  const expected = process.env.PRESU_PASSWORD
  if (!expected) return false
  const held = (await cookies()).get(PRESU_COOKIE)?.value
  return !!held && same(held, tokenFor(expected))
}
