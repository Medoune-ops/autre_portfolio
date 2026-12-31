"use client";

import { useEffect, useMemo, useRef, useState, type TouchEvent } from "react";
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

type StackPage = { label?: string; items: ShowcaseStackItem[] };

const MAX_ITEMS_PER_PAGE = 6;

function buildStackPages(stacks: ShowcaseStackGroup[]): StackPage[] {
  const pages: StackPage[] = [];
  for (const group of stacks) {
    if (group.items.length === 0) continue;
    const pageCount = Math.ceil(group.items.length / MAX_ITEMS_PER_PAGE);
    const perPage = Math.ceil(group.items.length / pageCount);
    for (let i = 0; i < group.items.length; i += perPage) {
      const isSplit = pageCount > 1;
      pages.push({
        label: group.label
          ? isSplit
            ? `${group.label} ${Math.floor(i / perPage) + 1}/${pageCount}`
            : group.label
          : undefined,
        items: group.items.slice(i, i + perPage),
      });
    }
  }
  return pages;
}

const STACK_ROTATE_MS = 3400;
const STACK_RESUME_MS = 8000;

function MobileStackDeck({ stacks, active }: { stacks: ShowcaseStackGroup[]; active: boolean }) {
  const pages = useMemo(() => buildStackPages(stacks), [stacks]);
  const count = pages.length;
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const pauseTimer = useRef<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const clearPauseTimer = () => {
    if (pauseTimer.current !== null) {
      window.clearTimeout(pauseTimer.current);
      pauseTimer.current = null;
    }
  };

  useEffect(() => {
    if (active) {
      setPage(0);
      setPaused(false);
    }
    return () => {
      if (pauseTimer.current !== null) {
        window.clearTimeout(pauseTimer.current);
        pauseTimer.current = null;
      }
    };
  }, [active]);

  useEffect(() => {
    if (!active || paused || count <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setPage((p) => (p + 1) % count);
    }, STACK_ROTATE_MS);
    return () => window.clearInterval(id);
  }, [active, paused, count]);

  const goToPage = (next: number) => {
    const safe = ((next % count) + count) % count;
    setPage(safe);
    setPaused(true);
    clearPauseTimer();
    pauseTimer.current = window.setTimeout(() => {
      pauseTimer.current = null;
      setPaused(false);
    }, STACK_RESUME_MS);
  };

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || count <= 1) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy)) return;
    goToPage(dx < 0 ? page + 1 : page - 1);
  };

  const current = pages[Math.min(page, count - 1)] ?? { items: [] };

  return (
    <div className="mt-2 rounded-xl border-2 border-ink bg-ink p-2.5 text-white sm:p-3">
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-sm font-bold">Stack technique</h4>
        {count > 1 ? (
          <p className="text-[10px] font-bold tabular-nums text-white/50">
            {page + 1} / {count}
          </p>
        ) : null}
      </div>

      <div
        className="mt-1.5 flex min-h-[84px] flex-col justify-center"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div key={page} className="animate-stack-page">
          {current.label ? (
            <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/55">
              {current.label}
            </p>
          ) : null}
          <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
            {current.items.map((s) => {
              const cls =
                "inline-flex items-center gap-1 rounded-md bg-white/10 px-1.5 py-0.5 text-[11px] font-medium leading-tight text-white transition-colors hover:bg-amber hover:text-ink";
              return (
                <li key={s.name}>
                  {s.href ? (
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Documentation ${s.name}`}
                      className={cls}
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
      </div>

      {count > 1 ? (
        <div className="mt-1.5 flex items-center justify-between gap-3 sm:mt-2">
          <div className="flex items-center gap-1" aria-label="Pages de la stack">
            {pages.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Voir la page ${i + 1} de la stack`}
                aria-current={i === page ? "true" : undefined}
                onClick={() => goToPage(i)}
                className="flex h-6 items-center px-0.5"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    i === page ? "w-5 bg-amber" : "w-1.5 bg-white/30 hover:bg-white/60"
                  }`}
                />
              </button>
            ))}
          </div>
          <p className="text-[10px] text-white/40">Glisse ou attends</p>
        </div>
      ) : null}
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

function ProjectMobileSlide({ p, index, live }: { p: ShowcaseProject; index: number; live: boolean }) {
  return (
    <article className="flex flex-col rounded-2xl border-2 border-ink bg-white p-3 shadow-card sm:p-4 lg:hidden">
      <MobileMeta p={p} index={index} />
      <h3 className="mt-1.5 text-[22px] font-extrabold leading-tight tracking-tight text-ink sm:text-2xl">{p.title}</h3>
      <p className="text-[13px] font-semibold text-brand sm:text-sm">{p.tagline}</p>
      <p className="mt-1.5 line-clamp-3 text-xs leading-snug text-muted sm:text-[13px]">{p.description}</p>

      <ul className="mt-2 grid grid-cols-2 gap-x-2.5 gap-y-0.5">
        {p.features.map((f) => (
          <li key={f} className="flex items-start gap-1 text-[11px] font-medium leading-snug text-ink sm:text-xs">
            <Check className="mt-0.5 h-3 w-3 shrink-0 text-brand sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      {p.roles ? (
        <div className="mt-1.5 flex flex-wrap items-center gap-1">
          <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted">Rôles</span>
          {p.roles.map((r) => (
            <span
              key={r}
              className="inline-flex items-center gap-1 rounded border border-line bg-paper px-1.5 py-0.5 text-[10px] font-medium leading-tight text-ink"
            >
              <span className="h-1 w-1 rounded-sm bg-brand" aria-hidden="true" />
              {r}
            </span>
          ))}
        </div>
      ) : null}

      <MobileStackDeck stacks={p.stacks} active={live} />

      {p.href ? (
        <div className="mt-2">
          <Button variant="primary" href={p.href} className="min-h-10 w-full px-4 py-2 text-sm">
            {p.ctaLabel ?? "Ouvrir le site"} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
      ) : null}
    </article>
  );
}

const HOLD = 0.7;

export function ProjectsShowcase({ projects }: { projects: ShowcaseProject[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const rafRef = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const total = projects.length;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => setInView(entry.isIntersecting)),
      { threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const apply = () => {
      const el = containerRef.current;
      if (!el) return;

      const horizontal = window.matchMedia("(min-width: 1024px)").matches;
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
        let shift = 0;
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
          opacity = horizontal ? 1 - k : (1 - k) * (1 - k);
          shift = -k * (horizontal ? 10 : 16);
          scale = 1 - 0.04 * k;
          z = 2;
          pe = k < 0.5 ? "auto" : "none";
        } else if (i === index + 1) {
          opacity = horizontal ? k : Math.min(1, k * 1.8);
          shift = (1 - k) * (horizontal ? 10 : 16);
          scale = 0.96 + 0.04 * k;
          z = 3;
          pe = k >= 0.5 ? "auto" : "none";
        }

        node.style.opacity = String(opacity);
        // Desktop : glissement horizontal. Mobile : la carte sort par le haut,
        // la suivante entre par le bas.
        node.style.transform = horizontal
          ? `translate3d(${shift}%, 0, 0) scale(${scale})`
          : `translate3d(0, ${shift}%, 0) scale(${scale})`;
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
      <div className="sticky top-16 flex h-[calc(100svh-64px)] flex-col justify-center py-1.5 sm:top-[76px] sm:h-[calc(100svh-76px)] sm:py-4">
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
                <ProjectMobileSlide p={p} index={i} live={inView && i === active} />
              </div>
            ))}
          </div>

          <div className="mt-1.5 flex items-center justify-between gap-4 sm:mt-6">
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
