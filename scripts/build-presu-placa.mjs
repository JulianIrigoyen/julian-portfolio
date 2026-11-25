// Regenerate the private, market-specific PNGs after a data or layout change.
// Run from the project with node scripts/build-presu-placa.mjs.
import { ImageResponse } from "next/og.js"
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { createElement as h } from "react"
import { CONTACT, MARKET_LABEL, SERVICES, SOURCES, TERMS, UPDATED, VALID, per, range } from "../app/tarifario/data.ts"

const fonts = [
  ["Gelasio", "Gelasio-Regular.ttf", 400],
  ["Archivo", "Archivo-Regular.ttf", 400],
  ["Archivo", "Archivo-SemiBold.ttf", 600],
  ["JetBrains Mono", "JetBrainsMono-Medium.ttf", 500],
].map(([name, file, weight]) => ({
  name, weight, style: "normal",
  data: readFileSync(new URL(`../app/tarifario/fonts/${file}`, import.meta.url)),
}))

const paper = "#f9f7f1", ink = "#232829", muted = "#5e625e", blue = "#244da6", line = "#cfcec4"
const column = { flexDirection: "column" }
const mono = { fontFamily: "JetBrains Mono", fontWeight: 500 }
const between = { justifyContent: "space-between", alignItems: "center" }
const width = 1080

function box(style, ...children) {
  return h("div", { style: { display: "flex", ...style } }, ...children)
}

function label(value, style = {}) {
  return box({ ...mono, color: muted, fontSize: 15, letterSpacing: 1.2, ...style }, value)
}

function header() {
  return box({ ...between, borderBottom: `2px solid ${ink}`, paddingBottom: 20 },
    box({ alignItems: "center" },
      box({ alignItems: "center", justifyContent: "center", width: 43, height: 43, background: blue, color: paper, fontFamily: "Gelasio", fontSize: 28, paddingBottom: 4 }, "ji."),
      box({ fontWeight: 600, fontSize: 23, marginLeft: 14 }, CONTACT.name),
      box({ color: muted, fontSize: 16, marginLeft: 20 }, CONTACT.place)),
    label(UPDATED.toUpperCase()))
}

function title(text, size) {
  return box({ fontFamily: "Gelasio", fontSize: size, lineHeight: 1.1, letterSpacing: -size * .055 },
    text, h("span", { style: { color: blue } }, "."))
}

