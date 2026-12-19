import Link from "next/link";
import { cn } from "@/lib/utils";

/** Chevron whose stem draws in on hover. Parent needs the `group` class. */
export function HoverArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 10" width="10" height="10" aria-hidden className={cn("ml-0.5 shrink-0", className)}>
      <path
        d="M0 5h7"
        stroke="currentColor"
        strokeWidth="1.6"
        className="opacity-0 transition-opacity duration-150 group-hover:opacity-100"
      />
      <path
        d="M1 1l4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="transition-transform duration-150 group-hover:translate-x-[3px]"
      />
    </svg>
  );
}

type Variant = "primary" | "dark" | "ghost" | "light";

const STYLES: Record<Variant, string> = {
  primary: "bg-accent text-white hover:bg-ink",
  dark: "bg-ink text-white hover:bg-ink/85",
  ghost: "text-ink hover:text-accent",
  light: "bg-white text-ink hover:bg-white/90",
};

export function PillLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex h-10 items-center gap-1.5 rounded-full text-[15px] font-semibold tracking-[-0.01em] transition-colors",
        variant === "ghost" ? "px-0" : "px-5",
        STYLES[variant],
        className,
      )}
    >
      {children}
      <HoverArrow />
    </Link>
  );
}
