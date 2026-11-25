"use client"

import { useState } from "react"
import { MARKET_LABEL, SERVICES, SOURCES, per, range } from "./data"
import s from "./presu.module.css"

export default function Placa() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className={s.catalogue}>
      <div className={s.columnHead} aria-hidden="true">
        <span>Servicio</span>
        <div><span>Nivel</span><span>{MARKET_LABEL.local}</span><span>{MARKET_LABEL.exterior}</span></div>
      </div>
      {SERVICES.map((service, index) => {
        const expanded = open === index
        return (
          <section key={service.name} className={s.service} aria-labelledby={`servicio-${index}`}>
            <div className={s.serviceRow}>
              <div className={s.serviceInfo}>
                <h3 id={`servicio-${index}`}>
                  <button className={s.serviceButton} onClick={() => setOpen(expanded ? null : index)}
                    aria-expanded={expanded} aria-controls={`alcance-${index}`}>
                    {service.name}<span className={s.disclose} aria-hidden="true" />
                  </button>
                </h3>
                <p>{service.note}</p>
                <span className={s.unit}>{per(service.unit)}</span>
              </div>
              <table className={s.prices} aria-labelledby={`servicio-${index}`}>
                <colgroup><col /><col /><col /></colgroup>
                <thead><tr>{["Nivel", MARKET_LABEL.local, MARKET_LABEL.exterior].map((label) => (
                  <th scope="col" key={label}><span>{label}</span></th>
                ))}</tr></thead>
                <tbody>
                  {service.tiers.map((tier) => (
                    <tr key={tier.name}>
                      <th scope="row">{tier.name}</th>
                      <td>{range(tier.local)}</td>
                      <td>{range(tier.exterior)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div id={`alcance-${index}`} hidden={!expanded} className={s.detail}>
              <div className={s.scopes}>
                {service.tiers.map((tier) => (
                  <div key={tier.name}>
                    <h4>{tier.name}</h4>
                    {tier.time && <span>{tier.time}</span>}
                    <p>{tier.includes}</p>
                  </div>
                ))}
              </div>
              <p className={s.refs}>Fuentes
                {SOURCES.filter((source) => service.sources.includes(source.n)).map((source) => (
                  <a key={source.n} href={source.url} target="_blank" rel="noreferrer"
                    aria-label={`Fuente ${source.n}. ${source.name}`} title={source.name}>{source.n}</a>
                ))}
              </p>
            </div>
          </section>
        )
      })}
    </div>
  )
}
