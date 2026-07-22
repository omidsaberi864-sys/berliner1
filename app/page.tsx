import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { featuredProjects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <>
      {/* ── Full-screen Hero ─────────────────────────────── */}
      <section className={styles.hero} aria-label="Hero">
        {/* Landscape banner image */}
        <Image
          src="/banner.jpg"
          alt="Omid Saberi"
          fill
          priority
          sizes="100vw"
          className={styles.bannerImg}
        />

        {/* Dark gradient overlay */}
        <div className={styles.overlay} aria-hidden="true" />

        {/* Hero text */}
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>Portfolio</p>
          <h1 className={styles.headline}>{siteConfig.tagline}</h1>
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
