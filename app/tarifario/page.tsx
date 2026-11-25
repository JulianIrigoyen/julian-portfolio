import type { Metadata } from "next"
import Link from "next/link"
import { lock } from "./actions"
import { isOpen } from "./auth"
import { CONTACT } from "./data"
import Gate from "./Gate"
import Presu from "./Presu"
import s from "./presu.module.css"

export const metadata: Metadata = {
  title: "Presupuestos — Julian Irigoyen",
  robots: { index: false, follow: false, nocache: true },
}

export default async function PresuPage() {
  if (!(await isOpen())) return <Gate />
  return (
    <main className={s.page} lang="es-AR">
      <div className={s.frame}>
        <header className={s.bar}>
          <Link href="/" className={s.brand}>
            <span className={s.monogram} aria-hidden="true">ji.</span>
            {CONTACT.name}
          </Link>
          <span className={s.place}>{CONTACT.place}</span>
          <form action={lock}><button className={s.logout}>Cerrar sesión <span aria-hidden="true">↗</span></button></form>
        </header>
        <Presu />
      </div>
    </main>
  )
}
