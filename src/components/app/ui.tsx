import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { Check, type LucideIcon } from "lucide-react";
import isabella from "@/assets/people/isabella.webp";
import olivia from "@/assets/people/olivia.webp";
import sophia from "@/assets/people/sophia.webp";
import you from "@/assets/people/you.webp";
import { LogoMark } from "@/components/brand/logo";
import type { WifeId } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Nobody in the demo is real, so they are played by public-domain sitters from
 * the Art Institute of Chicago (CC0), cropped:
 * sophia    Sargent, Mrs. Charles Deering, 1888
 * olivia    Renoir, Madame Léon Clapisson, 1883
 * isabella  Sargent, Mrs. George Swinton, 1897
 * you       Shirlaw, Self-Portrait, 1878
 */
const FACES: Record<WifeId | "you", StaticImageData> = { sophia, olivia, isabella, you };

/** Calendar colours. Everywhere else a face is enough. */
const COLORS: Record<WifeId, { solid: string; tint: string; text: string }> = {
  sophia: { solid: "#b4491f", tint: "#f7e8e0", text: "#73290c" },
  olivia: { solid: "#4d6a94", tint: "#e5ebf3", text: "#28415f" },
  isabella: { solid: "#6b7345", tint: "#ecede0", text: "#42481f" },
};

export const personColor = (id: WifeId) => COLORS[id];

export function Avatar({ person, size = 24, className }: { person: WifeId | "you"; size?: number; className?: string }) {
  return (
    <Image
      src={FACES[person]}
      alt=""
      width={size}
      height={size}
      className={cn("shrink-0 rounded-full object-cover", className)}
      style={{ width: size, height: size }}
    />
  );
}

/** The assistant's avatar. Square, so it never reads as one of the people. */
export function AgentMark({ size = 24 }: { size?: number }) {
  return (
    <span aria-hidden="true" className="inline-flex shrink-0 items-center justify-center rounded-sm border border-line bg-shell text-ink" style={{ width: size, height: size }}>
      <LogoMark tone="ink" className="size-[66%]" />
    </span>
  );
}

const DELAYS = [0, 1, 2, 7, 8, 3, 6, 5, 4];

export function Working({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" className={cn("size-3 shrink-0 fill-current", className)}>
      {DELAYS.map((delay, index) => (
        <rect
          key={index}
          x={(index % 3) * 4.5 + 0.5}
          y={Math.floor(index / 3) * 4.5 + 0.5}
          width="2"
          height="2"
          style={{ animation: "dot 1.1s linear infinite", animationDelay: `${delay * 0.12}s`, opacity: 0.35 }}
        />
      ))}
    </svg>
  );
}

export type Status = "waiting" | "ready" | "soon" | "done";

/** One mark per state, used in every list. */
export function StatusMark({ status, className }: { status: Status; className?: string }) {
  if (status === "waiting") {
    return (
      <span aria-hidden="true" className={cn("flex size-3.5 shrink-0 items-center justify-center", className)}>
        <span className="size-[7px] rounded-full bg-accent" />
      </span>
    );
  }
  if (status === "done") {
    return (
      <span aria-hidden="true" className={cn("flex size-3.5 shrink-0 items-center justify-center rounded-full border border-green text-green", className)}>
        <Check className="size-2.5" strokeWidth={2.5} />
      </span>
    );
  }
  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" className={cn("size-3.5 shrink-0", status === "ready" ? "text-amber" : "text-faint", className)}>
      <circle cx="7" cy="7" r="6.25" stroke="currentColor" strokeWidth="1.2" />
      {status === "ready" && <path d="M7 3.5a3.5 3.5 0 0 1 0 7Z" fill="currentColor" />}
    </svg>
  );
}

/** The heading bar above a group of rows. */
export function GroupBar({ mark, children, count, action }: { mark?: ReactNode; children: ReactNode; count?: number; action?: ReactNode }) {
  return (
    <div className="flex h-8 items-center gap-2.5 rounded-xs bg-stone px-3">
      {mark}
      <h2 className="font-medium">{children}</h2>
      {count !== undefined && <span className="meta text-faint">{count}</span>}
      {action && <span className="ml-auto text-faint">{action}</span>}
    </div>
  );
}

export const rowClass = (active = false) =>
  cn("flex w-full min-w-0 items-center gap-2.5 rounded-xs px-3 py-[7px] text-left transition-colors", active ? "bg-accent-tint" : "hover:bg-shell");

/** A line in the sidebar. */
export const sideRowClass = (active = false) =>
  cn("flex h-[30px] w-full min-w-0 items-center gap-2.5 rounded-sm px-2 text-left transition-colors", active ? "bg-stone-2/80" : "hover:bg-stone");

/** Bordered group used for settings and profile fields. */
export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-md border border-line bg-surface", className)}>{children}</div>;
}

export function Block({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-medium">{title}</h2>
      {note && <p className="mt-0.5 text-faint">{note}</p>}
      <div className="mt-2.5">{children}</div>
    </section>
  );
}

export function Empty({ title, note }: { title: string; note?: string }) {
  return (
    <div className="px-6 py-16 text-center">
      <p className="font-medium">{title}</p>
      {note && <p className="mt-1 text-faint">{note}</p>}
    </div>
  );
}

/** Icon and words, in grey, for anything the assistant did. */
export function Did({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <p className="flex gap-2 text-muted">
      <Icon className="mt-[3px] size-3.5 shrink-0 text-faint" strokeWidth={1.75} />
      <span className="min-w-0">{children}</span>
    </p>
  );
}
