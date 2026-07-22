import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    id: "golbahar-residential",
    title: "Golbahar Satellite City — 3,700-Unit Residential Development",
    description:
      "Served as Project Manager and Senior Construction Supervisor for one of the largest mass housing developments in the region. Coordinated contractors, consultants, and government bodies across the full project lifecycle — from structural design through final handover.",
    tags: ["Mass Housing", "Project Management", "Concrete Structures", "Steel Structures", "Government Coordination"],
    featured: true,
  },
  {
    id: "mashhad-metro",
    title: "Mashhad Metro Lines 3 & 4",
    description:
      "Construction Supervisor for urban metro infrastructure in one of Iran's busiest cities. Responsible for quality control, safety compliance, and on-site coordination across complex underground and elevated sections in a live urban environment.",
    tags: ["Urban Infrastructure", "Metro Systems", "Quality Control", "Civil Supervision"],
    featured: true,
  },
  {
    id: "mashhad-municipality",
    title: "Municipality of Mashhad — Civil Engineering Projects",
    description:
      "Over 7 years of collaboration with the Municipality of Mashhad on a wide range of structural and infrastructure projects. Expertise applied in scheduling, budgeting, safety management, and technical supervision across multiple simultaneous developments.",
    tags: ["Municipal Projects", "Structural Engineering", "Project Scheduling", "Budget Management"],
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
