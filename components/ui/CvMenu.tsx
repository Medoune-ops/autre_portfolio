"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, FileText } from "lucide-react";
import { cvLinks } from "@/lib/nav";
import { buttonBase, buttonVariants } from "./Button";

type Props = { variant?: "hero" | "nav"; className?: string };

export function CvMenu({ variant = "hero", className = "" }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const trigger =
    variant === "hero"
      ? `${buttonBase} ${buttonVariants.secondary} w-full sm:w-auto`
      : "inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink";

  return (
    <div ref={ref} className={`relative ${variant === "hero" ? "w-full sm:w-auto" : ""} ${className}`}>
      <button
        type="button"
        className={trigger}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <FileText className="h-4 w-4 text-brand" aria-hidden="true" />
        <span>{variant === "hero" ? "Télécharger mon CV" : "CV"}</span>
        <span className="rounded-md bg-brand/10 px-1.5 py-1 text-xs font-bold text-brand">FR / EN</span>
        <ChevronDown
          className={`h-4 w-4 text-muted transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute left-0 top-full z-40 mt-2 w-full min-w-48 overflow-hidden rounded-xl border-2 border-ink bg-white shadow-pop-light sm:w-56"
        >
          {cvLinks.map((cv) => (
            <a
              key={cv.lang}
              role="menuitem"
              href={cv.href}
              download
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-between px-4 text-sm font-semibold text-ink hover:bg-paper"
            >
              {cv.label}
              <span className="text-xs font-bold text-brand">{cv.lang} · PDF</span>
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
