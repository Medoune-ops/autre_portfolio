import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "accent";

export const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-ink px-5 py-2.5 text-[15px] font-bold leading-none transition-transform duration-150 motion-safe:hover:-translate-y-0.5 active:translate-y-[3px] active:shadow-none";

export const buttonVariants: Record<Variant, string> = {
  primary: "bg-brand text-white shadow-pop-brand",
  secondary: "bg-white text-ink shadow-pop-light",
  accent: "bg-amber text-ink shadow-pop-amber",
};

type Props = {
  variant?: Variant;
  href: string;
  children: ReactNode;
  className?: string;
} & Omit<ComponentProps<"a">, "href" | "className">;

export function Button({ variant = "secondary", href, children, className = "", ...rest }: Props) {
  const cls = `${buttonBase} ${buttonVariants[variant]} ${className}`;
  const external = /^(https?:|mailto:|tel:)/.test(href);
  if (external) {
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
