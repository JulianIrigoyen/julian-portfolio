import Image from "next/image";
import { CAREER } from "../console/data";
import { CopyEmail, ThemeToggle } from "./Controls";
import { CONTACT_EMAIL, PROJECTS, type Project } from "./projects";
import s from "./Portfolio.module.css";

// Layout and look follow the Shipwright workspace (supersolid/shipwright /app), adopted 2026-11-16:
// a dark sidebar, a status bar, and one narrow column of hairline cards.

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/JulianIrigoyen" },
  { label: "LinkedIn", href: "https://linkedin.com/in/julianirigoyen" },
  { label: "X", href: "https://x.com/irigoyai" },
  { label: "Instagram", href: "https://instagram.com/julianmirigoyen" },
  { label: "WhatsApp", href: "https://wa.me/5491136639160" },
];

const NAV = [
  { href: "#work", label: "Current Projects (2026)", count: PROJECTS.length },
  { href: "#about", label: "Experience", count: CAREER.length },
  { href: "#contact", label: "Contact" },
];

function External({ href, children, className }: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}<span aria-hidden="true"> ↗</span>
    </a>
  );
}

function ProjectImage({ image }: { image: NonNullable<Project["image"]> }) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes="(max-width: 560px) 100vw, 220px"
      className={image.cover ? s.cover : s.contain}
    />
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <article id={project.id} className={project.image ? s.feature : s.projectRow}>
      {project.image && (
        <figure className={s.projectFigure}>
          {project.href ? (
            <a href={project.href} target="_blank" rel="noopener noreferrer" className={s.projectImage} aria-label={`Visit ${project.name}`}>
              <ProjectImage image={project.image} />
            </a>
          ) : (
            <div className={s.projectImage}><ProjectImage image={project.image} /></div>
          )}
        </figure>
      )}
      <div className={s.projectBody}>
        <div className={s.projectHeading}>
          <span className={s.number}>{String(index + 1).padStart(2, "0")}</span>
          <h3>{project.name}</h3>
          <span className={s.category}>{project.category}</span>
        </div>
        <p>{project.description}</p>
        {project.href
          ? <External href={project.href} className={s.textLink}>Visit {project.name}</External>
          : <span className={s.personalNote}>{project.status}</span>}
      </div>
    </article>
  );
}

export default function Portfolio() {
  return (
    <div className={s.page} id="top">
      <a className={s.skip} href="#main">Skip to content</a>

      <aside className={s.sidebar}>
        <a className={s.profile} href="#top">
          <span className={s.avatar}><Image src="/julian.png" alt="" fill sizes="36px" /></span>
          <span className={s.profileText}>
            <strong>Julian Irigoyen</strong>
            <span className={s.address}>Buenos Aires, Argentina</span>
          </span>
        </a>
        <nav className={s.nav} aria-label="Main navigation">
          {NAV.map(item => (
            <a key={item.href} href={item.href}>
              {item.label}
              {item.count !== undefined && <span className={s.count}>{item.count}</span>}
            </a>
          ))}
        </nav>
        <div className={s.navDivider} />
        <nav className={s.socials} aria-label="Elsewhere">
          {SOCIALS.map((link) => <External key={link.label} href={link.href}>{link.label}</External>)}
        </nav>
        <div className={s.sidebarFoot}>
          <a href="/julian-irigoyen-cv.pdf" download className={s.cvLink}>Download CV <span className={s.address}>PDF ↓</span></a>
        </div>
      </aside>

      <div className={s.mainWrap}>
        <header className={s.topbar}>
          <p className={s.status}>
            <span className={s.address}>julianmirigoyen.online</span>
            <span aria-hidden="true">·</span>
            <span className={s.live}><span className={s.liveDot} aria-hidden="true" />Software engineer</span>
            <span aria-hidden="true">·</span>
            <span>Supersolid cofounder</span>
          </p>
          <ThemeToggle />
        </header>

        <main id="main" className={s.column}>
          <section className={s.hero} aria-labelledby="intro-title">
            <div className={s.portrait}><Image src="/julian.png" alt="Julian Irigoyen" fill sizes="96px" preload /></div>
            <h1 id="intro-title">Hi, I’m Juli.<span>Do you want to develop an app?</span></h1>
            {/* Julian's own words (02ac0ff). Do not smooth these. */}
            <p className={s.intro}>The world has changed. The complexity in engineering has shifted, and what actually makes a difference now are the people behind ideas and business processes.</p>
            <p className={s.intro}>My goal as an engineer is to bridge the gap between the idea and its implementation as swiftly, elegantly and robustly as possible, to bring amazing products and services, and thus the future, to life.</p>
            <div className={s.heroActions}>
              <a className={s.primary} href="#work">View projects</a>
              <a className={s.outline} href="/julian-irigoyen-cv.pdf" download>Download CV</a>
            </div>
          </section>

          <section id="work" aria-labelledby="work-title">
            <div className={s.sectionHeading}><h2 id="work-title">Current Projects (2026)</h2><span>Studio, products & client work</span></div>
            {PROJECTS.map((project, index) => <ProjectRow project={project} index={index} key={project.id} />)}
          </section>

          <section id="about" aria-labelledby="about-title">
            <div className={s.sectionHeading}><h2 id="about-title">Experience</h2><span>Career</span></div>
            <div className={s.aboutIntro}>
              <p>I’m from Argentina and have worked with consulting firms, startups and product teams across Argentina, the US and Europe.</p>
              <p>Outside work, I spend time trekking and making music. A few of those interests have turned into projects of their own.</p>
            </div>
            <div id="experience" className={s.career}>
              {CAREER.map(role => (
                <details key={`${role.company}-${role.dates}`} className={s.careerRow}>
                  <summary>
                    <span><strong>{role.company}</strong><span className={s.roleName}>{role.role}</span></span>
                    <span className={s.careerYears}>{role.years}</span>
                    <span className={s.plus} aria-hidden="true">›</span>
                  </summary>
                  <div className={s.careerDetail}>
                    <p className={s.category}>{role.dates} / {role.location}</p>
                    <p>{role.note}</p>
                    <ul>{role.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
                  </div>
                </details>
              ))}
            </div>
          </section>

          <section id="contact" aria-labelledby="contact-title">
            <div className={s.sectionHeading}><h2 id="contact-title">Get in touch</h2><span>For a project, a question, or a conversation.</span></div>
            <div className={s.contactCard}>
              <a className={s.email} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <CopyEmail />
            </div>
          </section>

          <footer className={s.footer}>
            <a href="#top">Julian Irigoyen <span aria-hidden="true">↑</span></a>
            <nav aria-label="Elsewhere, again">
              {SOCIALS.map((link) => <External key={link.label} href={link.href}>{link.label}</External>)}
            </nav>
          </footer>
        </main>
      </div>
    </div>
  );
}
