export type Locale = "en" | "fr";

export interface ProjectItem {
  id: string;
  slug: string;
  number: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  stack: string[];
  accent: string;
  liveUrl?: string;
  repoUrl?: string;
  image?: string;
  images?: string[];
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
  whatsapp: "https://wa.me/261385997621",
  location: "Madagascar",
  github: "https://github.com/Odon2266",
  linkedin: "https://www.linkedin.com/in/odon-fidinjanaharisoa-4a8a93285/",
  avatar: "/photo_cv.png",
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
    slug: "ai-interview-simulator",
    number: "01",
    title: {
      en: "AI INTERVIEW SIMULATOR",
      fr: "SIMULATION ENTRETIEN IA",
    },
    description: {
      en: "Full-stack web application for practicing technical and behavioral interviews with AI-generated questions, structured feedback, and answer tracking.",
      fr: "Application web full-stack pour s'entraîner aux entretiens techniques et comportementaux avec génération de questions, retours structurés et suivi.",
    },
    stack: ["React", "Django", "PostgreSQL"],
    accent: "from-neutral-900 to-neutral-700",
    liveUrl: "https://simulateur-entretien-ia.vercel.app/",
    repoUrl: "https://github.com/Odon2266/simulateur-entretien-ia",
    image: "/project/simulateur-entretien-ia/capture-1.png",
    images: [
      "/project/simulateur-entretien-ia/capture-1.png",
      "/project/simulateur-entretien-ia/capture-2.png",
      "/project/simulateur-entretien-ia/capture-3.png",
      "/project/simulateur-entretien-ia/capture-4.png",
    ],
  },
  {
    id: "distributed-voting-system",
    slug: "distributed-voting-system",
    number: "02",
    title: {
      en: "DISTRIBUTED VOTING SYSTEM",
      fr: "SYSTÈME DE VOTE DISTRIBUÉ",
    },
    description: {
      en: "Encrypted, anonymous distributed voting backend and API designed for ballot integrity, node synchronization, and fault tolerance.",
      fr: "Backend et API de vote distribué chiffré et anonyme, conçu pour l'intégrité des scrutins, la synchronisation des nœuds et la tolérance aux pannes.",
    },
    stack: ["React", "FastAPI", "PostgreSQL", "Tailscale"],
    accent: "from-zinc-800 to-neutral-600",
    repoUrl: "https://github.com/Odon2266/systeme-vote-distribue",
    image: "/project/systeme-vote-distribue/capture-1.png",
    images: [
      "/project/systeme-vote-distribue/capture-1.png",
      "/project/systeme-vote-distribue/capture-2.png",
      "/project/systeme-vote-distribue/capture-3.png",
      "/project/systeme-vote-distribue/capture-4.png",
      "/project/systeme-vote-distribue/capture-5.png",
      "/project/systeme-vote-distribue/capture-6.png",
    ],
  },
  {
    id: "hotel-flow",
    slug: "hotel-flow",
    number: "03",
    title: {
      en: "HOTEL-FLOW",
      fr: "HOTEL-FLOW",
    },
    description: {
      en: "Hotel management web application centralizing bookings, room availability, check-in/check-out workflows, and daily operations.",
      fr: "Application de gestion hôtelière centralisant les réservations, la disponibilité des chambres, les check-in/check-out et le suivi quotidien.",
    },
    stack: ["Next.js", "PostgreSQL", "Tailwind CSS"],
    accent: "from-stone-800 to-neutral-700",
    image: "/project/hotel-flow/capture-1.png",
    images: [
      "/project/hotel-flow/capture-1.png",
      "/project/hotel-flow/capture-2.png",
      "/project/hotel-flow/capture-3.png",
      "/project/hotel-flow/capture-4.png",
      "/project/hotel-flow/capture-5.png",
    ],
  },
  {
    id: "energiai",
    slug: "energiai",
    number: "04",
    title: {
      en: "ENERGIAI",
      fr: "ENERGIAI",
    },
    description: {
      en: "Smart energy monitoring and analytics dashboard featuring real-time consumption visualization and optimization insights.",
      fr: "Tableau de bord intelligent de suivi et d'analyse énergétique avec visualisation de la consommation et aide à l'optimisation.",
    },
    stack: ["Next.js", "Python", "Tailwind CSS"],
    accent: "from-neutral-800 to-slate-700",
    liveUrl: "https://energiai-dashboard.vercel.app/",
    image: "/project/energiai/capture-1.png",
    images: ["/project/energiai/capture-1.png"],
  },
  {
    id: "load-balancing",
    slug: "load-balancing",
    number: "05",
    title: {
      en: "LOAD-BALANCING",
      fr: "LOAD-BALANCING",
    },
    description: {
      en: "Traffic distribution setup balancing requests across multiple backend instances to improve high availability and response times.",
      fr: "Architecture de répartition de charge distribuant le trafic entre plusieurs instances serveur pour améliorer la disponibilité et les performances.",
    },
    stack: ["Docker", "Python", "Tailscale"],
    accent: "from-zinc-900 to-neutral-700",
    image: "/project/load-balancing/capture-1.jpeg",
    images: ["/project/load-balancing/capture-1.jpeg"],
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