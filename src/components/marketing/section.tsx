import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { PAINTINGS } from "@/components/brand/paintings";
import { cn } from "@/lib/utils";

/** A band between the page's two vertical rules, closed off by a full-width rule. */
export function Section({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className="scroll-mt-16 border-b border-line">
      <div className={cn("frame py-16 md:py-24", className)}>{children}</div>
    </section>
  );
}

/** Two sentences, one heading: the point in ink, the qualifier in grey. */
export function Heading({ lead, rest, className }: { lead: string; rest?: string; className?: string }) {
  return (
    <h2 className={cn("heading max-w-[640px]", className)}>
      {lead}
      {rest && <span className="block text-faint">{rest}</span>}
    </h2>
  );
}

export function PillLink({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
}) {
  const className = cn(
    "inline-flex h-10 items-center whitespace-nowrap rounded-full px-[18px] text-[15px] tracking-[-0.01em] transition-colors",
    variant === "solid" ? "bg-ink text-white hover:bg-ink/80" : "border border-line-strong bg-white hover:bg-surface-2",
  );
  return href.startsWith("mailto:") ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn("group inline-flex items-center gap-1 text-[16px] tracking-[-0.01em] text-accent hover:text-accent-dim", className)}
    >
      {children}
      <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

/** Painted ground that a product fragment sits on. Fragments run off its edges on purpose. */
export function Canvas({
  painting,
  children,
  className,
  sizes = "(min-width: 1024px) 640px, 100vw",
}: {
  painting: keyof typeof PAINTINGS;
  children: ReactNode;
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden font-sans text-[13px] leading-[1.45]", className)}>
      <Image src={PAINTINGS[painting]} alt="" fill sizes={sizes} className="object-cover" />
      {children}
    </div>
  );
}

/** An illustration made of real app components. Read out as one description, and not focusable. */
export function Still({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <>
      <p className="sr-only">{label}</p>
      <div inert className={className}>
        {children}
      </div>
    </>
  );
}

/** A piece of the app window: header bar, then whatever that screen shows. */
export function Pane({ title, aside, children, className }: { title: ReactNode; aside?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn("shadow-float overflow-hidden rounded-[10px] bg-ground", className)}>
      <div className="flex h-10 items-center gap-2 border-b border-line px-3.5">
        <span className="flex min-w-0 items-center gap-2 font-medium">{title}</span>
        {aside && <span className="ml-auto shrink-0 text-[12px] text-faint">{aside}</span>}
      </div>
      {children}
    </div>
  );
}
