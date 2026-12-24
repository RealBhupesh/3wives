"use client";

import type { ReactNode } from "react";
import { Users } from "lucide-react";
import { useDemo } from "@/lib/store";
import type { WifeId } from "@/lib/types";
import { Avatar, ListLabel, rowClass } from "./ui";

export type PersonFilter = WifeId | "all";

export function isWifeId(value: string | null): value is WifeId {
  return value === "sophia" || value === "olivia" || value === "isabella";
}

export function PeopleFilter({
  value,
  onChange,
  meta,
}: {
  value: PersonFilter;
  onChange: (value: PersonFilter) => void;
  meta: (value: PersonFilter) => ReactNode;
}) {
  const { state } = useDemo();
  const options: PersonFilter[] = ["all", ...state.wives.map((wife) => wife.id)];
  return (
    <div>
      <ListLabel>People</ListLabel>
      <ul className="space-y-px">
        {options.map((option) => (
          <li key={option}>
            <button type="button" aria-pressed={value === option} onClick={() => onChange(option)} className={rowClass(value === option)}>
              {option === "all" ? (
                <span className="flex size-5 items-center justify-center text-faint">
                  <Users className="size-4" />
                </span>
              ) : (
                <Avatar person={option} size={20} />
              )}
              <span className="flex-1">{option === "all" ? "Everyone" : state.wives.find((wife) => wife.id === option)?.name}</span>
              <span className="text-[12px] text-faint">{meta(option)}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
