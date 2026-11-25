"use client"

import { useState } from "react"
import { MARKET_LABEL, SERVICES, SOURCES, UPDATED, per, range, type Market } from "./data"
import s from "./presu.module.css"

const FORMATS = [
  { format: "post", label: "Publicación", ratio: "4:5" },
  { format: "story", label: "Historia", ratio: "9:16" },
  { format: "fuentes", label: "Fuentes", ratio: "4:5" },
] as const

export default function Tools() {
  const [market, setMarket] = useState<Market>("local")
  const [message, setMessage] = useState("")

  async function copy() {
    const lines = [`Presupuestos · ${UPDATED} · USD · ${MARKET_LABEL[market]}`]
    for (const service of SERVICES) {
      lines.push("", `${service.name} (${per(service.unit)})`)
      for (const tier of service.tiers) lines.push(`  ${tier.name}: USD ${range(tier[market])}`)
      lines.push(`  Fuentes: ${service.sources.join(", ")}`)
    }
    lines.push("", "Fuentes:")
    for (const source of SOURCES) lines.push(`[${source.n}] ${source.name} (${source.date}): ${source.url}`)
    try {
      await navigator.clipboard.writeText(lines.join("\n"))
      setMessage(`Tarifario de ${MARKET_LABEL[market]} copiado.`)
    } catch {
      setMessage("El navegador no pudo copiar el texto. Revisá el permiso del portapapeles.")
    }
  }

  return (
    <div className={s.tools}>
      <fieldset>
        <legend>Mercado para compartir</legend>
        <div className={s.choices}>
          {(["local", "exterior"] as const).map((choice) => (
            <label key={choice}>
              <input type="radio" name="mercado" value={choice} checked={market === choice}
                onChange={() => { setMarket(choice); setMessage("") }} />
              {MARKET_LABEL[choice]}
            </label>
          ))}
        </div>
      </fieldset>
      <div className={s.formats}>
        <p>Descargar en PNG</p>
        <div>
          {FORMATS.map(({ format, label, ratio }) => (
            <a key={format} href={`/tarifario/placa.png?f=${format}&m=${market}`}
              download={`tarifario-julian-irigoyen-${format === "fuentes" ? format : market + "-" + format}.png`}>
              {label} <small>{ratio}</small> <span aria-hidden="true">↓</span>
            </a>
          ))}
        </div>
      </div>
      <div className={s.copy}><button onClick={copy}>Copiar como texto</button><p role="status">{message}</p></div>
    </div>
  )
}
