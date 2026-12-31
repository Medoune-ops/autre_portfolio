"use client";

import { useEffect, useRef, useState } from "react";

// La variable d'environnement est optionnelle : on retombe sur la scène du portfolio.
const SCENE =
  process.env.NEXT_PUBLIC_SPLINE_SCENE ||
  "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";

// La scène 3D ne se charge que lorsqu'elle approche de l'écran.
export function RobotStage({ className = "" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !SCENE || !canvasRef.current) return;
    let disposed = false;
    let app: { dispose?: () => void } | null = null;
    (async () => {
      try {
        const { Application } = await import("@splinetool/runtime");
        if (disposed || !canvasRef.current) return;
        const spline = new Application(canvasRef.current);
        app = spline as unknown as { dispose?: () => void };
        await spline.load(SCENE);
        if (!disposed) setReady(true);
      } catch {
        /* scène indisponible : le fond reste propre */
      }
    })();
    return () => {
      disposed = true;
      app?.dispose?.();
    };
  }, [visible]);

  return (
    <div
      ref={wrapRef}
      className={`relative ${className}`}
      // laisse le doigt faire défiler la page par-dessus la scène sur mobile
      style={{ touchAction: "pan-y" }}
      aria-hidden="true"
    >
      {SCENE ? (
        <canvas
          ref={canvasRef}
          className={`h-full w-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        />
      ) : process.env.NODE_ENV !== "production" ? (
        <div className="flex h-full items-center justify-center rounded-3xl border-2 border-dashed border-line p-4 text-center text-sm text-muted">
          Ajoute NEXT_PUBLIC_SPLINE_SCENE dans .env.local pour afficher le robot.
        </div>
      ) : null}
    </div>
  );
}
