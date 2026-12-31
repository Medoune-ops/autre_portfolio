"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw } from "lucide-react";

export type SkillStepItem = {
  name: string;
  href?: string;
  icon: { path: string; hex: string } | null;
};

export type SkillStep = {
  title: string;
  short: string;
  description: string;
  items: SkillStepItem[];
};

export function SkillsStepper({ steps }: { steps: SkillStep[] }) {
  const [step, setStep] = useState(0);
  const total = steps.length;
  const current = steps[step];
  const isLast = step === total - 1;

  const go = (i: number) => setStep(Math.max(0, Math.min(total - 1, i)));

  return (
    <div className="mt-12 overflow-hidden rounded-2xl border-2 border-ink bg-white shadow-card sm:mt-14">
      <div className="border-b-2 border-ink bg-paper px-5 py-5 sm:px-8 sm:py-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Parcours technique</p>
            <h3 className="mt-1 text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
              Mes stacks, domaine par domaine
            </h3>
          </div>
          <p className="text-sm font-semibold tabular-nums text-muted">
            Étape <span className="text-ink">{step + 1}</span> / {total}
          </p>
        </div>

        <ol className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-8" aria-label="Étapes des compétences">
          {steps.map((s, i) => {
            const active = i === step;
            const done = i < step;
            return (
              <li key={s.title}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={active ? "step" : undefined}
                  aria-label={`Étape ${i + 1} : ${s.title}`}
                  className={`group flex w-full flex-col items-center gap-2 rounded-xl px-2 py-2.5 text-center transition-colors ${
                    active ? "bg-ink text-white" : "hover:bg-white"
                  }`}
                >
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-full border-2 text-sm font-extrabold transition-colors ${
                      active
                        ? "border-white bg-amber text-ink"
                        : done
                          ? "border-brand bg-brand text-white"
                          : "border-ink bg-white text-ink group-hover:border-brand group-hover:text-brand"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wide ${
                      active ? "text-white" : "text-muted"
                    }`}
                  >
                    {s.short}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
          <div
            className="h-full rounded-full bg-brand transition-[width] duration-300"
            style={{ width: `${((step + 1) / total) * 100}%` }}
          />
        </div>
      </div>

      <div className="p-5 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">
              Étape {step + 1} sur {total}
            </p>
            <h4 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{current.title}</h4>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{current.description}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(step - 1)}
              disabled={step === 0}
              aria-label="Étape précédente"
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-white text-ink transition-colors hover:bg-paper disabled:cursor-not-allowed disabled:border-line disabled:text-muted/40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(isLast ? 0 : step + 1)}
              aria-label={isLast ? "Recommencer" : "Étape suivante"}
              className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-ink bg-brand px-4 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
            >
              {isLast ? "Recommencer" : "Suivant"}
              {isLast ? (
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <ul key={current.title} className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {current.items.map((s) => {
            const icon = (
              <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                {s.icon ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill={`#${s.icon.hex}`}>
                    <path d={s.icon.path} />
                  </svg>
                ) : (
                  <span className="h-2 w-2 rounded-sm bg-amber" aria-hidden="true" />
                )}
              </span>
            );
            return (
              <li key={s.name}>
                {s.href ? (
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Documentation ${s.name}`}
                    className="group flex min-h-12 items-center gap-3 rounded-xl border border-line bg-paper px-3.5 text-[15px] font-semibold text-ink transition-colors hover:border-brand hover:bg-white hover:text-brand"
                  >
                    {icon}
                    <span>{s.name}</span>
                    <ArrowUpRight
                      className="ml-auto h-4 w-4 shrink-0 text-muted opacity-50 transition-opacity group-hover:text-brand group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <span className="flex min-h-12 items-center gap-3 rounded-xl border border-line bg-paper px-3.5 text-[15px] font-semibold text-ink">
                    {icon}
                    <span>{s.name}</span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        <p className="mt-5 text-xs text-muted">
          Clique sur une technologie pour ouvrir sa documentation officielle dans un nouvel onglet.
        </p>
      </div>
    </div>
  );
}