function priceCard(market, story) {
  const hero = box({ ...between, padding: story ? "56px 0 40px" : "32px 0 24px" },
    box(column,
      label("TARIFARIO DE SOFTWARE", { color: blue, marginBottom: 12 }),
      title("Presupuestos", story ? 97 : 88)),
    box({ ...column, alignItems: "flex-end" },
      label("MERCADO", { marginBottom: 5 }),
      box({ color: blue, fontWeight: 600, fontSize: 34 }, MARKET_LABEL[market])))

  const tierWidth = story ? 174 : 178
  const tableHead = box({ alignItems: "center", background: "#edeee6", padding: "10px 12px", borderTop: `1px solid ${line}`, borderBottom: `1px solid ${line}` },
    label("SERVICIO / USD", { flex: 1 }),
    ...SERVICES[0].tiers.map((_, i) => label(`NIVEL ${i + 1}`, { width: tierWidth, justifyContent: "flex-end" })))

  const rows = box({ ...column, flex: 1 }, ...SERVICES.map((service) => box({
    flex: 1, alignItems: "center", padding: "0 12px", borderBottom: `1px solid ${line}`,
  },
  box({ ...column, flex: 1, paddingRight: 10 },
    box({ fontSize: story ? 27 : 24, fontWeight: 600, lineHeight: 1.15, letterSpacing: -.6 }, service.name),
    box({ fontSize: story ? 18 : 16, color: muted, marginTop: 4 }, service.note),
    box({ ...mono, fontSize: story ? 13.5 : 12.5, color: muted, marginTop: 4 }, `${per(service.unit)} · Ref. ${service.sources.join(", ")}`)),
  ...service.tiers.map((tier) => box({ ...column, width: tierWidth, alignItems: "flex-end" },
    box({ fontSize: story ? 18 : 16, color: muted }, tier.name),
    box({ ...mono, fontSize: story ? 22 : 21, letterSpacing: -.8, marginTop: 3 }, range(tier[market])))))))

  const foot = box({ paddingTop: story ? 32 : 22, justifyContent: "space-between" },
    box({ ...column, width: "55%" },
      label("CONDICIONES", { color: blue, marginBottom: 6 }),
      ...TERMS.map((term) => box({ alignItems: "flex-start", marginTop: 4, lineHeight: 1.3, fontSize: story ? 18 : 16 },
        box({ background: blue, width: 8, height: 1, marginTop: 11, marginRight: 8 }),
        box({ flex: 1 }, term)))),
    box({ ...column, width: "39%", paddingLeft: 23, borderLeft: `1px solid ${line}` },
      label("CONTACTO", { color: blue, marginBottom: 8 }),
      box({ fontSize: story ? 18 : 16, lineHeight: 1.35, color: muted }, VALID),
      box({ ...mono, fontSize: story ? 18 : 16, marginTop: 12 }, `WhatsApp ${CONTACT.whatsapp}`),
      box({ ...mono, fontSize: story ? 17 : 15, marginTop: 4, color: blue }, CONTACT.site),
      box({ fontSize: 15, color: muted, marginTop: 12 }, `${SOURCES.length} referencias en la placa «Fuentes».`)))

  return box({ ...column, width, height: story ? 1920 : 1350, padding: story ? "140px 60px" : "42px 52px", background: paper, color: ink, fontFamily: "Archivo" },
    header(), hero, tableHead, rows, foot)
}

function sourceCard() {
  return box({ ...column, width, height: 1350, padding: "42px 52px", background: paper, color: ink, fontFamily: "Archivo" },
    header(),
    box({ ...column, padding: "26px 0 20px" },
      label("REFERENCIAS DEL TARIFARIO", { color: blue, marginBottom: 9 }),
      title("Fuentes", 78),
      box({ fontSize: 18, marginTop: 8, color: muted }, "La numeración corresponde a las referencias de cada servicio.")),
    box({ ...column, flex: 1, borderTop: `1px solid ${ink}` },
      ...SOURCES.map((source) => box({ flex: 1, alignItems: "center", borderBottom: `1px solid ${line}` },
        label(String(source.n).padStart(2, "0"), { color: blue, width: 42 }),
        box({ flex: 1, fontSize: 17, paddingRight: 10 }, source.name),
        box({ ...mono, fontSize: 13, color: muted }, new URL(source.url).hostname.replace(/^www\./, "")),
        box({ ...mono, fontSize: 13, color: muted, width: 91, justifyContent: "flex-end" }, source.date)))),
    box({ ...between, paddingTop: 16, fontSize: 15, color: muted },
      box({}, "Estas referencias sirven de base para los rangos. Los precios de cada nivel son propios."),
      box({ ...mono, fontSize: 14, color: blue }, CONTACT.site)))
}

const directory = new URL("../app/tarifario/placa/", import.meta.url)
mkdirSync(directory, { recursive: true })
async function save(file, element, height) {
  const png = await new ImageResponse(element, { width, height, fonts }).arrayBuffer()
  writeFileSync(new URL(file, directory), Buffer.from(png))
  console.log(file, `${width}×${height}`, png.byteLength, "bytes")
}
for (const market of ["local", "exterior"]) {
  await save(`${market}-post.png`, priceCard(market, false), 1350)
  await save(`${market}-story.png`, priceCard(market, true), 1920)
}
await save("fuentes.png", sourceCard(), 1350)
