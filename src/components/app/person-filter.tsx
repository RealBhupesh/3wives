"use client";

import type { ReactNode } from "react";
import { useDemo } from "@/lib/store";
import type { WifeId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Avatar } from "./ui";

export type PersonFilter = WifeId | "all";

export function isWifeId(value: string | null): value is WifeId {
  return value === "sophia" || value === "olivia" || value === "isabella";
}

export function PeopleFilter({ value, onChange, count }: { value: PersonFilter; onChange: (value: PersonFilter) => void; count: (value: PersonFilter) => ReactNode }) {
  const { state } = useDemo();
  const options: PersonFilter[] = ["all", ...state.wives.map((wife) => wife.id)];
  return (
    <div role="group" aria-label="Show plans, memories and gifts for" className="flex shrink-0 items-center gap-0.5">
      {options.map((option) => {
        const name = option === "all" ? "Everyone" : state.wives.find((wife) => wife.id === option)!.name;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            aria-label={name}
            onClick={() => onChange(option)}
            className={cn("flex h-7 items-center gap-1.5 rounded-sm px-2 transition-colors", value === option ? "bg-stone text-ink" : "text-muted hover:bg-stone/60 hover:text-ink")}
          >
            {option !== "all" && <Avatar person={option} size={16} />}
            <span className={cn(option !== "all" && "max-sm:hidden")}>{name}</span>
            <span className="meta text-[11px] text-faint">{count(option)}</span>
          </button>
        );
      })}
    </div>
  );
}
