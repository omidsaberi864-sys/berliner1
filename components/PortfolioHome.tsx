import Image from "next/image";
import Link from "next/link";
import { featuredProjects } from "@/data/projects";
import { featuredProjectsDe } from "@/data/projects-de";
import ProjectCard from "@/components/ProjectCard";
import styles from "@/app/page.module.css";

const content = {
  en: {
    role: "Civil Engineer · Construction Manager · Project Manager",
    intro: "Over seven years of experience delivering major building and infrastructure projects, from large-scale residential developments to urban metro systems.",
    projects: "Explore projects",
    contact: "Get in touch",
    about: "About me",
    cv: "Download CV (German)",
    remote: "Request a project quote",
    portrait: "Professional portrait of Omid Saberi",
    stats: [
      ["7+", "Years of professional experience"],
      ["3,700", "Residential units — Golbahar project"],
      ["2 & 3", "Mashhad Metro lines"],
    ],
    expertise: "Core expertise",
    strengths: [
      { title: "Building construction", description: "Residential developments, steel and reinforced concrete structures, and structural design." },
      { title: "Construction supervision", description: "On-site coordination, quality control, and occupational safety." },
      { title: "Project management", description: "Scheduling, budget management, and coordination with contractors, consultants, and authorities." },
    ],
    selected: "Selected projects",
    all: "View all projects",
    connect: "Let’s discuss your next project.",
    connectBody: "Open to professional opportunities and collaboration in building construction and infrastructure.",
  },
  de: {
    role: "Bauingenieur · Bauleiter · Projektleiter",
    intro: "Über sieben Jahre Berufserfahrung in der Realisierung von Großprojekten im Hoch- und Infrastrukturbau – vom Wohnungsbau bis zum U-Bahn-Bau.",
    projects: "Projekte ansehen",
    contact: "Kontakt aufnehmen",
    about: "Über mich",
    cv: "Lebenslauf herunterladen",
    remote: "Projektanfrage stellen",
    portrait: "Professionelles Porträt von Omid Saberi",
    stats: [
      ["7+", "Jahre Berufserfahrung"],
      ["3.700", "Wohneinheiten – Projekt Golbahar"],
      ["2 & 3", "Metrolinien in Mashhad"],
    ],
    expertise: "Fachkompetenzen",
    strengths: [
      { title: "Hochbau", description: "Wohnungsbauprojekte, Stahl- und Stahlbetonbau sowie Tragwerksplanung." },
      { title: "Bauüberwachung", description: "Baustellenkoordination, Qualitätskontrolle und Arbeitssicherheit." },
      { title: "Projektleitung", description: "Termin- und Kostenplanung sowie Koordination von Bauunternehmen, Fachplanern und Behörden." },
    ],
    selected: "Ausgewählte Projekte",
    all: "Alle Projekte ansehen",
    connect: "Gemeinsam Bauprojekte realisieren.",
    connectBody: "Offen für neue berufliche Herausforderungen und die Zusammenarbeit im Hoch- und Infrastrukturbau.",
  },
};

export default function PortfolioHome({ locale }: { locale: "en" | "de" }) {
  const t = content[locale];
  const prefix = locale === "de" ? "/de" : "";
  const projects = locale === "de" ? featuredProjectsDe : featuredProjects;
  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="portfolio-title">
        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>{t.role}</p>
            <h1 id="portfolio-title" className={styles.headline}>Omid<br />Saberi<span>.</span></h1>
            <p className={styles.intro}>{t.intro}</p>
            <div className={styles.heroCta}>
              <a href="/Omid_Saberi_CV_mit_Foto_Rahmen.pdf" download className={styles.primary}>{t.cv}<span aria-hidden="true">↓</span></a>
              <Link href={prefix + "/remote-project"} className={styles.secondary}>{t.remote}<span aria-hidden="true">↗</span></Link>
            </div>
            <div className={styles.detailLinks}>
              <Link href={prefix + "/projects"}>{t.projects} <span aria-hidden="true">→</span></Link>
              <Link href={prefix + "/about"}>{t.about} <span aria-hidden="true">→</span></Link>
              <Link href={prefix + "/contact"}>{t.contact} <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <div className={styles.portraitWrap}>
            <div className={styles.portraitFrame}>
              <Image src="/omid-saberi.jpeg" alt={t.portrait} width={864} height={1152} sizes="(max-width: 760px) 240px, 310px" className={styles.portrait} preload />
            </div>
          </div>
        </div>
        <div className={styles.metrics}>
          {t.stats.map(([value, label]) => (
            <div className={styles.metric} key={label}><strong>{value}</strong><span>{label}</span></div>
          ))}
        </div>
      </section>
      <section className={styles.lightSection} aria-labelledby="expertise-title">
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeading}>
            <h2 id="expertise-title">{t.expertise}</h2>
            <Link href={prefix + "/about"}>{t.about} <span aria-hidden="true">→</span></Link>
          </div>
          <div className={styles.expertiseGrid}>
            {t.strengths.map((s) => <article className={styles.expertise} key={s.title}><h3>{s.title}</h3><p>{s.description}</p></article>)}
          </div>
        </div>
      </section>
      <section className={styles.projectsSection} aria-labelledby="projects-title">
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeading}>
            <h2 id="projects-title">{t.selected}</h2>
            <Link href={prefix + "/projects"}>{t.all} <span aria-hidden="true">→</span></Link>
          </div>
          <div className={styles.projectGrid}>
            {projects.map((project) => <ProjectCard project={project} key={project.id} locale={locale} />)}
          </div>
        </div>
      </section>
      <section className={styles.connect}>
        <div><h2>{t.connect}</h2><p>{t.connectBody}</p></div>
        <Link href={prefix + "/contact"} className={styles.primary}>{t.contact} <span aria-hidden="true">↗</span></Link>
      </section>
    </div>
  );
}
