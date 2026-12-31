"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { FORMATION_BOOKS } from "@/lib/formations";

const BooksShowcase = dynamic(() => import("@/components/ui/BooksShowcase"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-paper" aria-hidden="true" />,
});

// Monte la scène 3D seulement quand la section approche de l'écran.
export function FormationBooks() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "700px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="h-full w-full">
      {show ? (
        <BooksShowcase
          books={FORMATION_BOOKS}
          heroTitle="Parcours"
          navTitle="Formation"
          showNav={false}
          themeColors={{
            navy: "#11242f",
            pink: "#f59e0b",
            cream: "#f1f5f9",
            lav: "#cbd5e1",
            peri: "#2872a1",
            bgLight: "#f8fafc",
            bgDark: "#11242f",
            foregroundLight: "#11242f",
            foregroundDark: "#f1f5f9",
          }}
        />
      ) : (
        <div className="h-full w-full animate-pulse bg-paper" aria-hidden="true" />
      )}
    </div>
  );
}
