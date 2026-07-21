export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  url?: string;
  github?: string;
  image?: string;
  featured?: boolean;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  email: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
  nav: { label: string; href: string }[];
}

// Extend later for Blog:
// export interface Post { ... }
