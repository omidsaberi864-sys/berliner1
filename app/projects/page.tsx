import type { Metadata } from "next";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Projects",
  description: "A collection of projects I've built.",
};

export default function ProjectsPage() {
  return (
    <div className="container">
      <div className={styles.header}>
        <h1 className="section-title">Projects</h1>
        <p className="section-sub">
          Things I&apos;ve built — from experiments to production apps.
        </p>
      </div>
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
