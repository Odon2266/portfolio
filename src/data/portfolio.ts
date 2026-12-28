export type Locale = "en" | "fr";

export interface ProjectItem {
  id: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  stack: string[];
  url: string;
  accent: string;
}

export interface ExperienceItem {
  role: Record<Locale, string>;
  period: string;
  org: string;
}

export const PROFILE = {
  name: "ODON FIDINJANAHARISOA",
  shortName: "ODON",
  email: "odon.fidy@gmail.com",
  phone: "+261323920825",
  location: "Madagascar",
  github: "https://github.com/Odon2266",
  linkedin: "https://www.linkedin.com/in/odon-fidinjanaharisoa-4a8a93285/",
  avatar: "/images/avatar.jpg", // Place ta photo ici dans public/images/avatar.jpg
};

export const TECH_STACK = [
  "JavaScript",
  "Python",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Django",
  "Express.js",
  "NestJS",
  "PostgreSQL",
  "MySQL",
  "Docker",
  "Tailscale",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "ai-interview-simulator",
    title: {
      en: "AI INTERVIEW SIMULATOR",
      fr: "SIMULATEUR D'ENTRETIEN IA",
    },
    description: {
      en: "Full-stack web application simulating technical and behavioral interviews with structured feedback.",
      fr: "Application web full-stack simulant des entretiens techniques et comportementaux avec retours structurés.",
    },
    stack: ["React", "Django", "PostgreSQL"],
    url: "https://simulateur-entretien-ia.vercel.app/",
    accent: "from-neutral-900 to-neutral-700",
  },
  {
    id: "distributed-voting-system",
    title: {
      en: "DISTRIBUTED VOTING SYSTEM",
      fr: "SYSTÈME DE VOTE DISTRIBUÉ",
    },
    description: {
      en: "Encrypted, anonymous distributed voting backend and API designed for data integrity and fault tolerance.",
      fr: "Backend et API de vote distribué chiffré et anonyme, conçu pour l'intégrité des données et la tolérance aux pannes.",
    },
    stack: ["React", "FastAPI", "PostgreSQL", "Tailscale"],
    url: "https://github.com/Odon2266/systeme-vote-distribue",
    accent: "from-zinc-800 to-neutral-600",
  },
  {
    id: "employee-management-mtefop",
    title: {
      en: "EMPLOYEE MANAGEMENT SYSTEM",
      fr: "GESTION DES EMPLOYÉS (MTEFOP)",
    },
    description: {
      en: "Web platform for attendance tracking, check-ins, leave management, and automated employee badge generation.",
      fr: "Plateforme web de suivi de présence, pointage, gestion des congés et génération automatique de badges.",
    },
    stack: ["Full-Stack", "PostgreSQL / MySQL", "Auth & Workflows"],
    url: "https://github.com/Odon2266",
    accent: "from-stone-800 to-neutral-700",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: {
      en: "Full-Stack Developer Intern",
      fr: "Stagiaire Développeur Full-Stack",
    },
    period: "Sep 2025 – Jan 2026",
    org: "Ministry of Labor, Employment & Public Service",
  },
  {
    role: {
      en: "Full-Stack Developer Intern",
      fr: "Stagiaire Développeur Full-Stack",
    },
    period: "Sep 2024 – Nov 2024",
    org: "JIRAMA Fianarantsoa",
  },
  {
    role: {
      en: "Master 1 CS (in progress)",
      fr: "Master 1 Informatique (en cours)",
    },
    period: "ENI Fianarantsoa",
    org: "B.Sc. General Computer Science",
  },
];