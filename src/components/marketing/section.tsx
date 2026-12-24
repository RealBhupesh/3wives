import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** The one text-link style used across the marketing site. */
export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-1.5 text-[15px] font-medium text-accent transition-colors hover:text-accent-dim",
        className,
      )}
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export function SectionHeading({
  title,
  description,
  className,
  action,
}: {
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  action?: ReactNode;
}) {
  return (
    <div className={cn("max-w-[680px]", className)}>
      <h2 className="heading text-[clamp(32px,4.2vw,52px)]">{title}</h2>
      {description && <p className="mt-4 max-w-[600px] text-[17px] leading-[1.6] text-muted">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function FeatureFrame({
  id,
  title,
  description,
  bullets,
  children,
  reverse = false,
  link,
}: {
  id?: string;
  title: string;
  description: string;
  bullets?: string[];
  children: ReactNode;
  reverse?: boolean;
  link?: { href: string; label: string };
}) {
  return (
    <section id={id} className="scroll-mt-24 py-10 md:py-14">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
        <div className={cn("lg:col-span-5", reverse && "lg:order-2")}>
          <h3 className="heading text-[clamp(26px,2.8vw,36px)]">{title}</h3>
          <p className="mt-4 max-w-[460px] text-[16px] leading-[1.65] text-muted">{description}</p>
          {bullets && (
            <ul className="mt-6 max-w-[460px] divide-y divide-line border-y border-line">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 py-3 text-[15px] leading-snug">
                  <Check className="mt-0.5 size-4 shrink-0 text-green" />
                  {bullet}
                </li>
              ))}
            </ul>
          )}
          {link && (
            <ArrowLink href={link.href} className="mt-6">
              {link.label}
            </ArrowLink>
          )}
        </div>
        <div className={cn("min-w-0 lg:col-span-7", reverse && "lg:order-1")}>
          <div className="stage">{children}</div>
        </div>
      </div>
    </section>
  );
}

export function DemoShell({
  label,
  meta,
  children,
  className,
  tone = "default",
}: {
  label: string;
  meta?: ReactNode;
  children: ReactNode;
  className?: string;
  tone?: "default" | "danger" | "accent";
}) {
  return (
    <div
      className={cn(
        "shadow-float relative overflow-hidden rounded-lg border bg-surface",
        tone === "danger" ? "border-red/25" : tone === "accent" ? "border-accent/20" : "border-line",
        className,
      )}
    >
      <div className="flex h-11 items-center gap-3 justify-between border-b border-line px-3.5">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "size-1.5 rounded-full",
              tone === "danger" ? "bg-red" : tone === "accent" ? "bg-accent" : "bg-green",
            )}
          />
          <span className="whitespace-nowrap text-[13px] font-medium">{label}</span>
        </div>
        <div className="hidden truncate text-[12px] text-faint sm:block">{meta}</div>
      </div>
      {children}
    </div>
  );
}
