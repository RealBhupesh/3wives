import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import dusk from "@/assets/grounds/dusk.jpg";
import snow from "@/assets/grounds/snow.jpg";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * snow  Turner, Valley of Aosta: Snowstorm, Avalanche, and Thunderstorm, 1836–37
 *       (Art Institute of Chicago, CC0), printed in grey
 * dusk  Made for this site
 */
const GROUNDS: Record<"snow" | "dusk", StaticImageData> = { snow, dusk };

export function Ground({ name, sizes = "100vw", preload, className }: { name: keyof typeof GROUNDS; sizes?: string; preload?: boolean; className?: string }) {
  return <Image src={GROUNDS[name]} alt="" fill preload={preload} sizes={sizes} className={cn("object-cover", className)} />;
}

export function Section({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("frame scroll-mt-20 py-16 md:py-[72px]", className)}>
      {children}
    </section>
  );
}

export function SectionHead({ title, body, children, className }: { title: string; body?: string; children?: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="heading max-w-[640px]">{title}</h2>
      {body && <p className="lede mt-4 max-w-[520px]">{body}</p>}
      {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
    </div>
  );
}

export function ActionLink({ href, children, arrow, ...props }: { href: string; children: ReactNode; arrow?: boolean } & Pick<ButtonProps, "variant" | "size" | "className">) {
  const content = (
    <>
      {children}
      {arrow && <ArrowRight strokeWidth={1.75} />}
    </>
  );
  return (
    <Button asChild {...props}>
      {href.startsWith("mailto:") ? <a href={href}>{content}</a> : <Link href={href}>{content}</Link>}
    </Button>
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

/** A piece of the app: a header bar, then whatever that screen shows. */
export function Pane({ title, aside, children, className }: { title: ReactNode; aside?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-md border border-line bg-surface text-[13px] leading-[1.5] text-ink", className)}>
      <div className="flex h-10 items-center gap-2 border-b border-line px-3.5">
        {title}
        {aside && <span className="ml-auto text-faint">{aside}</span>}
      </div>
      {children}
    </div>
  );
}
