import {
  siNextdotjs, siReact, siTypescript, siJavascript, siHtml5, siCss, siTailwindcss, siShadcnui,
  siExpo, siVite, siThreedotjs, siD3, siGreensock, siFramer,
  siNodedotjs, siExpress, siNestjs, siFastify, siPython, siDjango, siFastapi, siPhp, siLaravel,
  siJsonwebtokens, siZod, siStripe, siResend, siCloudinary,
  siPostgresql, siPrisma, siMysql, siMongodb, siSqlite, siTypeorm, siMongoose, siRedis,
  siSupabase, siNeon, siFirebase,
  siDocker, siGit, siGithub, siVercel, siRender,
  siFigma, siPostman, siWordpress, siVitest, siJest, siEslint, siOxc,
  type SimpleIcon,
} from "simple-icons";

export type StackGroup = { label?: string; items: string[] };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  status: "En ligne" | "En développement" | "Terminé";
  features: string[];
  stacks: StackGroup[];
  href?: string;
  ctaLabel?: string;
  featured?: boolean;
  roles?: string[];
};

export const projects: Project[] = [
  {
    slug: "tarteel",
    title: "Tarteel",
    tagline: "Apprendre le Coran en s'amusant",
    description:
      "Une application mobile gamifiée avec Nour, une loutre au turban doré, pour guider la mémorisation jour après jour. Le back-end v2 est une API NestJS accompagnée d'un microservice IA de transcription.",
    status: "En ligne",
    features: [
      "8 types d'exercices",
      "Révision espacée (SM-2)",
      "Évaluation du tajwid par IA",
      "iOS et Android",
    ],
    stacks: [
      {
        label: "Front-end",
        items: ["React Native", "Expo", "TypeScript", "Zustand", "Reanimated", "Firebase"],
      },
      {
        label: "Back-end (v2)",
        items: ["NestJS", "Prisma", "PostgreSQL", "Redis", "JWT", "Stripe", "Zod", "Docker", "Vitest"],
      },
      {
        label: "IA (ASR)",
        items: ["Python", "FastAPI", "faster-whisper"],
      },
    ],
    href: "https://tarteel.sn",
    featured: true,
  },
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
    stacks: [
      {
        items: [
          "Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "shadcn/ui",
          "Prisma 7", "PostgreSQL", "Neon", "NextAuth", "Cloudinary", "Vercel",
        ],
      },
    ],
    href: "https://kaaydiangu.vercel.app/",
    featured: true,
  },
  {
    slug: "portfolio",
    title: "Ce portfolio",
    tagline: "Un site rapide avec un robot 3D",
    description:
      "La scène 3D ne se charge que lorsqu'elle apparaît à l'écran, pour garder la page légère sur mobile.",
    status: "En ligne",
    features: ["Scène Spline chargée à la demande", "Responsive du téléphone au grand écran"],
    stacks: [{ items: ["Next.js 14", "Tailwind CSS", "Three.js", "Spline"] }],
  },
  {
    slug: "dark",
    title: "DARK",
    tagline: "Logiciel d'archivage électronique",
    description:
      "Un logiciel d'archivage électronique conçu en licence : authentification, classement des documents par catégories et interface web avec scène 3D.",
    status: "Terminé",
    features: [
      "Authentification et récupération de mot de passe",
      "Archivage par catégories",
      "Interface 3D avec Three.js",
      "Déploiement Vercel",
    ],
    stacks: [{ items: ["HTML5", "CSS3", "JavaScript", "Three.js", "Lucide", "Vercel"] }],
    href: "https://github.com/Medoune-ops/logiciel-d-archivage-lectronique-",
    ctaLabel: "Voir le dépôt",
  },
  {
    slug: "api-secur",
    title: "API sécurisée",
    tagline: "API REST pour un site e-commerce",
    description:
      "Une API Express sécurisée pour une boutique en ligne : comptes, rôles, validation des requêtes et documentation Swagger, avec un front e-commerce en HTML/CSS/JS.",
    status: "Terminé",
    features: [
      "Authentification JWT et rôles",
      "Mots de passe hachés avec bcrypt",
      "Documentation Swagger",
      "Front e-commerce HTML/CSS/JS",
    ],
    stacks: [
      {
        items: [
          "Express", "TypeScript", "TypeORM", "MongoDB", "JWT", "bcrypt",
          "class-validator", "Swagger", "Winston", "HTML5", "CSS3", "JavaScript",
        ],
      },
    ],
    href: "https://github.com/Medoune-ops/API_secur",
    ctaLabel: "Voir le dépôt",
  },
  {
    slug: "sunufilm",
    title: "Sunufilm",
    tagline: "StreamVibe — films et séries en streaming",
    description:
      "Un site de streaming qui présente les films, séries et tendances de la semaine grâce aux données de l'API TMDB.",
    status: "Terminé",
    features: [
      "Films populaires",
      "Séries populaires",
      "Tendances de la semaine",
      "Interface sombre responsive",
    ],
    stacks: [{ items: ["HTML5", "CSS3", "JavaScript", "TMDB API"] }],
    href: "https://github.com/Medoune-ops/Sunufilm",
    ctaLabel: "Voir le dépôt",
  },
  {
    slug: "e-commerce",
    title: "E-commerce",
    tagline: "Boutique de vêtements",
    description:
      "Un mini-site e-commerce pour une boutique de vêtements, réalisé en HTML, CSS et JavaScript.",
    status: "En développement",
    features: ["Page vitrine", "Section contact"],
    stacks: [{ items: ["HTML5", "CSS3", "JavaScript"] }],
  },
];

