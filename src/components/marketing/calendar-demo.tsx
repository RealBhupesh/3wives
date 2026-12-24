"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Swatch } from "./section";

const HOURS = ["7 PM", "8 PM", "9 PM", "10 PM", "11 PM"];
const HOUR = 64;

/** Saturday is double-booked. Accepting the suggestion slides one plan to Sunday. */
export function CalendarDemo() {
  const [moved, setMoved] = useState(false);

  return (
    <div className="absolute inset-x-4 top-6 sm:inset-x-8 sm:top-10">
      <div className="shadow-float overflow-hidden rounded-xl bg-white">
        <div className="grid grid-cols-[52px_1fr_1fr] border-b border-line text-[13px]">
          <span />
          <span className="border-l border-line px-3 py-2.5 font-medium">Sat 21</span>
          <span className="border-l border-line px-3 py-2.5 font-medium">Sun 22</span>
        </div>
        <div className="relative grid grid-cols-[52px_1fr_1fr]" style={{ height: HOURS.length * HOUR + 60 }}>
          <div>
            {HOURS.map((hour) => (
              <p key={hour} className="pr-2 pt-1.5 text-right text-[12px] text-faint" style={{ height: HOUR }}>
                {hour}
              </p>
            ))}
          </div>
          <div className="border-l border-line" />
          <div className="border-l border-line" />
          {HOURS.map((hour, index) => (
            <span key={hour} className="absolute left-[52px] right-0 h-px bg-line" style={{ top: index * HOUR }} />
          ))}
          <div className="absolute bottom-0 left-[52px] right-0 top-0">
            <div
              className="absolute left-1 rounded-lg bg-[#f7e6da] overflow-hidden px-1.5 py-1.5 text-[11px] sm:px-2.5 sm:py-2 sm:text-[13px] text-[#6b3315] transition-[width] duration-500"
              style={{ top: HOUR + 2, height: HOUR * 3 - 4, width: moved ? "calc(50% - 8px)" : "calc(25% - 4px)" }}
            >
              <p className="font-medium leading-tight">Anniversary dinner</p>
              <p className="mt-0.5 hidden sm:block">Le Fantôme</p>
            </div>
            <div
              className="absolute rounded-lg bg-[#e6e3f2] overflow-hidden px-1.5 py-1.5 text-[11px] sm:px-2.5 sm:py-2 sm:text-[13px] text-[#403a70] transition-[left,width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                top: HOUR * 1.5 + 2,
                height: HOUR * 2 - 4,
                left: moved ? "calc(50% + 4px)" : "calc(25% + 4px)",
                width: moved ? "calc(50% - 8px)" : "calc(25% - 8px)",
              }}
            >
              <p className="font-medium leading-tight">Drinks with Priya</p>
              <p className="mt-0.5 hidden sm:block">Bar Part Time</p>
            </div>
          </div>
        </div>
      </div>

      <div className="shadow-float absolute right-3 top-[250px] w-[270px] rounded-xl bg-white p-4 sm:-right-3" aria-live="polite">
        <div className="flex items-center gap-2">
          <Swatch person="sophia" className="size-5" />
          <Swatch person="olivia" className="-ml-3.5 size-5 ring-2 ring-white" />
          <p className="font-medium">{moved ? "Saturday is clear" : "Two plans, one Saturday"}</p>
        </div>
        <p className="mt-1.5 text-[13px] text-faint">
          {moved
            ? "Drinks are on Sunday at 8:30. Olivia gets a note that doesn't mention why."
            : "They overlap by two hours. Drinks are easier to move."}
        </p>
        <button
          type="button"
          onClick={() => setMoved((value) => !value)}
          className={cn(
            "mt-3 h-8 rounded-lg px-3 text-[13px] font-medium transition-colors",
            moved ? "border border-line-strong hover:bg-surface-2" : "bg-ink text-white hover:bg-ink/80",
          )}
        >
          {moved ? "Put it back" : "Move drinks to Sunday"}
        </button>
      </div>
    </div>
  );
}
