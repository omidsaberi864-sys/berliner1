import Link from "next/link";
import type { Project } from "@/lib/types";
import styles from "./ProjectCard.module.css";
import MetroGallery from "./MetroGallery";

export default function ProjectCard({ project, locale = "en" }: { project: Project; locale?: "en" | "de" }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{project.title}</h3>
      {project.id === "mashhad-metro" && <MetroGallery locale={locale} />}
      <p className={styles.description}>{project.description}</p>
      {project.tags.length > 0 && (
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      )}
      <div className={styles.actions}>
        {project.url && (
          <Link
            href={project.url}
            className="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live ↗
          </Link>
        )}
        {project.github && (
          <Link
            href={project.github}
            className="btn btn-outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </Link>
        )}
      </div>
    </article>
  );
}
