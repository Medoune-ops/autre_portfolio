"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";

export type ShowcaseStackItem = { name: string; href?: string };
export type ShowcaseStackGroup = { label?: string; items: ShowcaseStackItem[] };

export type ShowcaseProject = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  status: "En ligne" | "En développement" | "Terminé";
  features: string[];
  stacks: ShowcaseStackGroup[];
  href?: string;
  ctaLabel?: string;
  featured?: boolean;
  roles?: string[];
};

function Status({ status }: { status: ShowcaseProject["status"] }) {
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

function StackChips({ items, dark = false }: { items: ShowcaseStackItem[]; dark?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {items.map((s) => {
        const base = "inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-sm font-medium transition-colors";
        const tone = dark
          ? "bg-white/10 text-white hover:bg-amber hover:text-ink"
          : "bg-paper text-ink hover:bg-brand hover:text-white";
        const plain = dark ? "bg-white/10 text-white" : "bg-paper text-ink";
        return (
          <li key={s.name}>
            {s.href ? (
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                title={`Documentation ${s.name}`}
                className={`${base} ${tone}`}
              >
                {s.name}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : (
              <span className={`rounded-md px-2.5 py-1 text-sm font-medium ${plain}`}>{s.name}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function ProjectMeta({ p, index }: { p: ShowcaseProject; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-brand">
        <span className="grid h-7 min-w-7 place-items-center rounded-lg border-2 border-ink bg-paper px-1.5 text-[11px] font-extrabold tracking-normal text-ink">
          {number}
        </span>
        {p.featured ? "Projet principal" : "Projet"}
      </p>
      <Status status={p.status} />
    </div>
  );
}

function Roles({ roles }: { roles: string[] }) {
  return (
    <div className="mt-5">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Un espace par rôle</p>
      <ul className="mt-2.5 flex flex-wrap gap-2">
        {roles.map((r) => (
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
  );
}

function ProjectSlide({ p, index }: { p: ShowcaseProject; index: number }) {
  return (
    <article className="animate-project-in grid gap-7 rounded-2xl border-2 border-ink bg-white p-7 shadow-card xl:grid-cols-[1.08fr_0.92fr] xl:gap-9 xl:p-8">
      <div className="flex flex-col">
        <ProjectMeta p={p} index={index} />
        <h3 className="mt-3 text-4xl font-extrabold tracking-tight text-ink">{p.title}</h3>
        <p className="mt-1.5 text-lg font-semibold text-brand">{p.tagline}</p>
        <p className="mt-4 max-w-prose leading-relaxed text-muted">{p.description}</p>

        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {p.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-[15px] text-ink">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>

        {p.roles ? <Roles roles={p.roles} /> : null}

        {p.href ? (
          <div className="mt-auto pt-6">
            <Button variant="primary" href={p.href} className="w-full sm:w-auto">
              {p.ctaLabel ?? "Ouvrir le site"} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        ) : null}
      </div>

      <div className="rounded-xl border-2 border-ink bg-ink p-5 text-white sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-lg font-bold">Stack technique</h4>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/45">Liens vers la doc</p>
        </div>
        <div className="mt-4 grid gap-4">
          {p.stacks.map((group) => (
            <div key={group.label ?? "stack"}>
              {group.label ? (
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-white/55">{group.label}</p>
              ) : null}
              <StackChips items={group.items} dark />
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ p, index }: { p: ShowcaseProject; index: number }) {
  return (
    <article className="flex flex-col rounded-2xl border-2 border-ink bg-white p-6 shadow-card sm:p-8">
      <ProjectMeta p={p} index={index} />
      <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{p.title}</h3>
      <p className="mt-1.5 text-lg font-semibold text-brand">{p.tagline}</p>
      <p className="mt-4 max-w-prose leading-relaxed text-muted">{p.description}</p>

      <ul className="mt-5 grid gap-2.5">
        {p.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-[15px] text-ink">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>

      {p.roles ? <Roles roles={p.roles} /> : null}

      <div className="mt-auto pt-6">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Stack</p>
        <div className="mt-2.5 grid gap-3">
          {p.stacks.map((group) => (
            <div key={group.label ?? "stack"}>
              {group.label ? (
                <p className="mb-1.5 text-xs font-semibold text-muted">{group.label}</p>
              ) : null}
              <StackChips items={group.items} />
            </div>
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
    </article>
  );
}

export function ProjectsShowcase({ projects }: { projects: ShowcaseProject[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const total = projects.length;

  useEffect(() => {
    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      if (!window.matchMedia("(min-width: 1024px)").matches) return;
      const header = document.querySelector("header");
      const offset = header ? header.getBoundingClientRect().height : 76;
      const rect = el.getBoundingClientRect();
      const stickyHeight = window.innerHeight - offset;
      const distance = rect.height - stickyHeight;
      if (distance <= 0) {
        setActive(0);
        return;
      }
      const progress = Math.min(0.9999, Math.max(0, (offset - rect.top) / distance));
      setActive(Math.min(total - 1, Math.floor(progress * total)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [total]);

  const goTo = (index: number) => {
    const el = containerRef.current;
    if (!el) return;
    const header = document.querySelector("header");
    const offset = header ? header.getBoundingClientRect().height : 76;
    const rect = el.getBoundingClientRect();
    const stickyHeight = window.innerHeight - offset;
    const distance = rect.height - stickyHeight;
    if (distance <= 0) return;
    const top =
      window.scrollY + rect.top - offset + ((index + 0.5) / total) * distance;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const current = projects[active];

  return (
    <>
      {/* Desktop : un projet à la fois, piloté par le scroll */}
      <div
        ref={containerRef}
        className="relative mt-4 hidden lg:block"
        style={{ height: `${total * 100}vh` }}
      >
        <div className="sticky top-[76px] flex h-[calc(100svh-76px)] flex-col justify-center py-4">
          <div className="mx-auto w-full max-w-[1304px] px-8">
            <div key={current.slug}>
              <ProjectSlide p={current} index={active} />
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2" aria-label="Choisir un projet">
                {projects.map((p, i) => (
                  <button
                    key={p.slug}
                    type="button"
                    aria-current={i === active ? "true" : undefined}
                    aria-label={`Projet ${i + 1} : ${p.title}`}
                    title={p.title}
                    onClick={() => goTo(i)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      i === active ? "w-10 bg-brand" : "w-2.5 bg-line hover:bg-brand/50"
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm font-semibold tabular-nums text-muted">
                {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                <span className="ml-2 font-normal text-muted/70">· faire défiler</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile et tablette : cartes empilées */}
      <div className="mx-auto mt-10 grid w-full max-w-[1304px] gap-6 px-5 sm:mt-12 sm:gap-8 sm:px-8 lg:hidden">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} p={p} index={i} />
        ))}
      </div>
    </>
  );
}
