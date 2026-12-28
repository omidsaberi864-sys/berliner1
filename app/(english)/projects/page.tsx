import type { Metadata } from "next";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import MetroGallery from "@/components/MetroGallery";
import styles from "@/app/projects/page.module.css";

export const metadata: Metadata = {
  alternates: { languages: { en: "https://www.berliner.ink/projects", de: "https://www.berliner.ink/de/projects" } },
  title: "Projects",
  description: "Selected construction and infrastructure projects.",
};

export default function ProjectsPage() {
  return (
    <div className="container">
      <div className={styles.header}>
        <h1 className="section-title">Projects</h1>
        <p className="section-sub">
          Selected construction and infrastructure projects.
        </p>
      </div>
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <MetroGallery locale="en" />
    </div>
  );
}
