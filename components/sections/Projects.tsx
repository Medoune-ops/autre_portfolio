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

function StackChips({ group, dark = false }: { group: StackGroup; dark?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={group.label ?? "Technologies"}>
      {group.items.map((s) => {
        const href = docsUrl(s);
        const base = "inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-sm font-medium transition-colors";
        const tone = dark
          ? "bg-white/10 text-white hover:bg-amber hover:text-ink"
          : "bg-paper text-ink hover:bg-brand hover:text-white";
        const plain = dark ? "bg-white/10 text-white" : "bg-paper text-ink";
        return (
          <li key={s}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                title={`Documentation ${s}`}
                className={`${base} ${tone}`}
              >
                {s}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : (
              <span className={`rounded-md px-2.5 py-1 text-sm font-medium ${plain}`}>{s}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const featured = Boolean(p.featured);
  const showStacksOnRight = Boolean(featured && !p.roles);
  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      className={`group flex h-full flex-col rounded-2xl border-2 border-ink bg-white p-6 shadow-card transition-transform duration-200 hover:-translate-y-1 sm:p-8 ${
        featured ? "lg:col-span-2 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:gap-10" : ""
      }`}
    >
      <div className="flex h-full flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-brand">
            <span className="grid h-7 min-w-7 place-items-center rounded-lg border-2 border-ink bg-paper px-1.5 text-[11px] font-extrabold tracking-normal text-ink">
              {number}
            </span>
            {featured ? "Projet principal" : "Projet"}
          </p>
          <Status status={p.status} />
        </div>

        <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{p.title}</h3>
        <p className="mt-1.5 text-lg font-semibold text-brand">{p.tagline}</p>
        <p className="mt-4 max-w-prose leading-relaxed text-muted">{p.description}</p>

        <ul className={`mt-5 grid gap-2.5 ${featured ? "sm:grid-cols-2" : ""}`}>
          {p.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-[15px] text-ink">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>

        {p.roles ? (
          <div className="mt-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Un espace par rôle</p>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {p.roles.map((r) => (
                <li
                  key={r}
                  className="inline-flex items-center gap-1.5 rounded-md border border-line bg-paper px-2.5 py-1 text-sm font-medium text-ink"
                >
                  <span className="h-1.5 w-1.5 rounded-sm bg-brand" aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {!showStacksOnRight ? (
          <div className="mt-auto pt-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Stack</p>
            <div className="mt-2.5 grid gap-3">
              {p.stacks.map((group) => (
                <StackChips key={group.label ?? "stack"} group={group} />
              ))}
            </div>
            {p.href ? (
              <div className="mt-6">
                <Button variant="primary" href={p.href} className="w-full sm:w-auto">
                  {p.ctaLabel ?? "Ouvrir le site"} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            ) : null}
          </div>
        ) : p.href ? (
          <div className="mt-auto pt-6">
            <Button variant="primary" href={p.href} className="w-full sm:w-auto">
              {p.ctaLabel ?? "Ouvrir le site"} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        ) : null}
      </div>

      {showStacksOnRight ? (
        <div className="mt-8 rounded-xl border-2 border-ink bg-ink p-5 text-white lg:mt-0">
          <h4 className="text-lg font-bold">Stack technique</h4>
          <div className="mt-4 grid gap-4">
            {p.stacks.map((group) => (
              <div key={group.label ?? "stack"}>
                {group.label ? (
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-white/55">{group.label}</p>
                ) : null}
                <StackChips group={group} dark />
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
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