export type Skill = { name: string; icon?: SimpleIcon };
export type SkillGroup = { title: string; short: string; description: string; items: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Front-end",
    short: "Front-end",
    description:
      "Interfaces réactives et applications web ou mobiles, du prototype jusqu'à la mise en production.",
    items: [
      { name: "Next.js", icon: siNextdotjs },
      { name: "React", icon: siReact },
      { name: "TypeScript", icon: siTypescript },
      { name: "JavaScript", icon: siJavascript },
      { name: "HTML5", icon: siHtml5 },
      { name: "CSS3", icon: siCss },
      { name: "Tailwind CSS", icon: siTailwindcss },
      { name: "React Native", icon: siReact },
      { name: "Expo", icon: siExpo },
      { name: "shadcn/ui", icon: siShadcnui },
      { name: "Vite", icon: siVite },
      { name: "Zustand" },
    ],
  },
  {
    title: "3D et animation",
    short: "3D",
    description:
      "Scènes 3D, animations et visualisations de données pour donner de la profondeur aux interfaces.",
    items: [
      { name: "Three.js", icon: siThreedotjs },
      { name: "React Three Fiber" },
      { name: "Drei" },
      { name: "Spline" },
      { name: "GSAP", icon: siGreensock },
      { name: "Framer Motion", icon: siFramer },
      { name: "Lenis" },
      { name: "D3", icon: siD3 },
    ],
  },
  {
    title: "Back-end",
    short: "Back-end",
    description:
      "APIs robustes, authentification, paiements et intégration de services tiers.",
    items: [
      { name: "Node.js", icon: siNodedotjs },
      { name: "Express", icon: siExpress },
      { name: "NestJS", icon: siNestjs },
      { name: "Fastify", icon: siFastify },
      { name: "Python", icon: siPython },
      { name: "Django", icon: siDjango },
      { name: "FastAPI", icon: siFastapi },
      { name: "PHP", icon: siPhp },
      { name: "Laravel", icon: siLaravel },
      { name: "JWT", icon: siJsonwebtokens },
      { name: "Zod", icon: siZod },
      { name: "Stripe", icon: siStripe },
      { name: "Resend", icon: siResend },
      { name: "Cloudinary", icon: siCloudinary },
      { name: "API CRUD" },
      { name: "Authentification" },
    ],
  },
  {
    title: "Données",
    short: "Données",
    description:
      "Modélisation, requêtes et stockage relationnel ou NoSQL, du schéma à la production.",
    items: [
      { name: "PostgreSQL", icon: siPostgresql },
      { name: "Prisma", icon: siPrisma },
      { name: "MySQL", icon: siMysql },
      { name: "MongoDB", icon: siMongodb },
      { name: "SQLite", icon: siSqlite },
      { name: "TypeORM", icon: siTypeorm },
      { name: "Mongoose", icon: siMongoose },
      { name: "Redis", icon: siRedis },
      { name: "Supabase", icon: siSupabase },
      { name: "Neon", icon: siNeon },
      { name: "Firebase", icon: siFirebase },
    ],
  },
  {
    title: "Déploiement et DevOps",
    short: "DevOps",
    description:
      "Conteneurs, gestion de versions et mises en ligne automatisées pour livrer sereinement.",
    items: [
      { name: "Docker", icon: siDocker },
      { name: "Git", icon: siGit },
      { name: "GitHub", icon: siGithub },
      { name: "Vercel", icon: siVercel },
      { name: "Render", icon: siRender },
      { name: "Dokploy" },
      { name: "WAMP" },
    ],
  },
  {
    title: "IA",
    short: "IA",
    description:
      "Transcription audio et intégration de modèles d'intelligence artificielle dans les produits.",
    items: [
      { name: "Whisper API" },
      { name: "faster-whisper" },
      { name: "CTranslate2" },
    ],
  },
  {
    title: "Tests et outils",
    short: "Outils",
    description:
      "Qualité du code, tests automatisés, documentation d'API et gestion de contenu.",
    items: [
      { name: "Vitest", icon: siVitest },
      { name: "Jest", icon: siJest },
      { name: "ESLint", icon: siEslint },
      { name: "oxlint", icon: siOxc },
      { name: "Husky" },
      { name: "Postman", icon: siPostman },
      { name: "WordPress", icon: siWordpress },
    ],
  },
  {
    title: "Design",
    short: "Design",
    description:
      "Conception d'interfaces, prototypage et communication digitale pour des produits clairs et cohérents.",
    items: [
      { name: "Figma", icon: siFigma },
      { name: "Canva" },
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
