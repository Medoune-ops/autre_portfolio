import { SectionHeading } from "@/components/ui/SectionHeading";
import { steps } from "@/lib/site";
import { FormationBooks } from "./FormationBooks";

export function Education() {
  return (
    <section id="formation" className="scroll-mt-16 py-20 sm:scroll-mt-[76px] sm:py-28">
      <div className="mx-auto w-full max-w-[1304px] px-5 sm:px-8">
        <SectionHeading title="Formation" intro="Études en informatique, stage et lancement de Tarteel." />

        <div className="relative mt-12 h-[65vh] min-h-[520px] overflow-hidden rounded-2xl border-2 border-ink bg-white shadow-card sm:mt-14 sm:min-h-[620px] lg:h-[78vh]">
          <FormationBooks />
        </div>

        <ol className="relative mt-16 ml-2 max-w-3xl border-l-2 border-ink sm:mt-20">
          {steps.map((s) => (
            <li key={s.title} className="relative pb-10 pl-8 last:pb-0 sm:pl-10">
              <span
                className={`absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-ink ${
                  s.current ? "bg-amber" : "bg-white"
                }`}
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1 md:flex-row md:gap-8">
                <p className="shrink-0 font-bold text-brand md:w-36">{s.period}</p>
                <div>
                  <h3 className="text-lg font-bold leading-snug text-ink sm:text-xl">{s.title}</h3>
                  <p className="mt-1 text-muted">{s.place}</p>
                  {s.detail ? <p className="mt-2 max-w-prose leading-relaxed text-muted">{s.detail}</p> : null}
                  {s.current && s.period.startsWith("Depuis") ? (
                    <span className="mt-3 inline-block rounded-full bg-amber/20 px-3 py-1 text-sm font-semibold text-ink">
                      En cours
                    </span>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
