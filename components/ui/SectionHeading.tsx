export function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-balance text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">{title}</h2>
      {intro ? <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{intro}</p> : null}
    </div>
  );
}
