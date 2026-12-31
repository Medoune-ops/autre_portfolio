import { BrandIcon } from "@/components/ui/BrandIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups } from "@/lib/site";

export function Skills() {
  return (
    <section id="competences" className="scroll-mt-16 py-20 sm:scroll-mt-[76px] sm:py-28">
      <div className="mx-auto w-full max-w-[1304px] px-5 sm:px-8">
        <SectionHeading
          title="Compétences"
          intro="De l'interface à la base de données : tout ce qu'il faut pour sortir un produit seul."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border-2 border-ink bg-line shadow-card sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((g) => (
            <div key={g.title} className="bg-white p-6 sm:p-7">
              <h3 className="text-lg font-bold text-ink">{g.title}</h3>
              <ul className="mt-5 grid gap-1">
                {g.items.map((s) => (
                  <li key={s.name} className="flex min-h-10 items-center gap-3 text-[15px] font-medium text-ink">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                      {s.icon ? (
                        <BrandIcon icon={s.icon} className="h-5 w-5" />
                      ) : (
                        <span className="h-2 w-2 rounded-sm bg-amber" aria-hidden="true" />
                      )}
                    </span>
                    {s.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
