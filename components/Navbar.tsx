"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cvLinks, navItems } from "@/lib/nav";
import { CvMenu } from "@/components/ui/CvMenu";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("accueil");

  useEffect(() => {
    const els = navItems.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex h-16 w-full max-w-[1304px] items-center justify-between px-5 sm:h-[76px] sm:px-8"
      >
        <a href="#accueil" className="text-lg font-bold tracking-tight text-ink">
          Medoune
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {navItems.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? "true" : undefined}
                  className={`text-[15px] transition-colors hover:text-ink ${
                    active === n.id ? "font-semibold text-ink" : "text-muted"
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <span className="h-6 w-px bg-line" aria-hidden="true" />
          <CvMenu variant="nav" />
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white md:hidden"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div id="menu-mobile" className="border-t border-line bg-white md:hidden">
          <ul className="mx-auto max-w-[1304px] px-5 py-2 sm:px-8">
            {navItems.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-12 items-center text-lg ${
                    active === n.id ? "font-bold text-ink" : "font-medium text-muted"
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
            <li className="flex gap-3 border-t border-line py-4">
              {cvLinks.map((cv) => (
                <a
                  key={cv.lang}
                  href={cv.href}
                  download
                  className="flex min-h-12 flex-1 items-center justify-center rounded-xl border-2 border-ink bg-white text-[15px] font-bold shadow-pop-light"
                >
                  CV {cv.lang}
                </a>
              ))}
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
