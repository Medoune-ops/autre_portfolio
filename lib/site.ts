import {
  siNextdotjs, siReact, siTypescript, siTailwindcss, siExpo,
  siNodedotjs, siExpress, siNestjs,
  siPostgresql, siPrisma, siSupabase, siVercel, siRender, siGit,
  siFigma,
  type SimpleIcon,
} from "simple-icons";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  status: "En ligne" | "En développement";
  features: string[];
  stack: string[];
  href?: string;
  featured?: boolean;
  roles?: string[];
};

export const projects: Project[] = [
  {
    slug: "kaydiangu",
    title: "Kaydiangu",
    tagline: "Gestion d'école multi-rôles",
    description:
      "Un site public et un espace dédié à chaque métier de l'école. Quand un paiement est enregistré, le statut de l'élève se met à jour tout seul.",
    status: "En ligne",
    features: [
      "Notes et bulletins",
      "Comptabilité",
      "Emplois du temps",
      "Bibliothèque de révisions",
      "Espace élève",
      "Notifications WhatsApp et SMS",
    ],
    roles: ["Super admin", "Comptable", "Censeur", "Professeur", "Élève"],
    stack: ["Next.js 14", "Prisma", "PostgreSQL", "NextAuth", "Neon", "Vercel"],
    href: "https://kaydiangu.vercel.app",
    featured: true,
  },
  {
    slug: "tarteel",
    title: "Tarteel",
    tagline: "Apprendre le Coran, façon Duolingo",
    description:
      "Une application mobile gamifiée avec Nour, une loutre au turban doré, pour guider la mémorisation jour après jour.",
    status: "En développement",
    features: [
      "8 types d'exercices",
      "Révision espacée (SM-2)",
      "Évaluation du tajwid par IA",
      "iOS et Android",
    ],
    stack: ["React Native", "Expo", "Supabase", "Whisper API", "RevenueCat"],
  },
  {
    slug: "portfolio",
    title: "Ce portfolio",
    tagline: "Un site rapide avec un robot 3D",
    description:
      "La scène 3D ne se charge que lorsqu'elle apparaît à l'écran, pour garder la page légère sur mobile.",
    status: "En ligne",
    features: ["Scène Spline chargée à la demande", "Responsive du téléphone au grand écran"],
    stack: ["Next.js 14", "Tailwind CSS", "Three.js", "Spline"],
  },
];

export type Skill = { name: string; icon?: SimpleIcon };
export type SkillGroup = { title: string; items: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Front-end",
    items: [
      { name: "Next.js", icon: siNextdotjs },
      { name: "React", icon: siReact },
      { name: "TypeScript", icon: siTypescript },
      { name: "Tailwind CSS", icon: siTailwindcss },
      { name: "React Native", icon: siReact },
      { name: "Expo", icon: siExpo },
    ],
  },
  {
    title: "Back-end",
    items: [
      { name: "Node.js", icon: siNodedotjs },
      { name: "Express", icon: siExpress },
      { name: "NestJS", icon: siNestjs },
      { name: "API CRUD" },
      { name: "Authentification" },
    ],
  },
  {
    title: "Données et déploiement",
    items: [
      { name: "PostgreSQL", icon: siPostgresql },
      { name: "Prisma", icon: siPrisma },
      { name: "Supabase", icon: siSupabase },
      { name: "Vercel", icon: siVercel },
      { name: "Render", icon: siRender },
      { name: "Git", icon: siGit },
    ],
  },
  {
    title: "Design",
    items: [
      { name: "Figma", icon: siFigma },
      { name: "UI/UX Design" },
      { name: "Prototypage" },
      { name: "Communication digitale" },
    ],
  },
];

export type Step = { period: string; title: string; place: string; detail?: string; current?: boolean };

export const steps: Step[] = [
  {
    period: "2026",
    title: "Fondateur de Tarteel.sn",
    place: "Dakar",
    detail: "Application d'apprentissage du Coran, conçue et développée en solo.",
    current: true,
  },
  {
    period: "2025 – 2026",
    title: "Stage en développement d'applications",
    place: "Dexchange",
  },
  {
    period: "Depuis 2023",
    title: "Licence Développement d'applications Web, Mobile et Gaming",
    place: "UNCHK",
    current: true,
  },
  {
    period: "2022 – 2025",
    title: "Licence Génie Informatique, mention Bien",
    place: "UNIPRO, Dakar",
  },
];

// Une valeur vide masque le bouton correspondant.
export const contact = {
  email: "smedoune16@gmail.com",
  whatsapp: "https://wa.me/221769211073",
  linkedin: "", // ex. https://www.linkedin.com/in/ton-profil
  github: "", // ex. https://github.com/ton-profil
  city: "Dakar, Sénégal",
};
