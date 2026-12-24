import type { ReactNode } from "react";
import { LogoMark } from "@/components/brand/logo";
import type { WifeId } from "@/lib/types";
import { cn } from "@/lib/utils";

const PEOPLE: Record<WifeId, { initial: string; solid: string; tint: string; text: string }> = {
  sophia: { initial: "S", solid: "#b8562f", tint: "#f8e9e1", text: "#7d3517" },
  olivia: { initial: "O", solid: "#6a62a8", tint: "#eae8f5", text: "#453e7d" },
  isabella: { initial: "I", solid: "#2f7565", tint: "#e0efea", text: "#1d5447" },
};

export const personColor = (id: WifeId) => PEOPLE[id];

export function Avatar({ person, size = 24, className }: { person: WifeId; size?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-flex shrink-0 select-none items-center justify-center rounded-full font-medium leading-none text-white", className)}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.44), background: PEOPLE[person].solid }}
    >
      {PEOPLE[person].initial}
    </span>
  );
}

/** The assistant's avatar. Square, so it never reads as one of the people. */
export function AgentMark({ size = 24 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-[6px] bg-[#1f1f1f]"
      style={{ width: size, height: size }}
    >
      <LogoMark tone="white" className="size-[72%]" />
    </span>
  );
}

export function Spinner({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block size-3 shrink-0 animate-spin rounded-full border-[1.5px] border-ink/15 border-t-ink/60", className)}
    />
  );
}

/** Bordered group used for settings, options and details. */
export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("shadow-card rounded-[10px] border border-line bg-white", className)}>{children}</div>;
}

export function Block({ title, note, action, children }: { title: string; note?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section>
      <div className="mb-2.5 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-[13px] font-semibold">{title}</h2>
          {note && <p className="mt-0.5 text-[12.5px] text-faint">{note}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function Empty({ title, note, action }: { title: string; note?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center">
      <p className="font-medium">{title}</p>
      {note && <p className="mt-1 max-w-[300px] text-faint">{note}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

/** Heading above a group of rows in a list column. */
export function ListLabel({ children, count, action }: { children: ReactNode; count?: number; action?: ReactNode }) {
  return (
    <div className="flex h-7 items-center justify-between pl-2 pr-1 text-[12px] font-medium text-faint">
      <span>
        {children}
        {count !== undefined && <span className="ml-1 font-normal">{count}</span>}
      </span>
      {action}
    </div>
  );
}

export const rowClass = (active: boolean) =>
  cn(
    "flex w-full items-center gap-2.5 rounded-[7px] px-2 py-1.5 text-left transition-colors",
    active ? "bg-ink/[0.065]" : "hover:bg-ink/[0.035]",
  );
