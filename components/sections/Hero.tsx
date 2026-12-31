import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CvMenu } from "@/components/ui/CvMenu";
import { RobotStage } from "./RobotStage";

// Remplace ce composant par ton Hero actuel si tu veux le garder tel quel.
export function Hero() {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px]"
    >
      <div className="mx-auto grid w-full max-w-[1304px] items-center gap-6 px-5 pb-12 pt-28 sm:px-8 sm:pt-32 lg:min-h-[100svh] lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:pb-16 lg:pt-24">
        <div>
          <h1 className="text-[clamp(3.5rem,13vw,9rem)] font-extrabold leading-[0.95] tracking-tighter text-ink">
            Medoune
          </h1>
          <p className="mt-4 text-[clamp(1.75rem,5vw,3rem)] font-bold leading-tight tracking-tight text-ink">
            Web Designer &amp; Developer
          </p>
          <p className="mt-6 text-base font-medium text-ink sm:text-lg">
            Génie Informatique · Full-Stack Development · UI/UX Design
          </p>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Développeur &amp; Designer. Maîtrise full-stack, design UI/UX et communication digitale. Autonome,
            rigoureux et orienté impact sur des projets tech ambitieux.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Button variant="primary" href="#projets">
              Voir les projets <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button variant="secondary" href="#contact">
              Me contacter
            </Button>
            <CvMenu variant="hero" />
          </div>
        </div>

        <RobotStage className="h-[380px] w-full sm:h-[500px] lg:h-[min(760px,85svh)]" />
      </div>
    </section>
  );
}
