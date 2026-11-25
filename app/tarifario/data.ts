// The price card. Edit the numbers here; the page and the downloadable images
// both read this file. After an edit, run: node scripts/build-presu-placa.mjs
//
// Every service has three tiers. Prices are USD ranges for late 2026, with
// AI-assisted delivery: "local" for Argentine businesses (paid in dollars or in
// pesos at the MEP rate), "exterior" for clients abroad.
// The ranges were set against the sources in SOURCES; the research, with every
// figure and its page, is docs/presu-sources-2026-11.md.

export type Market = "local" | "exterior"
export type Unit = "proyecto" | "mes" | "hora"
export type Range = [number, number]

export type Tier = {
  name: string
  includes: string
  time?: string
  local: Range
  exterior: Range
}

export type Service = {
  name: string
  note: string
  unit: Unit
  tiers: [Tier, Tier, Tier]
  sources: number[]
}

export const UPDATED = "Noviembre 2026"
export const VALID = "Valores de referencia. Cada proyecto se presupuesta por escrito."

export const SERVICES: Service[] = [
  {
    name: "Landing page", note: "Una página para vender una cosa", unit: "proyecto", sources: [3, 4, 5, 14, 17, 18],
    tiers: [
      { name: "Esencial", time: "3–5 días", local: [100, 180], exterior: [200, 320], includes: "Plantilla adaptada, hasta 6 secciones, formulario, analítica, dominio y hosting configurados. 1 ronda de cambios." },
      { name: "Profesional", time: "7–10 días", local: [240, 440], exterior: [480, 880], includes: "Diseño propio desde tu marca, hasta 8 secciones, textos corregidos, WhatsApp o CRM, SEO base, velocidad. 2 rondas." },
      { name: "A medida", time: "2–3 semanas", local: [560, 1000], exterior: [1120, 1800], includes: "Diseño y animación a medida, apoyo en textos, variantes A/B, dos idiomas, píxeles, integración con CRM o pagos, 30 días de soporte." },
    ],
  },
  {
    name: "Sitio institucional", note: "La web de tu empresa", unit: "proyecto", sources: [4, 5, 8, 17],
    tiers: [
      { name: "Esencial", time: "1–2 semanas", local: [200, 360], exterior: [400, 720], includes: "Hasta 5 páginas, plantilla, formulario, mapa, SEO base. 1 ronda de cambios." },
      { name: "Profesional", time: "3–4 semanas", local: [480, 880], exterior: [1000, 1800], includes: "Hasta 10 páginas, diseño propio, autoadministrable, blog, estructura SEO, analítica, WhatsApp. 2 rondas." },
      { name: "A medida", time: "5–8 semanas", local: [1120, 2000], exterior: [2200, 3600], includes: "15 páginas o más, sistema de diseño, varios idiomas, integraciones (CRM, reservas), migración de contenido, 60 días de soporte." },
    ],
  },
  {
    name: "Tienda en plataforma", note: "Tiendanube, Shopify o WooCommerce", unit: "proyecto", sources: [1, 2, 3, 4, 5, 8, 19],
    tiers: [
      { name: "Esencial", time: "1 semana", local: [140, 280], exterior: [320, 600], includes: "Cuenta y plantilla configuradas, hasta 30 productos cargados, Mercado Pago o Stripe, envíos, páginas legales." },
      { name: "Profesional", time: "2–3 semanas", local: [360, 720], exterior: [800, 1600], includes: "Hasta 200 productos, plantilla personalizada, reglas de pago y envío, stock o ERP, carrito abandonado, emails, 30 días de soporte." },
      { name: "A medida", time: "4–6 semanas", local: [880, 1800], exterior: [1800, 3600], includes: "Secciones propias, app o integración a medida (facturación, correo, marketplaces), migración de datos, 500+ productos, capacitación." },
    ],
  },
  {
    name: "Tienda a medida", note: "Cuando la plataforma no alcanza", unit: "proyecto", sources: [5, 8, 19],
    tiers: [
      { name: "Esencial", time: "4–6 semanas", local: [800, 1400], exterior: [1400, 2400], includes: "WooCommerce o similar con diseño propio, hasta 100 productos, dos medios de pago, una integración de envíos." },
      { name: "Profesional", time: "6–8 semanas", local: [1600, 2800], exterior: [2800, 4800], includes: "Frente propio sobre un motor de comercio, búsqueda y filtros, cuentas, promociones, stock o ERP, pruebas." },
      { name: "A medida", time: "8–14 semanas", local: [3200, 5600], exterior: [5600, 10400], includes: "Desde cero o headless, listas de precios mayoristas, varios depósitos, facturación AFIP, marketplaces, panel de gestión, monitoreo." },
    ],
  },
  {
    name: "Web app o MVP", note: "Tu producto, funcionando", unit: "proyecto", sources: [5, 15, 16, 22, 23],
    tiers: [
      { name: "Prototipo", time: "1–2 semanas", local: [600, 1200], exterior: [1200, 2200], includes: "Un flujo principal, login, datos simples, publicado en tus cuentas, entrega documentada." },
      { name: "MVP", time: "3–5 semanas", local: [1600, 3200], exterior: [2800, 5200], includes: "Login y roles, cobros (Mercado Pago o Stripe), un flujo de negocio completo, panel de administración, emails, analítica." },
      { name: "Producto", time: "8–12 semanas", local: [3600, 6400], exterior: [6000, 11200], includes: "Varios flujos, integraciones, tareas en segundo plano, pruebas, despliegue continuo, monitoreo, revisión de seguridad, 60 días de soporte." },
    ],
  },
  {
    name: "App móvil", note: "iOS y Android desde un solo código", unit: "proyecto", sources: [12, 22],
    tiers: [
      { name: "Simple", time: "4–6 semanas", local: [1600, 2800], exterior: [3000, 4800], includes: "React Native, 5 a 8 pantallas, login, una integración, notificaciones, publicación en las dos tiendas." },
      { name: "Estándar", time: "8–12 semanas", local: [3200, 5600], exterior: [5600, 9600], includes: "10 a 15 pantallas, API y panel, pagos, modo sin conexión básico, analítica, reporte de errores." },
      { name: "A medida", time: "12–20 semanas", local: [6000, 11200], exterior: [10400, 20000], includes: "Flujos complejos, mapas, cámara o Bluetooth, tiempo real, roles, pruebas, versiones en tiendas, 90 días de soporte." },
    ],
  },
  {
    name: "Automatización", note: "n8n, Make, APIs: tareas que corren solas", unit: "proyecto", sources: [7, 20],
    tiers: [
      { name: "Esencial", time: "2–4 días", local: [60, 140], exterior: [160, 320], includes: "Un flujo entre 2 o 3 apps (formularios, planillas, email, WhatsApp, CRM), alerta de error, guía corta." },
      { name: "Profesional", time: "1–2 semanas", local: [200, 480], exterior: [480, 1000], includes: "3 a 5 flujos, APIs y webhooks, reintentos y registros, n8n en tu servidor o en la nube, video de entrega." },
      { name: "A medida", time: "3–5 semanas", local: [600, 1600], exterior: [1400, 3200], includes: "Integración entre sistemas centrales (ERP, facturación, Mercado Pago, correos), colas, monitoreo, pruebas, 30 días de soporte." },
    ],
  },
  {
    name: "Agente de IA", note: "WhatsApp, web o documentos internos", unit: "proyecto", sources: [6, 9, 18],
    tiers: [
      { name: "Esencial", time: "3–5 días", local: [120, 280], exterior: [280, 560], includes: "Bot en una plataforma: preguntas frecuentes, horarios, captura de clientes, pase a una persona." },
      { name: "Profesional", time: "2–3 semanas", local: [480, 1200], exterior: [1120, 2400], includes: "En tu propia API de WhatsApp: responde con tus documentos, conecta CRM y agenda, registros, set de pruebas." },
      { name: "A medida", time: "4–8 semanas", local: [1400, 3600], exterior: [2800, 6400], includes: "Agente que opera tus sistemas (pedidos, stock, tickets), permisos, evaluaciones, límites, monitoreo, revisión humana." },
    ],
  },
  {
    name: "Mantenimiento", note: "Que siga andando", unit: "mes", sources: [2, 8, 17, 18, 21],
    tiers: [
      { name: "Base", local: [24, 48], exterior: [48, 80], includes: "Actualizaciones, copias de seguridad, alerta de caída, parches de seguridad, hasta 2 horas de cambios." },
      { name: "Activo", local: [60, 120], exterior: [120, 240], includes: "Base más 5 a 6 horas de cambios, reporte mensual, control de velocidad y SEO, respuesta en un día hábil." },
      { name: "Soporte", local: [160, 320], exterior: [320, 720], includes: "Tienda o app: 10 a 15 horas, respuesta a incidentes en 4 horas, monitoreo, ayuda en lanzamientos." },
    ],
  },
  {
    name: "Por hora", note: "Desarrollo y consultoría", unit: "hora", sources: [3, 10, 11, 12, 13],
    tiers: [
      { name: "Desarrollo", local: [12, 16], exterior: [18, 22], includes: "Construir sobre un pedido claro, correcciones, cambios chicos." },
      { name: "Senior", local: [16, 22], exterior: [24, 32], includes: "Integraciones, arquitectura, DevOps, revisión de código, fallas en sistemas en producción." },
      { name: "Consultoría", local: [24, 32], exterior: [36, 52], includes: "Auditoría, estrategia de IA y agentes, revisión de seguridad, due diligence técnica, talleres." },
    ],
  },
]

