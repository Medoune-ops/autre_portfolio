import { SectionHeading } from "@/components/ui/SectionHeading";
import { docsUrl } from "@/lib/docs";
import { projects } from "@/lib/site";
import { ProjectsShowcase, type ShowcaseProject } from "./ProjectsShowcase";

export function Projects() {
  const data: ShowcaseProject[] = projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    tagline: p.tagline,
    description: p.description,
    status: p.status,
    features: p.features,
    stacks: p.stacks.map((group) => ({
      label: group.label,
      items: group.items.map((s) => ({ name: s, href: docsUrl(s) })),
    })),
    href: p.href,
    ctaLabel: p.ctaLabel,
    featured: p.featured,
    roles: p.roles,
  }));

  return (
    <section id="projets" className="scroll-mt-16 py-20 sm:scroll-mt-[76px] sm:py-28">
      <div className="mx-auto w-full max-w-[1304px] px-5 sm:px-8">
        <SectionHeading
          title="Projets"
          intro="Des produits en ligne et des projets complets, du design à la mise en ligne."
        />
      </div>
      <ProjectsShowcase projects={data} />
    </section>
  );
}
