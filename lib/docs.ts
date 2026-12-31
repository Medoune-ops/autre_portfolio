// Documentation officielle pour chaque technologie citée sur le site.
export const DOCS: Record<string, string> = {
  "Next.js": "https://nextjs.org/docs",
  "Next.js 14": "https://nextjs.org/docs",
  React: "https://react.dev/",
  "React Native": "https://reactnative.dev/docs/getting-started",
  TypeScript: "https://www.typescriptlang.org/docs/",
  "Tailwind CSS": "https://tailwindcss.com/docs",
  Expo: "https://docs.expo.dev/",
  "Node.js": "https://nodejs.org/docs/latest/api/",
  Express: "https://expressjs.com/",
  NestJS: "https://docs.nestjs.com/",
  PostgreSQL: "https://www.postgresql.org/docs/",
  Prisma: "https://www.prisma.io/docs",
  Supabase: "https://supabase.com/docs",
  Vercel: "https://vercel.com/docs",
  Render: "https://render.com/docs",
  Git: "https://git-scm.com/doc",
  Figma: "https://help.figma.com/",
  "Three.js": "https://threejs.org/docs/",
  Spline: "https://docs.spline.design/",
  NextAuth: "https://next-auth.js.org/",
  Neon: "https://neon.tech/docs",
  "Whisper API": "https://platform.openai.com/docs/guides/speech-to-text",
  RevenueCat: "https://www.revenuecat.com/docs",
};

/** Renvoie l'URL de la doc d'une techno (en tolérant un suffixe de version, ex. « Next.js 14 »). */
export function docsUrl(name: string): string | undefined {
  return DOCS[name] ?? DOCS[name.replace(/\s+v?\d+(\.\d+)*$/, "")];
}
