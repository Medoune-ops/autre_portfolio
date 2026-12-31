import { SectionHeading } from "@/components/ui/SectionHeading";
import { FormationBooks } from "./FormationBooks";

export function Education() {
  return (
    <section id="formation" className="scroll-mt-16 py-20 sm:scroll-mt-[76px] sm:py-28">
      <div className="mx-auto w-full max-w-[1304px] px-5 sm:px-8">
        <SectionHeading title="Formation" intro="Études en informatique, stage et lancement de Tarteel." />

        <div className="relative mt-12 h-[65vh] min-h-[520px] overflow-hidden rounded-2xl border-2 border-ink bg-white shadow-card sm:mt-14 sm:min-h-[620px] lg:h-[78vh]">
          <FormationBooks />
        </div>
      </div>
    </section>
  );
}
