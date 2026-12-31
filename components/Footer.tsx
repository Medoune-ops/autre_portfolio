import { contact } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto flex w-full max-w-[1304px] flex-col gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} Medoune. Conçu et développé à {contact.city.split(",")[0]}.</p>
        <a href="#accueil" className="min-h-11 content-center font-semibold text-ink hover:text-brand">
          Retour en haut
        </a>
      </div>
    </footer>
  );
}
