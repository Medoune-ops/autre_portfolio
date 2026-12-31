export const navItems = [
  { id: "accueil", label: "Accueil" },
  { id: "projets", label: "Projets" },
  { id: "competences", label: "Compétences" },
  { id: "formation", label: "Formation" },
  { id: "contact", label: "Contact" },
] as const;

// Dépose tes PDF dans /public/cv/
export const cvLinks = [
  { lang: "FR", label: "Français", href: "/cv/cv-fr.pdf" },
  { lang: "EN", label: "English", href: "/cv/cv-en.pdf" },
] as const;
