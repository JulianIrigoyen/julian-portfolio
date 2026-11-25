import Image from "next/image";
import { Instrument_Serif } from "next/font/google";
import { CAREER } from "../console/data";
import { CONTACT_EMAIL, PROJECTS } from "../portfolio/projects";
import CopyEmail from "./CopyEmail";
import SceneDriver from "./SceneDriver";
import s from "./Home.module.css";

// The home page since 2026-11-20, after egg-ai.com: black ground with a dot grid,
// pinned full-screen scenes, large grotesk type with a grey italic serif accent.
// Motion is CSS driven by --p (scene progress) and data-in (reveal) from SceneDriver.
// The previous page lives at /classic.

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--font-serif" });

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/JulianIrigoyen" },
  { label: "LinkedIn", href: "https://linkedin.com/in/julianirigoyen" },
  { label: "X", href: "https://x.com/irigoyai" },
  { label: "Instagram", href: "https://instagram.com/julianmirigoyen" },
  { label: "WhatsApp", href: "https://wa.me/5491136639160" },
];

const NAV = [
  { href: "#work", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
  { href: "/tarifario", label: "Pricing" },
  { href: "/julian-irigoyen-cv.pdf", label: "CV" },
];

// Where each hero letter starts, as an offset from its place in the name.
// A fixed seed keeps the server and the browser in agreement.
function scatter(text: string) {
  let seed = 17;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return [...text].map(ch => ({ ch, dx: (rnd() - 0.5) * 84, dy: (rnd() - 0.5) * 70, r: (rnd() - 0.5) * 40 }));
}
const NAME = [scatter("JULIAN"), scatter("IRIGOYEN").map((l, i, a) => ({ ...l, dx: -a[a.length - 1 - i].dx, dy: -l.dy }))];

function Spaced({ text }: { text: string }) {
  return <>{[...text].map((ch, i) => <span key={i} className={s.trackChar}>{ch === " " ? " " : ch}</span>)}</>;
}

function LineLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  return (
    <a className={s.lineLink} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}<span className={s.line} aria-hidden="true" />
    </a>
  );
}