export const TERMS: string[] = [
  "50% al empezar, 50% a la entrega.",
  "Precios en dólares. En pesos, al dólar MEP del día de la factura.",
  "Urgencias: 30% adicional.",
  "Plataformas, hosting, dominios, licencias y consumo de IA los paga el cliente.",
]

/** The references, numbered 1 to N for the card. `research` is the number the same page has in docs/presu-sources-2026-11.md. */
export const SOURCES: { n: number; research: number; name: string; url: string; date: string }[] = [
  { n: 1, research: 1, name: "Tiendanube: costo de crear una página web", url: "https://www.tiendanube.com/blog/cuanto-cuesta-crear-una-pagina-web", date: "oct 2026" },
  { n: 2, research: 2, name: "Tiendanube: cuánto cuesta una tienda online (encuesta)", url: "https://www.tiendanube.com/blog/cuanto-cuesta-una-tienda-online", date: "oct 2026" },
  { n: 3, research: 3, name: "Tiendanube: cuánto cuesta el diseño de una web", url: "https://www.tiendanube.com/blog/cuanto-cuesta-el-diseno-de-una-pagina-web/", date: "jun 2026" },
  { n: 4, research: 4, name: "GoDaddy Argentina: cuánto cuesta crear una página", url: "https://www.godaddy.com/resources/latam/crearweb/cuanto-cuesta-crear-pagina-en-argentina", date: "nov 2025" },
  { n: 5, research: 5, name: "Neolo: precio de una página web 2026", url: "https://www.neolo.com/blog/?p=31071", date: "2026" },
  { n: 6, research: 6, name: "Develop Argentina: chatbot de WhatsApp 2026", url: "https://developargentina.com/blog/chatbot-whatsapp-argentina-implementar-empresa-2026", date: "jun 2026" },
  { n: 7, research: 8, name: "Coderhouse: cuánto cuesta implementar IA", url: "https://www.coderhouse.com/ve/coderlibrary/cuanto-cuesta-implementar-ia-empresa-argentina", date: "jun 2026" },
  { n: 8, research: 12, name: "Cangrejo Digital: precios web en Colombia", url: "https://cangrejodigital.com/diseno-web/cuanto-cuesta-pagina-web-colombia/", date: "nov 2026" },
  { n: 9, research: 15, name: "Aurora Inbox: precios de chatbots (México)", url: "https://www.aurorainbox.com/?p=38229", date: "nov 2026" },
  { n: 10, research: 16, name: "Lemon.io: tarifas de desarrolladores en Argentina", url: "https://lemon.io/rate-calculator/argentina/", date: "Q3 2026" },
  { n: 11, research: 17, name: "Second Talent: tarifas full stack", url: "https://www.secondtalent.com/cost-to-hire/full-stack-developer/", date: "sep 2026" },
  { n: 12, research: 18, name: "goLance: costo de una app móvil", url: "https://golance.com/blogs/how-much-to-build-a-mobile-app-2026", date: "sep 2026" },
  { n: 13, research: 19, name: "Arc.dev: costo de freelancers", url: "https://arc.dev/employer-blog/freelance-developers-cost/", date: "may 2026" },
  { n: 14, research: 20, name: "Contra: estudio Cavia, diseño y desarrollo web", url: "https://contra.com/s/3NesEo7Y-uxui-and-website-development", date: "2026" },
  { n: 15, research: 21, name: "Contra: AI MVP Sprint", url: "https://contra.com/s/LOovMg7s-ai-mvp-sprint", date: "2026" },
  { n: 16, research: 22, name: "dev.co: MVP sprint", url: "https://dev.co/mvp-sprint", date: "2026" },
  { n: 17, research: 23, name: "Framer Websites: costo de un sitio en Framer", url: "https://framerwebsites.com/blog/how-much-does-a-framer-website-cost-2026", date: "feb 2026" },
  { n: 18, research: 24, name: "StudioMeyer: precios de diseño web", url: "https://studiomeyer.io/es/diseno-web/precios", date: "nov 2026" },
  { n: 19, research: 26, name: "Project Cost Estimator: costo de una tienda Shopify", url: "https://projectcostestimator.com/blog/shopify-store-cost-2026", date: "abr 2026" },
  { n: 20, research: 28, name: "Goodspeed: precios de agencias n8n", url: "https://goodspeed.studio/blog/n8n-agency-pricing-what-it-costs-to-work-with-an-n8n-partner", date: "2026" },
  { n: 21, research: 29, name: "WebFX: mantenimiento web", url: "https://www.webfx.com/web-development/pricing/website-maintenance", date: "2026" },
  { n: 22, research: 30, name: "Magora: vibe coding, freelancer o agencia", url: "https://magora-systems.com/vibe-coding-vs-freelancer-vs-agency-mvp-cost/", date: "oct 2026" },
  { n: 23, research: 33, name: "Startupik: vibe coding para clientes", url: "https://startupik.com/vibe-coding-for-client-work-pricing-and-delivery-guide/", date: "jul 2026" },
  { n: 24, research: 34, name: "Productive.io: agencias en la era de la IA", url: "https://productive.io/reports/agencies-in-the-ai-era-pulse-report/", date: "mar 2026" },
  { n: 25, research: 36, name: "Clutch / Designli: el costo real de un MVP", url: "https://clutch.co/resources/real-mvp-cost", date: "oct 2026" },
  { n: 26, research: 37, name: "Ámbito: dólar hoy, cierre del 20 de noviembre", url: "https://www.ambito.com/finanzas/dolar-hoy-cuanto-cerro-este-viernes-20-noviembre-n6347715", date: "nov 2026" },
]

export const CONTACT = {
  name: "Julian Irigoyen",
  place: "Buenos Aires, Argentina",
  site: "julianmirigoyen.online",
  whatsapp: "+54 9 11 3663 9160",
}

const nf = new Intl.NumberFormat("es-AR")

export function range(r: Range): string {
  return r[0] === r[1] ? nf.format(r[0]) : `${nf.format(r[0])}–${nf.format(r[1])}`
}

export function per(u: Unit): string {
  return u === "proyecto" ? "por proyecto" : u === "mes" ? "por mes" : "por hora"
}

export const MARKET_LABEL: Record<Market, string> = { local: "Argentina", exterior: "Exterior" }
