export const SITE_CONFIG = {
  name: "Santiago Pachon",
  title: "Full-Stack Developer",
  email: "santiago.pachon@chiperos.ai",
  description:
    "Full-Stack Developer specializing in React, React Native, NestJS, and AI-powered applications. Building scalable, offline-first mobile apps and enterprise solutions.",
  social: {
    github: "https://github.com/santiagopachon",
    linkedin: "https://linkedin.com/in/santiagopachon",
  },
} as const;

export const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
] as const;

export const SECTION_IDS = {
  HERO: "hero",
  ABOUT: "about",
  SKILLS: "skills",
  EXPERIENCE: "experience",
  PROJECTS: "projects",
} as const;
