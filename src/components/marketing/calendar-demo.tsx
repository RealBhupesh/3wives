"use client";

import { useState } from "react";
import { personColor, StatusMark } from "@/components/app/ui";
import { Button } from "@/components/ui/button";

const HOURS = ["7 PM", "8 PM", "9 PM", "10 PM", "11 PM"];
const HOUR = 52;
const TOP = 26;

/** Saturday is double-booked. Accepting the suggestion slides one plan to Sunday. */
export function CalendarDemo() {
  const [moved, setMoved] = useState(false);
  const block = "absolute overflow-hidden rounded-xs border-l-2 px-2 py-1 text-[12px] leading-[1.3] transition-[left,width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";
  const look = (id: "sophia" | "olivia") => ({ background: personColor(id).tint, color: personColor(id).text, borderColor: moved ? personColor(id).solid : "var(--color-accent)" });
  const at = (hours: number) => TOP + hours * HOUR + 1;

  return (
    <div className="relative h-[372px] overflow-hidden rounded-md border border-line bg-surface text-[13px] leading-[1.5]">
      <div className="grid h-10 grid-cols-[52px_1fr_1fr] items-center border-b border-line text-center text-faint">
        <span />
        <span>Sat <span className="text-ink">21</span></span>
        <span>Sun <span className="text-ink">22</span></span>
      </div>
      <div className="relative h-[332px]">
        {HOURS.map((hour, index) => (
          <div key={hour} className="absolute inset-x-0" style={{ top: TOP + index * HOUR }}>
            <span className="meta absolute -top-2 left-0 w-[44px] text-right text-[10.5px] text-faint">{hour}</span>
            <span className="absolute left-[52px] right-0 h-px bg-line" />
          </div>
        ))}
        <span className="absolute inset-y-0 left-[52px] w-px bg-line" />
        <div className="absolute inset-y-0 left-[52px] right-0">
          <span className="absolute inset-y-0 left-1/2 w-px bg-line" />
          <div className={block} style={{ ...look("sophia"), top: at(1), height: HOUR * 3 - 3, left: 4, width: moved ? "calc(50% - 8px)" : "calc(25% - 5px)" }}>
            <p className="font-medium">Dinner at Le Fantôme</p>
            <p>8:00 PM</p>
          </div>
          <div className={block} style={{ ...look("olivia"), top: at(1.5), height: HOUR * 2 - 3, left: moved ? "calc(50% + 4px)" : "calc(25% + 1px)", width: moved ? "calc(50% - 8px)" : "calc(25% - 5px)" }}>
            <p className="font-medium">Drinks with Priya</p>
            <p>8:30 PM</p>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line bg-surface px-3.5 py-2.5" aria-live="polite">
        <StatusMark status={moved ? "done" : "waiting"} />
        <p className="min-w-[180px] flex-1">
          <span className="font-medium">{moved ? "Saturday is clear" : "Double booked"}</span>{" "}
          <span className="text-muted">{moved ? "Drinks are on Sunday at 8:30." : "by 2 hours, with Sophia and Olivia."}</span>
        </p>
        <Button size="xs" variant={moved ? "outline" : "default"} onClick={() => setMoved((value) => !value)}>
          {moved ? "Undo" : "Move to Sun, 22"}
        </Button>
      </div>
    </div>
  );
}
