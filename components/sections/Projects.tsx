import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { docsUrl } from "@/lib/docs";
import { projects, type Project, type StackGroup } from "@/lib/site";

function Status({ status }: { status: Project["status"] }) {
  const live = status === "En ligne";
  const done = status === "Terminé";
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1 text-sm font-semibold text-ink">
      <span
        className={`h-2 w-2 rounded-full ${live ? "bg-emerald-500" : done ? "bg-brand" : "bg-amber"}`}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}

function StackChips({ group }: { group: StackGroup }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={group.label ?? "Technologies"}>
      {group.items.map((s) => {
        const href = docsUrl(s);
        return (
          <li key={s}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                title={`Documentation ${s}`}
                className="inline-flex items-center gap-1 rounded-md bg-paper px-2.5 py-1 text-sm font-medium text-ink transition-colors hover:bg-brand hover:text-white"
              >
                {s}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : (
              <span className="rounded-md bg-paper px-2.5 py-1 text-sm font-medium text-ink">{s}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const showStacksOnRight = Boolean(p.featured && !p.roles);
  return (
    <article
      className={`rounded-2xl border-2 border-ink bg-white p-6 shadow-card sm:p-8 ${
        p.featured ? "lg:col-span-2 lg:grid lg:grid-cols-[1.25fr_0.75fr] lg:gap-10" : "flex flex-col"
      }`}
    >
      <div className="flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{p.title}</h3>
          <Status status={p.status} />
        </div>
        <p className="mt-2 text-lg font-semibold text-brand">{p.tagline}</p>
        <p className="mt-4 max-w-prose leading-relaxed text-muted">{p.description}</p>

        <ul className={`mt-6 grid gap-2.5 ${p.featured ? "sm:grid-cols-2" : ""}`}>
          {p.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-[15px] text-ink">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>

        {!showStacksOnRight ? (
          <div className="mt-6 grid gap-3">
            {p.stacks.map((group) => (
              <StackChips key={group.label ?? "stack"} group={group} />
            ))}
          </div>
        ) : null}

        {p.href ? (
          <div className="mt-8">
            <Button variant="primary" href={p.href} className="w-full sm:w-auto">
              {p.ctaLabel ?? "Ouvrir le site"} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        ) : null}
      </div>

      {p.roles ? (
        <div className="mt-8 rounded-xl border border-line bg-paper p-5 lg:mt-0">
          <h4 className="font-bold text-ink">Un espace par rôle</h4>
          <ul className="mt-4 grid gap-2.5">
            {p.roles.map((r) => (
              <li
                key={r}
                className="flex min-h-11 items-center gap-3 rounded-lg border border-line bg-white px-4 text-[15px] font-medium text-ink"
              >
                <span className="h-2 w-2 rounded-sm bg-brand" aria-hidden="true" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      ) : showStacksOnRight ? (
        <div className="mt-8 rounded-xl border border-line bg-paper p-5 lg:mt-0">
          <h4 className="font-bold text-ink">Stack technique</h4>
          <div className="mt-4 grid gap-4">
            {p.stacks.map((group) => (
              <div key={group.label ?? "stack"}>
                {group.label ? (
                  <p className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">{group.label}</p>
                ) : null}
                <StackChips group={group} />
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </article>
  );
}

export function Projects() {
  return (
    <section id="projets" className="scroll-mt-16 py-20 sm:scroll-mt-[76px] sm:py-28">
      <div className="mx-auto w-full max-w-[1304px] px-5 sm:px-8">
        <SectionHeading
          title="Projets"
          intro="Des produits en ligne et des projets complets, du design à la mise en ligne."
        />
        <div className="mt-12 grid gap-8 sm:mt-14 lg:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
