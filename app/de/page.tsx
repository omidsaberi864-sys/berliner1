import Link from "next/link";
import type { Metadata } from "next";
import { featuredProjectsDe as featuredProjects } from "@/data/projects-de";
import ProjectCard from "@/components/ProjectCard";
import styles from "@/app/page.module.css";

export const metadata: Metadata = { title: "Bauingenieur & Projektleiter", alternates: { languages: { en: "https://www.berliner.ink/", de: "https://www.berliner.ink/de" } } };

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className={styles.hero} aria-label="Einleitung">
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>Portfolio</p>
          <h1 className={styles.headline}>Projektleiter</h1>
          <p className={styles.subTitle}>Bauingenieur</p>
          <p className={styles.sub}>Über sieben Jahre Berufserfahrung in der Realisierung von Großprojekten im Hoch- und Infrastrukturbau – vom Wohnungsbau bis zum U-Bahn-Bau.</p>
          <div className={styles.heroCta}>
            <Link href="/de/projects" className="btn btn-primary">
              Projekte ansehen →
            </Link>
            <Link href="/de/contact" className="btn btn-outline">
              Kontakt aufnehmen
            </Link>
          </div>
        </div>
      </section>

      {/* ── Ausgewählte Projekte ─────────────────────────────── */}
      {featuredProjects.length > 0 && (
        <section className={styles.featured} aria-label="Ausgewählte Projekte">
          <div className="container">
            <div className={styles.featuredHeader}>
              <div>
                <h2 className="section-title">Ausgewählte Projekte</h2>
                <p className="section-sub">Einblicke in meine bisherigen Bau- und Infrastrukturprojekte.</p>
              </div>
              <Link href="/de/projects" className={styles.viewAll}>
                Alle Projekte →
              </Link>
            </div>
            <div className={styles.grid}>
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
