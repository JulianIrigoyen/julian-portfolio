"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { PRESU_COOKIE, tokenIfCorrect } from "./auth"

export type GateState = { error: boolean; tries: number }

export async function unlock(prev: GateState, form: FormData): Promise<GateState> {
  const given = String(form.get("clave") ?? "").trim()
  const token = tokenIfCorrect(given)
  if (!token) {
    // A short, fixed wait makes guessing by hand slow and costs a real visitor nothing.
    await new Promise((r) => setTimeout(r, 450))
    return { error: true, tries: prev.tries + 1 }
  }
  ;(await cookies()).set(PRESU_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/tarifario",
    maxAge: 60 * 60 * 24 * 30,
  })
  redirect("/tarifario")
}

export async function lock(): Promise<void> {
  ;(await cookies()).delete({ name: PRESU_COOKIE, path: "/tarifario" })
  redirect("/tarifario")
}
