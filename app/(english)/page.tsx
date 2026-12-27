import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { featuredProjects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import styles from "@/app/page.module.css";

export const metadata: Metadata = { alternates: { languages: { en: "https://www.berliner.ink/", de: "https://www.berliner.ink/de" } } };

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className={styles.hero} aria-label="Hero">
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>Portfolio</p>
          <h1 className={styles.headline}>Project Manager</h1>
          <p className={styles.subTitle}>Civil Engineer</p>
          <p className={styles.sub}>{siteConfig.description}</p>
          <div className={styles.heroCta}>
            <Link href="/projects" className="btn btn-primary">
              View Projects →
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* ── Featured Projects ─────────────────────────────── */}
      {featuredProjects.length > 0 && (
        <section className={styles.featured} aria-label="Featured projects">
          <div className="container">
            <div className={styles.featuredHeader}>
              <div>
                <h2 className="section-title">Featured Projects</h2>
                <p className="section-sub">A selection of recent work.</p>
              </div>
              <Link href="/projects" className={styles.viewAll}>
                All projects →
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
