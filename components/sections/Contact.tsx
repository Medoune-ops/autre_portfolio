import { Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { contact } from "@/lib/site";

export function Contact() {
  const links = [
    { label: "WhatsApp", href: contact.whatsapp },
    { label: "LinkedIn", href: contact.linkedin },
    { label: "GitHub", href: contact.github },
  ].filter((l) => l.href);

  return (
    <section id="contact" className="scroll-mt-16 py-20 sm:scroll-mt-[76px] sm:py-28">
      <div className="mx-auto w-full max-w-[1304px] px-5 sm:px-8">
        <div className="rounded-3xl bg-ink px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
          <h2 className="max-w-2xl text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Un projet en tête ? <span className="whitespace-nowrap">Parlons-en.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Site web, application mobile ou plateforme sur mesure : écris-moi quelques lignes sur ton besoin.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            {contact.email ? (
              <Button variant="accent" href={`mailto:${contact.email}`}>
                <Mail className="h-4 w-4" aria-hidden="true" />
                {contact.email}
              </Button>
            ) : null}
            {links.map((l) => (
              <Button key={l.label} variant="secondary" href={l.href}>
                {l.label}
              </Button>
            ))}
          </div>

          <p className="mt-10 flex items-center gap-2 text-slate-300">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {contact.city}
          </p>
        </div>
      </div>
    </section>
  );
}
