import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    id: "project-one",
    title: "Project One",
    description:
      "A short description of what this project does and the problem it solves.",
    tags: ["Next.js", "TypeScript", "CSS"],
    url: "https://example.com",
    github: "https://github.com/yourusername/project-one",
    featured: true,
  },
  {
    id: "project-two",
    title: "Project Two",
    description:
      "Another great project with a meaningful description that explains its purpose.",
    tags: ["React", "Node.js", "PostgreSQL"],
    github: "https://github.com/yourusername/project-two",
    featured: true,
  },
  {
    id: "project-three",
    title: "Project Three",
    description:
      "A lightweight tool built to solve a specific problem efficiently.",
    tags: ["Python", "API", "CLI"],
    url: "https://example.com/project-three",
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
