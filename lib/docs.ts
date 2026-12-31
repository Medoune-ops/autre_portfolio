// Documentation officielle pour chaque technologie citée sur le site.
export const DOCS: Record<string, string> = {
  // Front-end
  "Next.js": "https://nextjs.org/docs",
  "Next.js 14": "https://nextjs.org/docs",
  React: "https://react.dev/",
  "React Native": "https://reactnative.dev/docs/getting-started",
  TypeScript: "https://www.typescriptlang.org/docs/",
  JavaScript: "https://developer.mozilla.org/fr/docs/Web/JavaScript",
  HTML5: "https://developer.mozilla.org/fr/docs/Web/HTML",
  CSS3: "https://developer.mozilla.org/fr/docs/Web/CSS",
  "Tailwind CSS": "https://tailwindcss.com/docs",
  "shadcn/ui": "https://ui.shadcn.com/docs",
  Expo: "https://docs.expo.dev/",
  Vite: "https://vite.dev/guide/",
  Zustand: "https://zustand.docs.pmnd.rs/",
  Reanimated: "https://docs.swmansion.com/react-native-reanimated/",
  Firebase: "https://firebase.google.com/docs",
  "React Router": "https://reactrouter.com/",

  // 3D et animation
  "Three.js": "https://threejs.org/docs/",
  "React Three Fiber": "https://r3f.docs.pmnd.rs/getting-started/introduction",
  Drei: "https://drei.docs.pmnd.rs/",
  Spline: "https://docs.spline.design/",
  GSAP: "https://gsap.com/docs/v3/",
  "Framer Motion": "https://motion.dev/docs/react",
  Lenis: "https://lenis.darkroom.engineering/",
  D3: "https://d3js.org/",

  // Back-end
  "Node.js": "https://nodejs.org/docs/latest/api/",
  Express: "https://expressjs.com/",
  NestJS: "https://docs.nestjs.com/",
  Fastify: "https://fastify.dev/docs/latest/",
  Python: "https://docs.python.org/3/",
  Django: "https://docs.djangoproject.com/",
  FastAPI: "https://fastapi.tiangolo.com/",
  PHP: "https://www.php.net/docs.php",
  Laravel: "https://laravel.com/docs",
  JWT: "https://jwt.io/introduction",
  NextAuth: "https://next-auth.js.org/",
  Zod: "https://zod.dev/",
  "class-validator": "https://github.com/typestack/class-validator",
  Stripe: "https://docs.stripe.com/",
  Resend: "https://resend.com/docs",
  Cloudinary: "https://cloudinary.com/documentation",
  bcrypt: "https://github.com/kelektiv/node.bcrypt.js",
  Swagger: "https://swagger.io/docs/",
  Winston: "https://github.com/winstonjs/winston",
  "Whisper API": "https://platform.openai.com/docs/guides/speech-to-text",
  "faster-whisper": "https://github.com/SYSTRAN/faster-whisper",
  CTranslate2: "https://opennmt.net/CTranslate2/",
  RevenueCat: "https://www.revenuecat.com/docs",

  // Données
  PostgreSQL: "https://www.postgresql.org/docs/",
  Prisma: "https://www.prisma.io/docs",
  MySQL: "https://dev.mysql.com/doc/",
  MongoDB: "https://www.mongodb.com/docs/",
  SQLite: "https://www.sqlite.org/docs.html",
  TypeORM: "https://typeorm.io/",
  Mongoose: "https://mongoosejs.com/docs/",
  Redis: "https://redis.io/docs/latest/",
  Supabase: "https://supabase.com/docs",
  Neon: "https://neon.tech/docs",
  TMDB: "https://developer.themoviedb.org/docs/getting-started",
  "TMDB API": "https://developer.themoviedb.org/docs/getting-started",

  // Déploiement et DevOps
  Docker: "https://docs.docker.com/",
  Git: "https://git-scm.com/doc",
  GitHub: "https://docs.github.com/",
  Vercel: "https://vercel.com/docs",
  Render: "https://render.com/docs",
  Dokploy: "https://docs.dokploy.com/docs",
  WAMP: "https://wampserver.aviatechno.net/?lang=fr",
  WordPress: "https://wordpress.org/documentation/",

  // Outils
  Figma: "https://help.figma.com/",
  Canva: "https://www.canva.com/help/",
  Postman: "https://learning.postman.com/docs/introduction/overview/",
  Vitest: "https://vitest.dev/guide/",
  Jest: "https://jestjs.io/docs/getting-started",
  ESLint: "https://eslint.org/docs/latest/",
  oxlint: "https://oxc.rs/docs/guide/usage/linter.html",
  Husky: "https://typicode.github.io/husky/",
  Lucide: "https://lucide.dev/guide/",
};

/** Renvoie l'URL de la doc d'une techno (en tolérant un suffixe de version, ex. « Next.js 14 »). */
export function docsUrl(name: string): string | undefined {
  return DOCS[name] ?? DOCS[name.replace(/\s+v?\d+(\.\d+)*$/, "")];
}
