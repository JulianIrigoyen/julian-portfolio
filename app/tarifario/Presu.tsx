"use client"

import { useState } from "react"
import { CONTACT, SOURCES, TERMS, UPDATED, VALID } from "./data"
import Placa from "./Placa"
import Tools from "./Tools"
import s from "./presu.module.css"

export default function Presu() {
  const [sharing, setSharing] = useState(false)

  return (
    <article aria-label="Placa de presupuestos">
      <header className={s.hero}>
        <div>
          <p className={s.edition}>Tarifario <span>/</span> {UPDATED}</p>
          <h1>Presupuestos<span>.</span></h1>
          <p className={s.lead}>Desarrollo de software para clientes de Argentina y del exterior.</p>
        </div>
        <div className={s.printMark} aria-hidden="true">
          <span className={s.sheetBack} />
          <span className={s.sheetMiddle} />
          <span className={s.sheetFront}><i /><b /><em /></span>
        </div>
      </header>

      <section aria-labelledby="tarifas">
        <div className={s.sectionHead}>
          <div>
            <h2 id="tarifas">Servicios y tarifas</h2>
            <p>Los rangos están en USD. Abrí un servicio para ver qué incluye cada nivel.</p>
          </div>
          <button className={s.shareButton} aria-expanded={sharing} aria-controls="compartir" onClick={() => setSharing(!sharing)}>
            Compartir tarifario <span aria-hidden="true">{sharing ? "−" : "↓"}</span>
          </button>
        </div>
        <div id="compartir" hidden={!sharing}><Tools /></div>
        <Placa />
      </section>

      <footer>
        <div className={s.footGrid}>
          <section aria-labelledby="condiciones">
            <h2 id="condiciones">Condiciones</h2>
            <ul className={s.terms}>{TERMS.map((term) => <li key={term}>{term}</li>)}</ul>
          </section>
          <section className={s.contact} aria-labelledby="contacto">
            <h2 id="contacto">Contacto</h2>
            <p>{VALID}</p>
            <a className={s.contactCta} href={`https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}`}>
              Consultar por WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <span>{CONTACT.whatsapp}</span>
            <a className={s.siteLink} href={`https://${CONTACT.site}`}>{CONTACT.site}</a>
          </section>
        </div>
        <details className={s.sources}>
          <summary><span>Fuentes <small>({SOURCES.length})</small></span><span className={s.disclose} aria-hidden="true" /></summary>
          <p>Estas referencias sirven de base para los rangos. Los precios de cada nivel son propios.</p>
          <ol>
            {SOURCES.map((source) => (
              <li key={source.n}>
                <span className={s.sourceNumber}>{String(source.n).padStart(2, "0")}</span>
                <a href={source.url} target="_blank" rel="noreferrer">{source.name}</a>
                <span className={s.sourceDate}>{source.date}</span>
              </li>
            ))}
          </ol>
        </details>
      </footer>
    </article>
  )
}
