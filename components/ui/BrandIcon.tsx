import type { SimpleIcon } from "simple-icons";

export function BrandIcon({ icon, className = "h-5 w-5" }: { icon: SimpleIcon; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill={`#${icon.hex}`}>
      <path d={icon.path} />
    </svg>
  );
}
