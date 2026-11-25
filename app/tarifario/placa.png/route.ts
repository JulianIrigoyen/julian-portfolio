// The card as a PNG, for download. Closed unless the visitor holds the /tarifario cookie.
//
// The two files are drawn by scripts/build-presu-placa.mjs from app/tarifario/data.ts
// and live outside public/, so the only way to them is through this gate.
// Five files: local or exterior prices, post (4:5) or story (9:16), and the sources (fuentes.png).

import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { isOpen } from "../auth"

export async function GET(request: Request) {
  if (!(await isOpen())) return new Response("Not found.\n", { status: 404 })
  const q = new URL(request.url).searchParams
  const story = q.get("f") === "story"
  const market = q.get("m") === "exterior" ? "exterior" : "local"
  const file = q.get("f") === "fuentes" ? "fuentes.png" : `${market}-${story ? "story" : "post"}.png`
  const png = await readFile(join(process.cwd(), "app/tarifario/placa", file))
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png", "Cache-Control": "private, no-store" },
  })
}
