"use client"

import { useActionState, useEffect, useRef } from "react"
import { unlock, type GateState } from "./actions"
import { CONTACT } from "./data"
import s from "./presu.module.css"

const START: GateState = { error: false, tries: 0 }

export default function Gate() {
  const [state, action, pending] = useActionState(unlock, START)
  const input = useRef<HTMLInputElement>(null)

  // A wrong try empties the field and takes the caret back to it.
  useEffect(() => {
    if (state.error && input.current) {
      input.current.value = ""
      input.current.focus()
    }
  }, [state.tries, state.error])

  return (
    <main className={s.gate} lang="es-AR">
      <div className={s.gateInner}>
        <div className={s.gateBrand}><span className={s.monogram} aria-hidden="true">ji.</span>{CONTACT.name}</div>
        <p className={s.edition}>Tarifario privado</p>
        <h1 className={s.gateTitle}>Presupuestos<span>.</span></h1>
        <p className={s.gateLead}>Ingresá la clave para consultar los servicios y las tarifas.</p>
        <form action={action} className={s.gateForm} key={state.tries} data-wrong={state.error || undefined}>
          <label className={s.srOnly} htmlFor="clave">Clave</label>
          <input
            ref={input}
            id="clave"
            name="clave"
            type="password"
            autoComplete="off"
            autoFocus
            spellCheck={false}
            placeholder="Clave"
            className={s.gateInput}
            aria-invalid={state.error || undefined}
            aria-describedby={state.error ? "clave-error" : undefined}
          />
          <button className={s.gateGo} disabled={pending} aria-label="Entrar">
            {pending ? "Entrando…" : "Entrar →"}
          </button>
        </form>
        <p id="clave-error" className={s.gateError} role="status" aria-live="polite">
          {state.error ? "Esa no es la clave." : " "}
        </p>
      </div>
    </main>
  )
}