export default function Home() {
  return (
    <div className={`${s.page} ${serif.variable}`} id="top">
      <SceneDriver />
      <a className={s.skip} href="#main">Skip to content</a>

      <header className={s.chrome}>
        <nav className={s.nav} aria-label="Main navigation">
          {NAV.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a className={s.mark} href="#top" aria-label="Julian Irigoyen, back to top">
          <span className={s.glow} aria-hidden="true" />Julian Irigoyen
        </a>
        <a className={s.touch} href="#contact">Get in touch</a>
      </header>

      <main id="main">
        {/* 1. The name assembles from scattered letters. */}
        <section className={s.heroScene} data-scene aria-labelledby="hero-title">
          <div className={s.sticky}>
            <h1 id="hero-title" className={s.heroName} aria-label="Julian Irigoyen">
              {NAME.map((word, w) => (
                <span key={w} className={s.heroWord} aria-hidden="true">
                  {word.map((l, i) => (
                    <span key={i} className={s.heroChar}
                      style={{ "--dx": `${l.dx}vw`, "--dy": `${l.dy}vh`, "--r": `${l.r}deg` } as React.CSSProperties}>
                      {l.ch}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <p className={s.heroSub}>
              <span>Software engineer<span className={s.dot} aria-hidden="true">·</span>Supersolid cofounder</span>
              <em className={s.serif}>Do you want to develop an app?</em>
            </p>
            <span className={s.scrollCue} aria-hidden="true"><span /></span>
          </div>
        </section>

        {/* 2. A staggered statement, then Julian's own words (02ac0ff). Do not smooth these. */}
        <section className={s.statementScene} data-scene="enter" aria-label="Introduction">
          <div className={s.sticky}>
            <p className={s.stagger} aria-hidden="true">
              <span style={{ "--i": 0 } as React.CSSProperties}>Bridge the gap</span>
              <span style={{ "--i": 1 } as React.CSSProperties}>between the idea</span>
              <span style={{ "--i": 2 } as React.CSSProperties}>and its implementation</span>
              <em className={s.serif} style={{ "--i": 3 } as React.CSSProperties}>swiftly, elegantly and robustly</em>
            </p>
          </div>
        </section>

        <section className={s.intro} aria-label="About">
          <p data-reveal>
            The world has changed. <b>The complexity in engineering has shifted</b>, and what actually makes a difference now
            are <b>the people behind ideas and business processes.</b>
          </p>
          <p data-reveal>
            My goal as an engineer is to <b>bridge the gap between the idea and its implementation</b> as swiftly, elegantly
            and robustly as possible, <b>to bring amazing products and services, and thus the future, to life.</b>
          </p>
          <div data-reveal><LineLink href="#work">See projects</LineLink></div>
        </section>

        {/* 3. The section title tightens from wide tracking as it pins. */}
        <section className={s.trackScene} data-scene="enter" aria-labelledby="work-title">
          <div className={s.sticky}>
            <h2 id="work-title" className={s.track} aria-label="Current projects, 2026">
              <span aria-hidden="true"><Spaced text="CURRENT" /></span>
              <span aria-hidden="true"><Spaced text="PROJECTS" /></span>
            </h2>
            <em className={`${s.serif} ${s.trackYear}`} aria-hidden="true">2026</em>
          </div>
        </section>

        {/* 4. One screen per project. */}
        <section id="work" className={s.work} aria-label="Projects">
          {PROJECTS.map((p, i) => (
            <article key={p.id} id={p.id} className={s.project}>
              <div className={s.projectMeta} data-reveal>
                <span>{String(i + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}</span>
                <span>{p.category}</span>
              </div>
              <h3 className={s.projectName} data-reveal>{p.name}</h3>
              {p.image && (
                <figure className={s.shot} data-reveal>
                  <div className={s.shotFrame}>
                    <Image src={p.image.src} alt={p.image.alt} fill sizes="(max-width: 760px) 92vw, 1040px" />
                  </div>
                  <figcaption>{p.image.caption}</figcaption>
                </figure>
              )}
              <p className={s.projectText} data-reveal>{p.description}</p>
              <div data-reveal>
                {p.href
                  ? <LineLink href={p.href} external>Visit {p.name}</LineLink>
                  : <span className={s.status}>{p.status}</span>}
              </div>
            </article>
          ))}
        </section>

        {/* 5. Career. */}
        <section id="experience" className={s.experience} aria-labelledby="experience-title">
          <h2 id="experience-title" className={s.display} data-reveal>Experience</h2>
          <p className={s.experienceIntro} data-reveal>
            I’m from Argentina and have worked with consulting firms, startups and product teams across Argentina,
            the US and Europe. <span>Outside work, I spend time trekking and making music. A few of those interests
            have turned into projects of their own.</span>
          </p>
          <div className={s.roles}>
            {CAREER.map(role => (
              <details key={`${role.company}-${role.dates}`} className={s.role} data-reveal>
                <summary>
                  <span className={s.roleCompany}>{role.company}</span>
                  <span className={s.roleName}>{role.role}</span>
                  <span className={s.roleYears}>{role.years}</span>
                  <span className={s.plus} aria-hidden="true" />
                </summary>
                <div className={s.roleDetail}>
                  <p className={s.roleWhere}>{role.dates} · {role.location}</p>
                  {role.note && <p>{role.note}</p>}
                  <ul>{role.highlights.map(h => <li key={h}>{h}</li>)}</ul>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* 6. Close with Julian's own question. */}
        <section id="contact" className={s.contact} aria-labelledby="contact-title">
          <h2 id="contact-title" className={s.display} data-reveal>
            Do you want to<br />develop an app?
          </h2>
          <p className={s.contactLead} data-reveal>
            <em className={s.serif}>For a project, a question, or a conversation.</em>
          </p>
          <div className={s.contactRow} data-reveal>
            <a className={s.email} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <CopyEmail className={s.copy} />
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <a className={s.footMark} href="#top"><span className={s.glow} aria-hidden="true" />Julian Irigoyen</a>
        <div className={s.footCols}>
          <div>
            <p className={s.footHead}>Information</p>
            <a href="/julian-irigoyen-cv.pdf" download>Download CV</a>
            <a href="/tarifario">Pricing</a>
            <a href="/classic">Previous site</a>
          </div>
          <div>
            <p className={s.footHead}>Connect</p>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            {SOCIALS.map(l => <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>)}
          </div>
        </div>
        <p className={s.copyright}>© 2026 Julian Irigoyen · Buenos Aires, Argentina</p>
      </footer>
    </div>
  );
}
