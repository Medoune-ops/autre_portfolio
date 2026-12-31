import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillsStepper, type SkillStep } from "@/components/sections/SkillsStepper";
import { docsUrl } from "@/lib/docs";
import { skillGroups } from "@/lib/site";

export function Skills() {
  const steps: SkillStep[] = skillGroups.map((g) => ({
    title: g.title,
    short: g.short,
    description: g.description,
    items: g.items.map((s) => ({
      name: s.name,
      href: docsUrl(s.name),
      icon: s.icon ? { path: s.icon.path, hex: s.icon.hex } : null,
    })),
  }));

  return (
    <section id="competences" className="scroll-mt-16 py-20 sm:scroll-mt-[76px] sm:py-28">
      <div className="mx-auto w-full max-w-[1304px] px-5 sm:px-8">
        <SectionHeading
          title="Compétences"
          intro="De l'interface à la base de données, jusqu'à l'IA : explorez mes stacks domaine par domaine, étape par étape."
        />
        <SkillsStepper steps={steps} />
      </div>
    </section>
  );
}
