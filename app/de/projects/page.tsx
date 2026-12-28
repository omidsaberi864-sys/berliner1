import type { Metadata } from "next";
import { projectsDe as projects } from "@/data/projects-de";
import ProjectCard from "@/components/ProjectCard";
import MetroGallery from "@/components/MetroGallery";
import styles from "@/app/projects/page.module.css";

export const metadata: Metadata = {
  alternates: { languages: { en: "https://www.berliner.ink/projects", de: "https://www.berliner.ink/de/projects" } },
  title: "Projekte",
  description: "Ausgewählte Bau- und Infrastrukturprojekte.",
};

export default function ProjectsPage() {
  return (
    <div className="container">
      <div className={styles.header}>
        <h1 className="section-title">Projekte</h1>
        <p className="section-sub">
          Ausgewählte Bau- und Infrastrukturprojekte.
        </p>
      </div>
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <MetroGallery locale="de" />
    </div>
  );
}
