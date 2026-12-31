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
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-2.5 py-0.5 text-xs font-semibold text-ink sm:gap-2 sm:px-3 sm:py-1 sm:text-sm">
      <span
        className={`h-1.5 w-1.5 shrink-0 rounded-full sm:h-2 sm:w-2 ${live ? "bg-emerald-500" : done ? "bg-brand" : "bg-amber"}`}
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

function MobileStackChips({ items }: { items: ShowcaseStackItem[] }) {
  return (
    <div className="-mx-1 overflow-x-auto overscroll-x-contain px-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <ul className="flex w-max gap-1.5" aria-label="Technologies">
        {items.map((s) => {
          const cls =
            "inline-flex shrink-0 items-center gap-1 rounded-md bg-paper px-2 py-1 text-xs font-medium text-ink transition-colors";
          return (
            <li key={s.name}>
              {s.href ? (
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Documentation ${s.name}`}
                  className={`${cls} hover:bg-brand hover:text-white`}
                >
                  {s.name}
                  <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                </a>
              ) : (
                <span className={cls}>{s.name}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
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

function MobileMeta({ p, index }: { p: ShowcaseProject; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  return (
    <div className="flex items-center justify-between gap-2">
      <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
        <span className="grid h-6 min-w-6 place-items-center rounded-md border-2 border-ink bg-paper px-1 text-[10px] font-extrabold tracking-normal text-ink">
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
    <article className="hidden gap-7 rounded-2xl border-2 border-ink bg-white p-7 shadow-card lg:grid xl:grid-cols-[1.08fr_0.92fr] xl:gap-9 xl:p-8">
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

function ProjectMobileSlide({ p, index }: { p: ShowcaseProject; index: number }) {
  const hasLongStack = p.stacks.some((group) => group.items.length > 4);
  return (
    <article className="flex flex-col rounded-2xl border-2 border-ink bg-white p-4 shadow-card lg:hidden">
      <MobileMeta p={p} index={index} />
      <h3 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-ink">{p.title}</h3>
      <p className="mt-0.5 text-sm font-semibold text-brand">{p.tagline}</p>
      <p className="mt-2 line-clamp-4 text-[13px] leading-snug text-muted">{p.description}</p>

      <ul className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1">
        {p.features.map((f) => (
          <li key={f} className="flex items-start gap-1.5 text-xs font-medium leading-snug text-ink">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      {p.roles ? (
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Rôles</span>
          {p.roles.map((r) => (
            <span
              key={r}
              className="inline-flex items-center gap-1 rounded border border-line bg-paper px-1.5 py-0.5 text-[11px] font-medium leading-tight text-ink"
            >
              <span className="h-1 w-1 rounded-sm bg-brand" aria-hidden="true" />
              {r}
            </span>
          ))}
        </div>
      ) : null}

      <div className="mt-auto pt-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">Stack</p>
          {hasLongStack ? (
            <p className="text-[10px] font-medium text-muted/70">Glisse pour voir la doc →</p>
          ) : null}
        </div>
        <div className="mt-1.5 space-y-2">
          {p.stacks.map((group) => (
            <div key={group.label ?? "stack"}>
              {group.label ? (
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-muted">{group.label}</p>
              ) : null}
              <MobileStackChips items={group.items} />
            </div>
          ))}
        </div>
        {p.href ? (
          <div className="mt-3">
            <Button variant="primary" href={p.href} className="min-h-10 w-full px-4 py-2 text-sm">
              {p.ctaLabel ?? "Ouvrir le site"} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>
        ) : null}
      </div>
    </article>
  );
}

const HOLD = 0.7;

export function ProjectsShowcase({ projects }: { projects: ShowcaseProject[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const rafRef = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const total = projects.length;

  useEffect(() => {
    const apply = () => {
      const el = containerRef.current;
      if (!el) return;

      const header = document.querySelector("header");
      const offset = header ? header.getBoundingClientRect().height : 76;
      const rect = el.getBoundingClientRect();
      const stickyHeight = window.innerHeight - offset;
      const distance = rect.height - stickyHeight;
      if (distance <= 0) return;

      const progress = Math.min(1, Math.max(0, (offset - rect.top) / distance));
      const stepPos = progress * total;
      let index = Math.floor(stepPos);
      let k = 0;

      if (index >= total - 1) {
        index = total - 1;
      } else {
        const local = stepPos - index;
        k = local <= HOLD ? 0 : Math.min(1, (local - HOLD) / (1 - HOLD));
      }

      cardRefs.current.forEach((node, i) => {
        if (!node) return;
        let opacity = 0;
        let x = 0;
        let scale = 1;
        let z = 1;
        let pe = "none";

        if (index === total - 1) {
          if (i === index) {
            opacity = 1;
            z = 3;
            pe = "auto";
          }
        } else if (i === index) {
          opacity = 1 - k;
          x = -k * 10;
          scale = 1 - 0.04 * k;
          z = 2;
          pe = k < 0.5 ? "auto" : "none";
        } else if (i === index + 1) {
          opacity = k;
          x = (1 - k) * 10;
          scale = 0.96 + 0.04 * k;
          z = 3;
          pe = k >= 0.5 ? "auto" : "none";
        }

        node.style.opacity = String(opacity);
        node.style.transform = `translate3d(${x}%, 0, 0) scale(${scale})`;
        node.style.zIndex = String(z);
        node.style.pointerEvents = pe;
        node.style.visibility = opacity > 0.001 ? "visible" : "hidden";
      });

      const displayActive = k >= 0.5 ? Math.min(total - 1, index + 1) : index;
      setActive((prev) => (prev === displayActive ? prev : displayActive));
    };

    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        apply();
      });
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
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
    const target = (index + 0.2) / total;
    const top = window.scrollY + rect.top - offset + target * distance;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div
      ref={containerRef}
      className="relative mt-3 sm:mt-4"
      style={{ height: `${total * 100}vh` }}
    >
      <div className="sticky top-16 flex h-[calc(100svh-64px)] flex-col justify-center py-3 sm:top-[76px] sm:h-[calc(100svh-76px)] sm:py-4">
        <div className="mx-auto w-full max-w-[1304px] px-5 sm:px-8">
          <div className="relative grid items-center">
            {projects.map((p, i) => (
              <div
                key={p.slug}
                ref={(node) => {
                  cardRefs.current[i] = node;
                }}
                aria-hidden={i !== active}
                className={`col-start-1 row-start-1 transition-[opacity,transform,visibility] duration-300 ease-out will-change-transform ${
                  i === active ? "" : "invisible opacity-0 pointer-events-none"
                }`}
              >
                <ProjectSlide p={p} index={i} />
                <ProjectMobileSlide p={p} index={i} />
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between gap-4 sm:mt-6">
            <div className="flex items-center gap-1" aria-label="Choisir un projet">
              {projects.map((p, i) => (
                <button
                  key={p.slug}
                  type="button"
                  aria-current={i === active ? "true" : undefined}
                  aria-label={`Projet ${i + 1} : ${p.title}`}
                  title={p.title}
                  onClick={() => goTo(i)}
                  className="group flex h-6 items-center px-0.5"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 sm:h-2.5 ${
                      i === active ? "w-7 bg-brand sm:w-10" : "w-2 bg-line group-hover:bg-brand/50 sm:w-2.5"
                    }`}
                  />
                </button>
              ))}
            </div>
            <p className="text-xs font-semibold tabular-nums text-muted sm:text-sm">
              {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              <span className="ml-2 font-normal text-muted/70">· faire défiler</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
